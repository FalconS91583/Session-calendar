import { useEffect, useState, useMemo } from "react";
import Papa from "papaparse";

import type { Subject } from "../types/Subject";
import { CSV_URL } from "../constants/sheets";
import { useLinks } from "./useLinks";

const SUBJECT_NAMES = [
  "Eksploracja danych",
  "Art. naukowe",
  "Sztuczna Inteligencja",
  "Bariery w przestrzeni cyfrowej",
  "Etyka i ekonomia",
  "Internet rzeczy",
  "Sieci",
  "Eksperyment",
  "Wprowadzenie na rynek pracy",
  "Metody wnioskowania wielokryterialnego",
  "Wykład monograficzny"
];

const MAPPING: Record<string, string> = {
  "Eks. danych": "Eksploracja danych",
  "Art Naukowe": "Art. naukowe",
  "Sys. Sztucznej inteligencji": "Sztuczna Inteligencja",
  "Bariery": "Bariery w przestrzeni cyfrowej",
  "Ekonomia": "Etyka i ekonomia",
  "IOT": "Internet rzeczy",
  "Rynek pracy": "Wprowadzenie na rynek pracy",
  "Metody wnioskowania wiel.": "Metody wnioskowania wielokryterialnego"
};

const getCanonicalName = (rawName: string) => {
  const nameWithoutTerm = rawName.replace(/\s*\(\d+\)$/, "").trim();
  if (MAPPING[nameWithoutTerm]) return MAPPING[nameWithoutTerm];
  const found = SUBJECT_NAMES.find(n => n.toLowerCase().includes(nameWithoutTerm.toLowerCase()));
  return found || nameWithoutTerm;
};

const getTermNumber = (rawName: string) => {
  const match = rawName.match(/\((\d+)\)$/);
  return match ? parseInt(match[1]) : null;
};

const MONTHS_PL: Record<string, string> = {
  "january": "stycznia", "february": "lutego", "march": "marca",
  "april": "kwietnia", "may": "maja", "june": "czerwca",
  "july": "lipca", "august": "sierpnia", "september": "września",
  "october": "października", "november": "listopada", "december": "grudnia"
};

const formatPolishDate = (dateStr: string) => {
  let formatted = dateStr.toLowerCase();
  Object.entries(MONTHS_PL).forEach(([en, pl]) => {
    formatted = formatted.replace(en, pl);
  });
  // Capitalize first letter of month if it's the start of string (optional, usually day is first)
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
};

export const useSubjects = () => {
  const [rawSubjects, setRawSubjects] =
    useState<Subject[]>([]);

  const [lastUpdate, setLastUpdate] =
    useState("");

  const { allLinks, updateSubjectLinks } = useLinks();

  const subjects = useMemo(() => {
    return rawSubjects.map(subject => ({
      ...subject,
      links: allLinks[subject.Przedmiot] || []
    }));
  }, [rawSubjects, allLinks]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response =
          await fetch(CSV_URL);

        const csvText =
          await response.text();

        Papa.parse(csvText, {
          skipEmptyLines: true,
          complete: (result) => {
            const rows = (result.data as string[][]).map(row => row.map(cell => (cell || "").trim()));
            // Find header row by looking for "Data" in the first cell
            const headerIndex = rows.findIndex(row => row[0]?.toLowerCase() === "data");
            if (headerIndex === -1) return;

            const headers = rows[headerIndex];
            const dataRows = rows.slice(headerIndex + 1);

            const subjectMap: Record<string, Subject> = {};
            // Initialize with known subjects to keep order if possible
            SUBJECT_NAMES.forEach(name => {
              subjectMap[name] = { Przedmiot: name };
            });

            const termCollections: Record<string, string[]> = {};

            dataRows.forEach(row => {
              const dateRaw = row[0];
              if (!dateRaw || dateRaw.toLowerCase() === "weekend") return;
              
              const date = formatPolishDate(dateRaw);

              // Track active sessions in this row to handle duration
              let activeSessions: Record<string, { start: string, term: number | null }> = {};

              for (let i = 1; i < headers.length; i++) {
                const time = headers[i];
                const cell = row[i] || "";
                
                if (cell.toLowerCase() === "weekend") break;

                const currentSubjects = cell.split(",").map(s => s.trim()).filter(Boolean);
                
                // End sessions not in current cell
                Object.keys(activeSessions).forEach(name => {
                  if (!currentSubjects.some(cs => getCanonicalName(cs) === name)) {
                    // Session ended
                    const session = activeSessions[name];
                    const termStr = `${date}, ${session.start}-${time}`;
                    const canonicalName = name;
                    
                    if (!subjectMap[canonicalName]) {
                      subjectMap[canonicalName] = { Przedmiot: canonicalName };
                    }

                    if (!termCollections[canonicalName]) termCollections[canonicalName] = [];
                    
                    if (session.term !== null) {
                       const subjectObj = subjectMap[canonicalName];
                       const key = `termin ${session.term}` as keyof Subject;
                       if (!subjectObj[key]) (subjectObj as any)[key] = termStr;
                       else termCollections[canonicalName].push(termStr);
                    } else {
                      termCollections[canonicalName].push(termStr);
                    }
                    delete activeSessions[name];
                  }
                });

                // Start or continue sessions
                currentSubjects.forEach(rawSub => {
                  const name = getCanonicalName(rawSub);
                  const termNum = getTermNumber(rawSub);
                  if (!activeSessions[name]) {
                    activeSessions[name] = { start: time, term: termNum };
                  }
                });
              }

              // End all active sessions at end of row
              Object.keys(activeSessions).forEach(name => {
                const session = activeSessions[name];
                // Try to guess next hour or use 22:00 as fallback
                const lastHeader = headers[headers.length - 1];
                let endTime = lastHeader;
                const match = lastHeader.match(/(\d+):(\d+)/);
                if (match) {
                  endTime = (parseInt(match[1]) + 1).toString().padStart(2, '0') + ":" + match[2];
                }

                const termStr = `${date}, ${session.start}-${endTime}`;
                const canonicalName = name;
                
                if (!subjectMap[canonicalName]) {
                  subjectMap[canonicalName] = { Przedmiot: canonicalName };
                }

                if (!termCollections[canonicalName]) termCollections[canonicalName] = [];
                
                if (session.term !== null) {
                    const subjectObj = subjectMap[canonicalName];
                    const key = `termin ${session.term}` as keyof Subject;
                    if (!subjectObj[key]) (subjectObj as any)[key] = termStr;
                    else termCollections[canonicalName].push(termStr);
                } else {
                  termCollections[canonicalName].push(termStr);
                }
              });
            });

            // Fill remaining terms from collections
            Object.keys(termCollections).forEach(name => {
              const subject = subjectMap[name];
              const collections = termCollections[name];
              let termIdx = 1;
              collections.forEach(termStr => {
                // Find next empty term slot
                while ((subject as any)[`termin ${termIdx}`] || (subject as any)[`termin${termIdx}`]) {
                  termIdx++;
                }
                (subject as any)[`termin ${termIdx}`] = termStr;
              });
            });

            // Filter out subjects with no terms if they weren't in initial list
            const finalSubjects = Object.values(subjectMap).filter(s => {
              const hasTerms = (s["termin 0"] || s["termin 1"] || s["termin 2"] || s["termin 3"]);
              return hasTerms || SUBJECT_NAMES.includes(s.Przedmiot);
            });

            setRawSubjects(finalSubjects);

            setLastUpdate(
              new Date().toLocaleString(
                "pl-PL"
              )
            );
          },
        });
      } catch (err) {
        console.error("Failed to fetch subjects:", err);
      }
    };

    fetchData();

    const interval = setInterval(
      fetchData,
      30000
    );

    return () =>
      clearInterval(interval);
  }, []);

  return {
    subjects,
    lastUpdate,
    updateSubjectLinks
  };
};
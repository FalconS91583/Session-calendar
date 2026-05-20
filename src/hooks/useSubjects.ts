import { useEffect, useState, useMemo } from "react";
import Papa from "papaparse";

import type { Subject } from "../types/Subject";
import { CSV_URL } from "../constants/sheets";
import { useLinks } from "./useLinks";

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
          header: true,
          skipEmptyLines: true,

          beforeFirstChunk: (
            chunk
          ) => {
            const lines =
              chunk.split("\n");

            return lines
              .slice(5)
              .join("\n");
          },

          complete: (result) => {
            const filtered = (
              result.data as Subject[]
            ).filter(
              (item) =>
                item.Przedmiot
            );

            setRawSubjects(filtered);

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
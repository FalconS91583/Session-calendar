import { useEffect, useState } from "react";
import Papa from "papaparse";

import type { Subject } from "../types/Subject";
import { CSV_URL } from "../constants/sheets";

export const useSubjects = () => {
  const [subjects, setSubjects] =
    useState<Subject[]>([]);

  const [lastUpdate, setLastUpdate] =
    useState("");

  useEffect(() => {
    const fetchData = async () => {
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

          setSubjects(filtered);

          setLastUpdate(
            new Date().toLocaleString(
              "pl-PL"
            )
          );
        },
      });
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
  };
};
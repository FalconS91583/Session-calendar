import { useEffect, useState } from "react";

type TermStatus =
  | "passed"
  | "failed";

export const useCompletedTerms =
  () => {
    const [
      termStatuses,
      setTermStatuses,
    ] = useState<
      Record<string, TermStatus>
    >({});

    useEffect(() => {
      const saved =
        localStorage.getItem(
          "termStatuses"
        );

      if (saved) {
        setTermStatuses(
          JSON.parse(saved)
        );
      }
    }, []);

    const updateStorage = (
      updated: Record<
        string,
        TermStatus
      >
    ) => {
      setTermStatuses(updated);

      localStorage.setItem(
        "termStatuses",
        JSON.stringify(updated)
      );
    };

    const togglePassed = (
      subject: string,
      label: string
    ) => {
      const key =
        `${subject}-${label}`;

      const updated = {
        ...termStatuses,
      };

      if (
        updated[key] === "passed"
      ) {
        delete updated[key];
      } else {
        updated[key] = "passed";
      }

      updateStorage(updated);
    };

    const toggleFailed = (
      subject: string,
      label: string
    ) => {
      const key =
        `${subject}-${label}`;

      const updated = {
        ...termStatuses,
      };

      if (
        updated[key] === "failed"
      ) {
        delete updated[key];
      } else {
        updated[key] = "failed";
      }

      updateStorage(updated);
    };

    return {
      termStatuses,
      togglePassed,
      toggleFailed,
    };
  };
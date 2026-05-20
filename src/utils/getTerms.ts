import type { Subject } from "../types/Subject";
import { parsePolishDate } from "./parsePolishDate";

export const getTerms = (
  subject: Subject
) => {
  return [
    {
      label: "Termin 0",
      value: subject["termin 0"],
    },
    {
      label: "Termin 1",
      value:
        subject["termin1"] ||
        subject["termin 1"],
    },
    {
      label: "Termin 2",
      value: subject["termin 2"],
    },
    {
      label: "Termin 3",
      value: subject["termin 3"],
    },
  ].filter(
    (term) =>
      term.value &&
      term.value !== "-" &&
      term.value.trim() !== ""
  );
};

export const getEarliestDate = (
  subject: Subject
) => {
  const terms = getTerms(subject);

  const dates = terms
    .map((term) =>
      parsePolishDate(
        term.value || ""
      )
    )
    .filter(Boolean) as Date[];

  if (!dates.length) {
    return new Date(2100, 0, 1);
  }

  return new Date(
    Math.min(
      ...dates.map((d) =>
        d.getTime()
      )
    )
  );
};
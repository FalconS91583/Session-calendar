export const parsePolishDate = (
  text: string
) => {
  if (!text) return null;

  const months: Record<string, number> =
    {
      stycznia: 0,
      january: 0,
      lutego: 1,
      february: 1,
      marca: 2,
      march: 2,
      kwietnia: 3,
      april: 3,
      maja: 4,
      may: 4,
      czerwca: 5,
      june: 5,
      lipca: 6,
      july: 6,
      sierpnia: 7,
      august: 7,
      września: 8,
      september: 8,
      października: 9,
      october: 9,
      listopada: 10,
      november: 10,
      grudnia: 11,
      december: 11,
    };

  // Try text format: "3 June" or "3 czerwca"
  const textMatch = text.match(
    /(\d{1,2})\s+(stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|września|października|listopada|grudnia|january|february|march|april|may|june|july|august|september|october|november|december)/i
  );

  if (textMatch) {
    const day = parseInt(textMatch[1]);
    const month = months[textMatch[2].toLowerCase()];
    return new Date(2026, month, day);
  }

  // Try numerical format: "03.06.2026" or "3.6" or "03/06"
  const numMatch = text.match(/(\d{1,2})[./-](\d{1,2})([./-](\d{4}))?/);
  if (numMatch) {
    const day = parseInt(numMatch[1]);
    const month = parseInt(numMatch[2]) - 1;
    const year = numMatch[4] ? parseInt(numMatch[4]) : 2026;
    return new Date(year, month, day);
  }

  return null;
};
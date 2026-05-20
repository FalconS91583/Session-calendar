export const parsePolishDate = (
  text: string
) => {
  if (!text) return null;

  const months: Record<string, number> =
    {
      stycznia: 0,
      lutego: 1,
      marca: 2,
      kwietnia: 3,
      maja: 4,
      czerwca: 5,
      lipca: 6,
      sierpnia: 7,
      września: 8,
      października: 9,
      listopada: 10,
      grudnia: 11,
    };

  const match = text.match(
    /(\d{1,2})\s+(stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|września|października|listopada|grudnia)/i
  );

  if (!match) return null;

  const day = parseInt(match[1]);

  const month =
    months[
      match[2].toLowerCase()
    ];

  return new Date(
    2026,
    month,
    day
  );
};
export type Link = {
  label: string;
  url: string;
};

export type Subject = {
  Przedmiot: string;
  Przepisanie?: string;
  Warunki?: string;

  "termin 0"?: string;
  termin1?: string;
  "termin 1"?: string;
  "termin 2"?: string;
  "termin 3"?: string;
  
  links?: Link[];
};

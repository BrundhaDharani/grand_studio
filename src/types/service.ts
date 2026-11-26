export type AddOn = {
  id: string;
  name: string;
  price: number | null; // null = On Request
};

export type NotCovered = {
  label: string;
  addOnId?: string; // add-on irundha, "+ Add" button kaattum
};

export type Service = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  startingPrice: string;
  icon: string;
  overview: string[];
  benefits: string[];
  covers: string[];
  gallery: string[];
  video: string;
  packageName: string;
  basePrice: number;
  covered: string[];
  notCovered: NotCovered[];
  addOns: AddOn[];
};
export type Package = {
  id: string;
  name: string;
  price: number;
  icon: string;          // 📷 👑 💎
  badge?: string;        // "Most Popular"
  features: string[];
  includes?: string[];   // indha package-la ulla add-on ids
  askUs?: string[];      // add-on illaadha, "Ask us" items
};


  export type AddOn = {
  id: string;
  name: string;
  price: number | null;
  preview?: string; // sample video path
};     // sample video path (optional)


export type Service = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  startingPrice: string;
  icon: string;
  cardVideo?: string;    // card-la icon badhila video (optional)
  overview: string[];
  benefits: string[];
  covers: string[];
  gallery: string[];
  video: string;
  packages: Package[];
  addOns: AddOn[];
};
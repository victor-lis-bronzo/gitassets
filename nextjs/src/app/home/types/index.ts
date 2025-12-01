
export type CardTemplateWithUser = {
  id: string;
  name: string;
  price: number; 
  visibility: "PRIVATE" | "PUBLIC";
  userId: string;
  user: {
    name: string | null;
  };
  metadata: {
    rating: number;
    reviews: number;
    category: "Cards" | "Templates" | "Icons";
    gradient: string;
  };
};

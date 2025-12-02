export type CardTemplate = {
  id: string;
  name: string;
  visibility: "PUBLIC" | "PRIVATE";
  svgContent: string;
  fields: Record<string, string>;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  price: number;
  user: {
    name: string | null;
  };
};

// export type CardTemplateWithUser = {
//   id: string;
//   name: string;
//   price: number;
//   visibility: "PRIVATE" | "PUBLIC";
//   userId: string;
//   user: {
//     name: string | null;
//   };
// };

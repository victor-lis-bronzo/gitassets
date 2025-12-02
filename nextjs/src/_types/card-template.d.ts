export type CardTemplate = {
  id: string;
  name: string;
  visibility: "PUBLIC" | "PRIVATE";
  svgContent: string;
  fields: any;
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

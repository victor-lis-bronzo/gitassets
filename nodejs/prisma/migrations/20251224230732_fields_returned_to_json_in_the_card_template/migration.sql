/*
  Warnings:

  - The `fields` column on the `CardTemplate` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "CardTemplate" DROP COLUMN "fields",
ADD COLUMN     "fields" JSONB;

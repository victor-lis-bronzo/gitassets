/*
  Warnings:

  - You are about to drop the column `cardId` on the `UserCard` table. All the data in the column will be lost.
  - Added the required column `data` to the `UserCard` table without a default value. This is not possible if the table is not empty.
  - Added the required column `templateId` to the `UserCard` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "UserCard" DROP COLUMN "cardId",
ADD COLUMN     "data" JSONB NOT NULL,
ADD COLUMN     "templateId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "UserCard" ADD CONSTRAINT "UserCard_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserCard" ADD CONSTRAINT "UserCard_templateId_fkey" FOREIGN KEY ("templateId") REFERENCES "CardTemplate"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

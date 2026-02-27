/*
  Warnings:

  - Added the required column `userId` to the `UserCardCategory` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "UserCardCategory" ADD COLUMN     "userId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "UserCardCategory" ADD CONSTRAINT "UserCardCategory_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

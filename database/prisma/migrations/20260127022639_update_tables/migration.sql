-- DropForeignKey
ALTER TABLE "UserCard" DROP CONSTRAINT "UserCard_templateId_fkey";

-- AddForeignKey
ALTER TABLE "UserCard" ADD CONSTRAINT "UserCard_templateId_fkey" FOREIGN KEY ("templateId") REFERENCES "CardTemplate"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AlterTable
ALTER TABLE "UserCard" ADD COLUMN     "categoryId" TEXT;

-- CreateTable
CREATE TABLE "UserCardCategory" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserCardCategory_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "UserCard" ADD CONSTRAINT "UserCard_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "UserCardCategory"("id") ON DELETE CASCADE ON UPDATE CASCADE;

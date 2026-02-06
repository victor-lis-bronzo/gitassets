-- AlterTable
ALTER TABLE "CardTemplate" ADD COLUMN     "categoryId" TEXT;

-- CreateTable
CREATE TABLE "CardTemplateCategory" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CardTemplateCategory_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "CardTemplate" ADD CONSTRAINT "CardTemplate_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "CardTemplateCategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;

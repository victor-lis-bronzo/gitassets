/*
  Warnings:

  - The values [PASSWORD_RECOVERY] on the enum `AuthCodeType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "AuthCodeType_new" AS ENUM ('ACCOUNT_VALIDATION', 'LOGIN', 'PROFILE_UPDATE');
ALTER TABLE "AuthCode" ALTER COLUMN "type" TYPE "AuthCodeType_new" USING ("type"::text::"AuthCodeType_new");
ALTER TYPE "AuthCodeType" RENAME TO "AuthCodeType_old";
ALTER TYPE "AuthCodeType_new" RENAME TO "AuthCodeType";
DROP TYPE "public"."AuthCodeType_old";
COMMIT;

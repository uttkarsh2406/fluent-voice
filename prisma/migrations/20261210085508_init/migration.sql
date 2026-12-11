/*
  Warnings:

  - You are about to drop the column `r20ObjectKey` on the `Generation` table. All the data in the column will be lost.
  - You are about to drop the column `r20ObjectKey` on the `Voice` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Generation" DROP COLUMN "r20ObjectKey",
ADD COLUMN     "r2ObjectKey" TEXT;

-- AlterTable
ALTER TABLE "Voice" DROP COLUMN "r20ObjectKey",
ADD COLUMN     "r2ObjectKey" TEXT;

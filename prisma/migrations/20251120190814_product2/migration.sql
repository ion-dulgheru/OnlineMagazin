/*
  Warnings:

  - The `id` column on the `Product` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Product" DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ALTER COLUMN "createdAt" SET DATA TYPE TIMESTAMPTZ(6),
ADD CONSTRAINT "Product_pkey" PRIMARY KEY ("id");

-- RenameIndex
ALTER INDEX "Product_slug_key" RENAME TO "product_slug_key";

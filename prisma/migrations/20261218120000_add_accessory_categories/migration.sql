CREATE TABLE "AccessoryCategory" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "AccessoryCategory_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "AccessoryCategory_name_key" ON "AccessoryCategory"("name");
CREATE UNIQUE INDEX "AccessoryCategory_slug_key" ON "AccessoryCategory"("slug");
CREATE INDEX "AccessoryCategory_isActive_order_idx" ON "AccessoryCategory"("isActive", "order");

INSERT INTO "AccessoryCategory" ("id", "name", "slug", "order", "updatedAt")
VALUES
    ('00000000-0000-4000-8000-000000000001', 'Pulsera', 'pulsera', 0, CURRENT_TIMESTAMP),
    ('00000000-0000-4000-8000-000000000002', 'Collar', 'collar', 1, CURRENT_TIMESTAMP);

ALTER TABLE "Product" ADD COLUMN "accessoryCategoryId" TEXT;

UPDATE "Product"
SET "accessoryCategoryId" = CASE "type"
    WHEN 'BRACELET' THEN '00000000-0000-4000-8000-000000000001'
    WHEN 'NECKLACE' THEN '00000000-0000-4000-8000-000000000002'
END;

ALTER TABLE "Product" ALTER COLUMN "accessoryCategoryId" SET NOT NULL;
CREATE INDEX "Product_accessoryCategoryId_idx" ON "Product"("accessoryCategoryId");
ALTER TABLE "Product" ADD CONSTRAINT "Product_accessoryCategoryId_fkey"
    FOREIGN KEY ("accessoryCategoryId") REFERENCES "AccessoryCategory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

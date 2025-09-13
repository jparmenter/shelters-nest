-- CreateEnum
CREATE TYPE "public"."IntakeStatus" AS ENUM ('INTAKE', 'AVAILABLE', 'TRAPPED_RELEASED', 'FOSTERED', 'ADOPTED');

-- CreateTable
CREATE TABLE "public"."org" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "address" TEXT,
    "phone" TEXT,
    "email" TEXT,
    "website" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "org_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."cat" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "sex" TEXT,
    "age" INTEGER,
    "breed" TEXT,
    "color" TEXT,
    "status" "public"."IntakeStatus" NOT NULL DEFAULT 'INTAKE',
    "orgId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cat_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."cat" ADD CONSTRAINT "cat_orgId_fkey" FOREIGN KEY ("orgId") REFERENCES "public"."org"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

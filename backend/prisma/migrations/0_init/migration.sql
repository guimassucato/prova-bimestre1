-- CreateTable
CREATE TABLE "Viagem" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "dataSaida" TIMESTAMP(3) NOT NULL,
    "dataChegada" TIMESTAMP(3) NOT NULL,
    "valor" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Viagem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Destino" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "viagemId" INTEGER NOT NULL,

    CONSTRAINT "Destino_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Destino" ADD CONSTRAINT "Destino_viagemId_fkey" FOREIGN KEY ("viagemId") REFERENCES "Viagem"("id") ON DELETE CASCADE ON UPDATE CASCADE;
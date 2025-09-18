/*
  Warnings:

  - You are about to drop the column `back` on the `flashcards` table. All the data in the column will be lost.
  - You are about to drop the column `category` on the `flashcards` table. All the data in the column will be lost.
  - You are about to drop the column `deckId` on the `flashcards` table. All the data in the column will be lost.
  - You are about to drop the column `difficulty` on the `flashcards` table. All the data in the column will be lost.
  - You are about to drop the column `front` on the `flashcards` table. All the data in the column will be lost.
  - You are about to drop the `decks` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `text` to the `flashcards` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `flashcards` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `flashcards` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "decks" DROP CONSTRAINT "decks_userId_fkey";

-- DropForeignKey
ALTER TABLE "flashcards" DROP CONSTRAINT "flashcards_deckId_fkey";

-- AlterTable
ALTER TABLE "flashcards" DROP COLUMN "back",
DROP COLUMN "category",
DROP COLUMN "deckId",
DROP COLUMN "difficulty",
DROP COLUMN "front",
ADD COLUMN     "text" TEXT NOT NULL,
ADD COLUMN     "title" TEXT NOT NULL,
ADD COLUMN     "userId" TEXT NOT NULL;

-- DropTable
DROP TABLE "decks";

-- AddForeignKey
ALTER TABLE "flashcards" ADD CONSTRAINT "flashcards_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

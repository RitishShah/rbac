/*
  Warnings:

  - You are about to drop the column `name` on the `permission` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[resource]` on the table `Permission` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `action` to the `Permission` table without a default value. This is not possible if the table is not empty.
  - Added the required column `resource` to the `Permission` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `Permission_name_key` ON `Permission`;

-- AlterTable
ALTER TABLE `Permission` DROP COLUMN `name`,
    ADD COLUMN `action` VARCHAR(191) NOT NULL,
    ADD COLUMN `resource` VARCHAR(191) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Permission_resource_key` ON `Permission`(`resource`);

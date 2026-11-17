import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_pages_blocks_image_text_position" ADD VALUE 'top';
  ALTER TYPE "public"."enum_pages_blocks_image_text_position" ADD VALUE 'bottom';
  ALTER TYPE "public"."enum__pages_v_blocks_image_text_position" ADD VALUE 'top';
  ALTER TYPE "public"."enum__pages_v_blocks_image_text_position" ADD VALUE 'bottom';
  ALTER TABLE "users" ALTER COLUMN "role" DROP NOT NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  // The previous schema only supports left/right. Preserve the blocks on rollback.
  await db.execute(sql`
   UPDATE "pages_blocks_image_text" SET "position" = 'left' WHERE "position"::text IN ('top', 'bottom');
  UPDATE "_pages_v_blocks_image_text" SET "position" = 'left' WHERE "position"::text IN ('top', 'bottom');
  ALTER TABLE "pages_blocks_image_text" ALTER COLUMN "position" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_image_text" ALTER COLUMN "position" SET DEFAULT 'left'::text;
  DROP TYPE "public"."enum_pages_blocks_image_text_position";
  CREATE TYPE "public"."enum_pages_blocks_image_text_position" AS ENUM('left', 'right');
  ALTER TABLE "pages_blocks_image_text" ALTER COLUMN "position" SET DEFAULT 'left'::"public"."enum_pages_blocks_image_text_position";
  ALTER TABLE "pages_blocks_image_text" ALTER COLUMN "position" SET DATA TYPE "public"."enum_pages_blocks_image_text_position" USING "position"::"public"."enum_pages_blocks_image_text_position";
  ALTER TABLE "_pages_v_blocks_image_text" ALTER COLUMN "position" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_image_text" ALTER COLUMN "position" SET DEFAULT 'left'::text;
  DROP TYPE "public"."enum__pages_v_blocks_image_text_position";
  CREATE TYPE "public"."enum__pages_v_blocks_image_text_position" AS ENUM('left', 'right');
  ALTER TABLE "_pages_v_blocks_image_text" ALTER COLUMN "position" SET DEFAULT 'left'::"public"."enum__pages_v_blocks_image_text_position";
  ALTER TABLE "_pages_v_blocks_image_text" ALTER COLUMN "position" SET DATA TYPE "public"."enum__pages_v_blocks_image_text_position" USING "position"::"public"."enum__pages_v_blocks_image_text_position";
  UPDATE "users" SET "role" = 'editor' WHERE "role" IS NULL;
  ALTER TABLE "users" ALTER COLUMN "role" SET NOT NULL;`)
}

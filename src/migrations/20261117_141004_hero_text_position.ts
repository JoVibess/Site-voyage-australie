import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_hero_text_position" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__pages_v_version_hero_text_position" AS ENUM('left', 'center');
  ALTER TABLE "pages" ADD COLUMN "hero_text_position" "enum_pages_hero_text_position" DEFAULT 'left';
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_text_position" "enum__pages_v_version_hero_text_position" DEFAULT 'left';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages" DROP COLUMN "hero_text_position";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_text_position";
  DROP TYPE "public"."enum_pages_hero_text_position";
  DROP TYPE "public"."enum__pages_v_version_hero_text_position";`)
}

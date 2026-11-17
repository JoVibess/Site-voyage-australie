import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_parcours_steps" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" jsonb,
    "image_id" integer,
    "information" varchar
  );

  CREATE TABLE "pages_blocks_parcours" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "introduction" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_parcours_steps" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" jsonb,
    "image_id" integer,
    "information" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_pages_v_blocks_parcours" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "introduction" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  ALTER TABLE "pages_blocks_parcours_steps" ADD CONSTRAINT "pages_blocks_parcours_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_parcours_steps" ADD CONSTRAINT "pages_blocks_parcours_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_parcours"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_parcours" ADD CONSTRAINT "pages_blocks_parcours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_parcours_steps" ADD CONSTRAINT "_pages_v_blocks_parcours_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_parcours_steps" ADD CONSTRAINT "_pages_v_blocks_parcours_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_parcours"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_parcours" ADD CONSTRAINT "_pages_v_blocks_parcours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_parcours_steps_order_idx" ON "pages_blocks_parcours_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_parcours_steps_parent_id_idx" ON "pages_blocks_parcours_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_parcours_steps_image_idx" ON "pages_blocks_parcours_steps" USING btree ("image_id");
  CREATE INDEX "pages_blocks_parcours_order_idx" ON "pages_blocks_parcours" USING btree ("_order");
  CREATE INDEX "pages_blocks_parcours_parent_id_idx" ON "pages_blocks_parcours" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_parcours_path_idx" ON "pages_blocks_parcours" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_parcours_steps_order_idx" ON "_pages_v_blocks_parcours_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_parcours_steps_parent_id_idx" ON "_pages_v_blocks_parcours_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_parcours_steps_image_idx" ON "_pages_v_blocks_parcours_steps" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_parcours_order_idx" ON "_pages_v_blocks_parcours" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_parcours_parent_id_idx" ON "_pages_v_blocks_parcours" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_parcours_path_idx" ON "_pages_v_blocks_parcours" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_parcours_steps" CASCADE;
  DROP TABLE "pages_blocks_parcours" CASCADE;
  DROP TABLE "_pages_v_blocks_parcours_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_parcours" CASCADE;`)
}

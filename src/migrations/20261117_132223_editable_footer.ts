import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "site_settings_footer_menus_links" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar NOT NULL,
    "href" varchar NOT NULL,
    "new_tab" boolean DEFAULT false
  );

  CREATE TABLE "site_settings_footer_menus" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar NOT NULL
  );

  CREATE TABLE "site_settings_footer_social_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar NOT NULL,
    "href" varchar NOT NULL,
    "new_tab" boolean DEFAULT false
  );

  CREATE TABLE "site_settings_footer_legal_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar NOT NULL,
    "href" varchar NOT NULL,
    "new_tab" boolean DEFAULT false
  );

  ALTER TABLE "site_settings" ADD COLUMN "footer_logo_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "footer_contact_title" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "footer_phone" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "footer_address" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "footer_copyright" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "footer_show_admin_link" boolean DEFAULT true;
  ALTER TABLE "site_settings_footer_menus_links" ADD CONSTRAINT "site_settings_footer_menus_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_footer_menus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_footer_menus" ADD CONSTRAINT "site_settings_footer_menus_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_footer_social_links" ADD CONSTRAINT "site_settings_footer_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_footer_legal_links" ADD CONSTRAINT "site_settings_footer_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_settings_footer_menus_links_order_idx" ON "site_settings_footer_menus_links" USING btree ("_order");
  CREATE INDEX "site_settings_footer_menus_links_parent_id_idx" ON "site_settings_footer_menus_links" USING btree ("_parent_id");
  CREATE INDEX "site_settings_footer_menus_order_idx" ON "site_settings_footer_menus" USING btree ("_order");
  CREATE INDEX "site_settings_footer_menus_parent_id_idx" ON "site_settings_footer_menus" USING btree ("_parent_id");
  CREATE INDEX "site_settings_footer_social_links_order_idx" ON "site_settings_footer_social_links" USING btree ("_order");
  CREATE INDEX "site_settings_footer_social_links_parent_id_idx" ON "site_settings_footer_social_links" USING btree ("_parent_id");
  CREATE INDEX "site_settings_footer_legal_links_order_idx" ON "site_settings_footer_legal_links" USING btree ("_order");
  CREATE INDEX "site_settings_footer_legal_links_parent_id_idx" ON "site_settings_footer_legal_links" USING btree ("_parent_id");
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_footer_logo_id_media_id_fk" FOREIGN KEY ("footer_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "site_settings_footer_logo_idx" ON "site_settings" USING btree ("footer_logo_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings_footer_menus_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_footer_menus" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_footer_social_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_footer_legal_links" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "site_settings_footer_menus_links" CASCADE;
  DROP TABLE "site_settings_footer_menus" CASCADE;
  DROP TABLE "site_settings_footer_social_links" CASCADE;
  DROP TABLE "site_settings_footer_legal_links" CASCADE;
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_footer_logo_id_media_id_fk";

  DROP INDEX "site_settings_footer_logo_idx";
  ALTER TABLE "site_settings" DROP COLUMN "footer_logo_id";
  ALTER TABLE "site_settings" DROP COLUMN "footer_contact_title";
  ALTER TABLE "site_settings" DROP COLUMN "footer_phone";
  ALTER TABLE "site_settings" DROP COLUMN "footer_address";
  ALTER TABLE "site_settings" DROP COLUMN "footer_copyright";
  ALTER TABLE "site_settings" DROP COLUMN "footer_show_admin_link";`)
}

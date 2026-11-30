import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import translations from './data/study-trip-en.json'

const dictionary: Record<string, string> = translations
function translate(value: unknown): unknown {
  if (typeof value === 'string') return dictionary[value] ?? value
  if (Array.isArray(value)) return value.map(translate)
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, translate(item)]))
  return value
}
const localizedTables: Record<string, [string, string][]> = {
  "media_locales": [
    [
      "alt",
      "varchar"
    ]
  ],
  "pages_blocks_parcours_steps_locales": [
    [
      "title",
      "varchar"
    ],
    [
      "description",
      "jsonb"
    ],
    [
      "information",
      "varchar"
    ]
  ],
  "pages_blocks_parcours_locales": [
    [
      "eyebrow",
      "varchar"
    ],
    [
      "heading",
      "varchar"
    ],
    [
      "introduction",
      "varchar"
    ]
  ],
  "pages_blocks_team_members_locales": [
    [
      "role",
      "varchar"
    ],
    [
      "description",
      "jsonb"
    ]
  ],
  "pages_blocks_team_locales": [
    [
      "heading",
      "varchar"
    ],
    [
      "note",
      "varchar"
    ]
  ],
  "pages_blocks_rich_text_locales": [
    [
      "heading",
      "varchar"
    ],
    [
      "content",
      "jsonb"
    ]
  ],
  "pages_blocks_image_text_locales": [
    [
      "eyebrow",
      "varchar"
    ],
    [
      "heading",
      "varchar"
    ],
    [
      "content",
      "jsonb"
    ]
  ],
  "pages_blocks_video_locales": [
    [
      "heading",
      "varchar"
    ],
    [
      "caption",
      "varchar"
    ]
  ],
  "pages_blocks_image_locales": [
    [
      "caption",
      "varchar"
    ]
  ],
  "pages_blocks_carousel_items_locales": [
    [
      "caption",
      "varchar"
    ]
  ],
  "pages_blocks_carousel_locales": [
    [
      "heading",
      "varchar"
    ]
  ],
  "pages_blocks_gallery_items_locales": [
    [
      "caption",
      "varchar"
    ]
  ],
  "pages_blocks_gallery_locales": [
    [
      "heading",
      "varchar"
    ]
  ],
  "pages_locales": [
    [
      "title",
      "varchar"
    ],
    [
      "hero_eyebrow",
      "varchar"
    ],
    [
      "hero_heading",
      "varchar"
    ],
    [
      "hero_description",
      "varchar"
    ],
    [
      "hero_link_label",
      "varchar"
    ],
    [
      "seo_title",
      "varchar"
    ],
    [
      "seo_description",
      "varchar"
    ]
  ],
  "_pages_v_blocks_parcours_steps_locales": [
    [
      "title",
      "varchar"
    ],
    [
      "description",
      "jsonb"
    ],
    [
      "information",
      "varchar"
    ]
  ],
  "_pages_v_blocks_parcours_locales": [
    [
      "eyebrow",
      "varchar"
    ],
    [
      "heading",
      "varchar"
    ],
    [
      "introduction",
      "varchar"
    ]
  ],
  "_pages_v_blocks_team_members_locales": [
    [
      "role",
      "varchar"
    ],
    [
      "description",
      "jsonb"
    ]
  ],
  "_pages_v_blocks_team_locales": [
    [
      "heading",
      "varchar"
    ],
    [
      "note",
      "varchar"
    ]
  ],
  "_pages_v_blocks_rich_text_locales": [
    [
      "heading",
      "varchar"
    ],
    [
      "content",
      "jsonb"
    ]
  ],
  "_pages_v_blocks_image_text_locales": [
    [
      "eyebrow",
      "varchar"
    ],
    [
      "heading",
      "varchar"
    ],
    [
      "content",
      "jsonb"
    ]
  ],
  "_pages_v_blocks_video_locales": [
    [
      "heading",
      "varchar"
    ],
    [
      "caption",
      "varchar"
    ]
  ],
  "_pages_v_blocks_image_locales": [
    [
      "caption",
      "varchar"
    ]
  ],
  "_pages_v_blocks_carousel_items_locales": [
    [
      "caption",
      "varchar"
    ]
  ],
  "_pages_v_blocks_carousel_locales": [
    [
      "heading",
      "varchar"
    ]
  ],
  "_pages_v_blocks_gallery_items_locales": [
    [
      "caption",
      "varchar"
    ]
  ],
  "_pages_v_blocks_gallery_locales": [
    [
      "heading",
      "varchar"
    ]
  ],
  "_pages_v_locales": [
    [
      "version_title",
      "varchar"
    ],
    [
      "version_hero_eyebrow",
      "varchar"
    ],
    [
      "version_hero_heading",
      "varchar"
    ],
    [
      "version_hero_description",
      "varchar"
    ],
    [
      "version_hero_link_label",
      "varchar"
    ],
    [
      "version_seo_title",
      "varchar"
    ],
    [
      "version_seo_description",
      "varchar"
    ]
  ],
  "site_settings_navigation_locales": [
    [
      "label",
      "varchar"
    ]
  ],
  "site_settings_footer_menus_links_locales": [
    [
      "label",
      "varchar"
    ]
  ],
  "site_settings_footer_menus_locales": [
    [
      "title",
      "varchar"
    ]
  ],
  "site_settings_footer_social_links_locales": [
    [
      "label",
      "varchar"
    ]
  ],
  "site_settings_footer_legal_links_locales": [
    [
      "label",
      "varchar"
    ]
  ],
  "site_settings_locales": [
    [
      "tagline",
      "varchar"
    ],
    [
      "footer_text",
      "varchar"
    ],
    [
      "footer_contact_title",
      "varchar"
    ],
    [
      "footer_address",
      "varchar"
    ],
    [
      "footer_copyright",
      "varchar"
    ]
  ]
}


export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('fr', 'en');
  CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM('fr', 'en');
  CREATE TABLE "media_locales" (
  	"alt" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pages_blocks_parcours_steps_locales" (
  	"title" varchar,
  	"description" jsonb,
  	"information" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_parcours_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"introduction" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_team_members_locales" (
  	"role" varchar,
  	"description" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_team_locales" (
  	"heading" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_rich_text_locales" (
  	"heading" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_image_text_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_video_locales" (
  	"heading" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_image_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_carousel_items_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_carousel_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_gallery_items_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_gallery_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_locales" (
  	"title" varchar,
  	"hero_eyebrow" varchar,
  	"hero_heading" varchar,
  	"hero_description" varchar,
  	"hero_link_label" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_parcours_steps_locales" (
  	"title" varchar,
  	"description" jsonb,
  	"information" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_parcours_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"introduction" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_team_members_locales" (
  	"role" varchar,
  	"description" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_team_locales" (
  	"heading" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text_locales" (
  	"heading" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_image_text_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_video_locales" (
  	"heading" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_image_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_carousel_items_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_carousel_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_items_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_locales" (
  	"version_title" varchar,
  	"version_hero_eyebrow" varchar,
  	"version_hero_heading" varchar,
  	"version_hero_description" varchar,
  	"version_hero_link_label" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "site_settings_navigation_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_footer_menus_links_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_footer_menus_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_footer_social_links_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_footer_legal_links_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_locales" (
  	"tagline" varchar DEFAULT 'Un voyage, mille horizons.',
  	"footer_text" varchar,
  	"footer_contact_title" varchar,
  	"footer_address" varchar,
  	"footer_copyright" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "_pages_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_pages_v" ADD COLUMN "published_locale" "enum__pages_v_published_locale";
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_parcours_steps_locales" ADD CONSTRAINT "pages_blocks_parcours_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_parcours_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_parcours_locales" ADD CONSTRAINT "pages_blocks_parcours_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_parcours"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_members_locales" ADD CONSTRAINT "pages_blocks_team_members_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_locales" ADD CONSTRAINT "pages_blocks_team_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text_locales" ADD CONSTRAINT "pages_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_text_locales" ADD CONSTRAINT "pages_blocks_image_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_video_locales" ADD CONSTRAINT "pages_blocks_video_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_locales" ADD CONSTRAINT "pages_blocks_image_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_carousel_items_locales" ADD CONSTRAINT "pages_blocks_carousel_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_carousel_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_carousel_locales" ADD CONSTRAINT "pages_blocks_carousel_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_items_locales" ADD CONSTRAINT "pages_blocks_gallery_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_locales" ADD CONSTRAINT "pages_blocks_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_parcours_steps_locales" ADD CONSTRAINT "_pages_v_blocks_parcours_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_parcours_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_parcours_locales" ADD CONSTRAINT "_pages_v_blocks_parcours_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_parcours"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_members_locales" ADD CONSTRAINT "_pages_v_blocks_team_members_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_locales" ADD CONSTRAINT "_pages_v_blocks_team_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text_locales" ADD CONSTRAINT "_pages_v_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_text_locales" ADD CONSTRAINT "_pages_v_blocks_image_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video_locales" ADD CONSTRAINT "_pages_v_blocks_video_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_locales" ADD CONSTRAINT "_pages_v_blocks_image_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_carousel_items_locales" ADD CONSTRAINT "_pages_v_blocks_carousel_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_carousel_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_carousel_locales" ADD CONSTRAINT "_pages_v_blocks_carousel_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_items_locales" ADD CONSTRAINT "_pages_v_blocks_gallery_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_locales" ADD CONSTRAINT "_pages_v_blocks_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_navigation_locales" ADD CONSTRAINT "site_settings_navigation_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_footer_menus_links_locales" ADD CONSTRAINT "site_settings_footer_menus_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_footer_menus_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_footer_menus_locales" ADD CONSTRAINT "site_settings_footer_menus_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_footer_menus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_footer_social_links_locales" ADD CONSTRAINT "site_settings_footer_social_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_footer_social_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_footer_legal_links_locales" ADD CONSTRAINT "site_settings_footer_legal_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_footer_legal_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_locales_parent_id_idx" ON "media_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_parcours_steps_locales_locale_parent_id_unique" ON "pages_blocks_parcours_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_parcours_steps_locales_parent_id_idx" ON "pages_blocks_parcours_steps_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_parcours_locales_locale_parent_id_unique" ON "pages_blocks_parcours_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_parcours_locales_parent_id_idx" ON "pages_blocks_parcours_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_team_members_locales_locale_parent_id_unique" ON "pages_blocks_team_members_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_team_members_locales_parent_id_idx" ON "pages_blocks_team_members_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_team_locales_locale_parent_id_unique" ON "pages_blocks_team_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_team_locales_parent_id_idx" ON "pages_blocks_team_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_rich_text_locales_locale_parent_id_unique" ON "pages_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_rich_text_locales_parent_id_idx" ON "pages_blocks_rich_text_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_image_text_locales_locale_parent_id_unique" ON "pages_blocks_image_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_image_text_locales_parent_id_idx" ON "pages_blocks_image_text_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_video_locales_locale_parent_id_unique" ON "pages_blocks_video_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_video_locales_parent_id_idx" ON "pages_blocks_video_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_image_locales_locale_parent_id_unique" ON "pages_blocks_image_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_image_locales_parent_id_idx" ON "pages_blocks_image_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_carousel_items_locales_locale_parent_id_unique" ON "pages_blocks_carousel_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_carousel_items_locales_parent_id_idx" ON "pages_blocks_carousel_items_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_carousel_locales_locale_parent_id_unique" ON "pages_blocks_carousel_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_carousel_locales_parent_id_idx" ON "pages_blocks_carousel_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_gallery_items_locales_locale_parent_id_unique" ON "pages_blocks_gallery_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_gallery_items_locales_parent_id_idx" ON "pages_blocks_gallery_items_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_gallery_locales_locale_parent_id_unique" ON "pages_blocks_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_gallery_locales_parent_id_idx" ON "pages_blocks_gallery_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "pages_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_parcours_steps_locales_locale_parent_id_uniq" ON "_pages_v_blocks_parcours_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_parcours_steps_locales_parent_id_idx" ON "_pages_v_blocks_parcours_steps_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_parcours_locales_locale_parent_id_unique" ON "_pages_v_blocks_parcours_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_parcours_locales_parent_id_idx" ON "_pages_v_blocks_parcours_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_team_members_locales_locale_parent_id_unique" ON "_pages_v_blocks_team_members_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_team_members_locales_parent_id_idx" ON "_pages_v_blocks_team_members_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_team_locales_locale_parent_id_unique" ON "_pages_v_blocks_team_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_team_locales_parent_id_idx" ON "_pages_v_blocks_team_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_rich_text_locales_locale_parent_id_unique" ON "_pages_v_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_locales_parent_id_idx" ON "_pages_v_blocks_rich_text_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_image_text_locales_locale_parent_id_unique" ON "_pages_v_blocks_image_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_image_text_locales_parent_id_idx" ON "_pages_v_blocks_image_text_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_video_locales_locale_parent_id_unique" ON "_pages_v_blocks_video_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_video_locales_parent_id_idx" ON "_pages_v_blocks_video_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_image_locales_locale_parent_id_unique" ON "_pages_v_blocks_image_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_image_locales_parent_id_idx" ON "_pages_v_blocks_image_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_carousel_items_locales_locale_parent_id_uniq" ON "_pages_v_blocks_carousel_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_carousel_items_locales_parent_id_idx" ON "_pages_v_blocks_carousel_items_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_carousel_locales_locale_parent_id_unique" ON "_pages_v_blocks_carousel_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_carousel_locales_parent_id_idx" ON "_pages_v_blocks_carousel_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_gallery_items_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_gallery_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_items_locales_parent_id_idx" ON "_pages_v_blocks_gallery_items_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_gallery_locales_locale_parent_id_unique" ON "_pages_v_blocks_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_locales_parent_id_idx" ON "_pages_v_blocks_gallery_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_id_unique" ON "_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_locales_parent_id_idx" ON "_pages_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_navigation_locales_locale_parent_id_unique" ON "site_settings_navigation_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_navigation_locales_parent_id_idx" ON "site_settings_navigation_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_footer_menus_links_locales_locale_parent_id_un" ON "site_settings_footer_menus_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_footer_menus_links_locales_parent_id_idx" ON "site_settings_footer_menus_links_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_footer_menus_locales_locale_parent_id_unique" ON "site_settings_footer_menus_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_footer_menus_locales_parent_id_idx" ON "site_settings_footer_menus_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_footer_social_links_locales_locale_parent_id_u" ON "site_settings_footer_social_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_footer_social_links_locales_parent_id_idx" ON "site_settings_footer_social_links_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_footer_legal_links_locales_locale_parent_id_un" ON "site_settings_footer_legal_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_footer_legal_links_locales_parent_id_idx" ON "site_settings_footer_legal_links_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_locales_locale_parent_id_unique" ON "site_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_locales_parent_id_idx" ON "site_settings_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_snapshot_idx" ON "_pages_v" USING btree ("snapshot");
  CREATE INDEX "_pages_v_published_locale_idx" ON "_pages_v" USING btree ("published_locale");
  INSERT INTO "media_locales" ("alt", "_locale", "_parent_id") SELECT "alt", 'fr', "id" FROM "media";
  INSERT INTO "pages_blocks_parcours_steps_locales" ("title", "description", "information", "_locale", "_parent_id") SELECT "title", "description", "information", 'fr', "id" FROM "pages_blocks_parcours_steps";
  INSERT INTO "pages_blocks_parcours_locales" ("eyebrow", "heading", "introduction", "_locale", "_parent_id") SELECT "eyebrow", "heading", "introduction", 'fr', "id" FROM "pages_blocks_parcours";
  INSERT INTO "pages_blocks_team_members_locales" ("role", "description", "_locale", "_parent_id") SELECT "role", "description", 'fr', "id" FROM "pages_blocks_team_members";
  INSERT INTO "pages_blocks_team_locales" ("heading", "note", "_locale", "_parent_id") SELECT "heading", "note", 'fr', "id" FROM "pages_blocks_team";
  INSERT INTO "pages_blocks_rich_text_locales" ("heading", "content", "_locale", "_parent_id") SELECT "heading", "content", 'fr', "id" FROM "pages_blocks_rich_text";
  INSERT INTO "pages_blocks_image_text_locales" ("eyebrow", "heading", "content", "_locale", "_parent_id") SELECT "eyebrow", "heading", "content", 'fr', "id" FROM "pages_blocks_image_text";
  INSERT INTO "pages_blocks_video_locales" ("heading", "caption", "_locale", "_parent_id") SELECT "heading", "caption", 'fr', "id" FROM "pages_blocks_video";
  INSERT INTO "pages_blocks_image_locales" ("caption", "_locale", "_parent_id") SELECT "caption", 'fr', "id" FROM "pages_blocks_image";
  INSERT INTO "pages_blocks_carousel_items_locales" ("caption", "_locale", "_parent_id") SELECT "caption", 'fr', "id" FROM "pages_blocks_carousel_items";
  INSERT INTO "pages_blocks_carousel_locales" ("heading", "_locale", "_parent_id") SELECT "heading", 'fr', "id" FROM "pages_blocks_carousel";
  INSERT INTO "pages_blocks_gallery_items_locales" ("caption", "_locale", "_parent_id") SELECT "caption", 'fr', "id" FROM "pages_blocks_gallery_items";
  INSERT INTO "pages_blocks_gallery_locales" ("heading", "_locale", "_parent_id") SELECT "heading", 'fr', "id" FROM "pages_blocks_gallery";
  INSERT INTO "pages_locales" ("title", "hero_eyebrow", "hero_heading", "hero_description", "hero_link_label", "seo_title", "seo_description", "_locale", "_parent_id") SELECT "title", "hero_eyebrow", "hero_heading", "hero_description", "hero_link_label", "seo_title", "seo_description", 'fr', "id" FROM "pages";
  INSERT INTO "_pages_v_blocks_parcours_steps_locales" ("title", "description", "information", "_locale", "_parent_id") SELECT "title", "description", "information", 'fr', "id" FROM "_pages_v_blocks_parcours_steps";
  INSERT INTO "_pages_v_blocks_parcours_locales" ("eyebrow", "heading", "introduction", "_locale", "_parent_id") SELECT "eyebrow", "heading", "introduction", 'fr', "id" FROM "_pages_v_blocks_parcours";
  INSERT INTO "_pages_v_blocks_team_members_locales" ("role", "description", "_locale", "_parent_id") SELECT "role", "description", 'fr', "id" FROM "_pages_v_blocks_team_members";
  INSERT INTO "_pages_v_blocks_team_locales" ("heading", "note", "_locale", "_parent_id") SELECT "heading", "note", 'fr', "id" FROM "_pages_v_blocks_team";
  INSERT INTO "_pages_v_blocks_rich_text_locales" ("heading", "content", "_locale", "_parent_id") SELECT "heading", "content", 'fr', "id" FROM "_pages_v_blocks_rich_text";
  INSERT INTO "_pages_v_blocks_image_text_locales" ("eyebrow", "heading", "content", "_locale", "_parent_id") SELECT "eyebrow", "heading", "content", 'fr', "id" FROM "_pages_v_blocks_image_text";
  INSERT INTO "_pages_v_blocks_video_locales" ("heading", "caption", "_locale", "_parent_id") SELECT "heading", "caption", 'fr', "id" FROM "_pages_v_blocks_video";
  INSERT INTO "_pages_v_blocks_image_locales" ("caption", "_locale", "_parent_id") SELECT "caption", 'fr', "id" FROM "_pages_v_blocks_image";
  INSERT INTO "_pages_v_blocks_carousel_items_locales" ("caption", "_locale", "_parent_id") SELECT "caption", 'fr', "id" FROM "_pages_v_blocks_carousel_items";
  INSERT INTO "_pages_v_blocks_carousel_locales" ("heading", "_locale", "_parent_id") SELECT "heading", 'fr', "id" FROM "_pages_v_blocks_carousel";
  INSERT INTO "_pages_v_blocks_gallery_items_locales" ("caption", "_locale", "_parent_id") SELECT "caption", 'fr', "id" FROM "_pages_v_blocks_gallery_items";
  INSERT INTO "_pages_v_blocks_gallery_locales" ("heading", "_locale", "_parent_id") SELECT "heading", 'fr', "id" FROM "_pages_v_blocks_gallery";
  INSERT INTO "_pages_v_locales" ("version_title", "version_hero_eyebrow", "version_hero_heading", "version_hero_description", "version_hero_link_label", "version_seo_title", "version_seo_description", "_locale", "_parent_id") SELECT "version_title", "version_hero_eyebrow", "version_hero_heading", "version_hero_description", "version_hero_link_label", "version_seo_title", "version_seo_description", 'fr', "id" FROM "_pages_v";
  INSERT INTO "site_settings_navigation_locales" ("label", "_locale", "_parent_id") SELECT "label", 'fr', "id" FROM "site_settings_navigation";
  INSERT INTO "site_settings_footer_menus_links_locales" ("label", "_locale", "_parent_id") SELECT "label", 'fr', "id" FROM "site_settings_footer_menus_links";
  INSERT INTO "site_settings_footer_menus_locales" ("title", "_locale", "_parent_id") SELECT "title", 'fr', "id" FROM "site_settings_footer_menus";
  INSERT INTO "site_settings_footer_social_links_locales" ("label", "_locale", "_parent_id") SELECT "label", 'fr', "id" FROM "site_settings_footer_social_links";
  INSERT INTO "site_settings_footer_legal_links_locales" ("label", "_locale", "_parent_id") SELECT "label", 'fr', "id" FROM "site_settings_footer_legal_links";
  INSERT INTO "site_settings_locales" ("tagline", "footer_text", "footer_contact_title", "footer_address", "footer_copyright", "_locale", "_parent_id") SELECT "tagline", "footer_text", "footer_contact_title", "footer_address", "footer_copyright", 'fr', "id" FROM "site_settings";
  ALTER TABLE "media" DROP COLUMN "alt";
  ALTER TABLE "pages_blocks_parcours_steps" DROP COLUMN "title";
  ALTER TABLE "pages_blocks_parcours_steps" DROP COLUMN "description";
  ALTER TABLE "pages_blocks_parcours_steps" DROP COLUMN "information";
  ALTER TABLE "pages_blocks_parcours" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_parcours" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_parcours" DROP COLUMN "introduction";
  ALTER TABLE "pages_blocks_team_members" DROP COLUMN "role";
  ALTER TABLE "pages_blocks_team_members" DROP COLUMN "description";
  ALTER TABLE "pages_blocks_team" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_team" DROP COLUMN "note";
  ALTER TABLE "pages_blocks_rich_text" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_rich_text" DROP COLUMN "content";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "content";
  ALTER TABLE "pages_blocks_video" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_video" DROP COLUMN "caption";
  ALTER TABLE "pages_blocks_image" DROP COLUMN "caption";
  ALTER TABLE "pages_blocks_carousel_items" DROP COLUMN "caption";
  ALTER TABLE "pages_blocks_carousel" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_gallery_items" DROP COLUMN "caption";
  ALTER TABLE "pages_blocks_gallery" DROP COLUMN "heading";
  ALTER TABLE "pages" DROP COLUMN "title";
  ALTER TABLE "pages" DROP COLUMN "hero_eyebrow";
  ALTER TABLE "pages" DROP COLUMN "hero_heading";
  ALTER TABLE "pages" DROP COLUMN "hero_description";
  ALTER TABLE "pages" DROP COLUMN "hero_link_label";
  ALTER TABLE "pages" DROP COLUMN "seo_title";
  ALTER TABLE "pages" DROP COLUMN "seo_description";
  ALTER TABLE "_pages_v_blocks_parcours_steps" DROP COLUMN "title";
  ALTER TABLE "_pages_v_blocks_parcours_steps" DROP COLUMN "description";
  ALTER TABLE "_pages_v_blocks_parcours_steps" DROP COLUMN "information";
  ALTER TABLE "_pages_v_blocks_parcours" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_parcours" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_parcours" DROP COLUMN "introduction";
  ALTER TABLE "_pages_v_blocks_team_members" DROP COLUMN "role";
  ALTER TABLE "_pages_v_blocks_team_members" DROP COLUMN "description";
  ALTER TABLE "_pages_v_blocks_team" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_team" DROP COLUMN "note";
  ALTER TABLE "_pages_v_blocks_rich_text" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_rich_text" DROP COLUMN "content";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "content";
  ALTER TABLE "_pages_v_blocks_video" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_video" DROP COLUMN "caption";
  ALTER TABLE "_pages_v_blocks_image" DROP COLUMN "caption";
  ALTER TABLE "_pages_v_blocks_carousel_items" DROP COLUMN "caption";
  ALTER TABLE "_pages_v_blocks_carousel" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_gallery_items" DROP COLUMN "caption";
  ALTER TABLE "_pages_v_blocks_gallery" DROP COLUMN "heading";
  ALTER TABLE "_pages_v" DROP COLUMN "version_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_eyebrow";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_heading";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_description";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_link_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_seo_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "site_settings_navigation" DROP COLUMN "label";
  ALTER TABLE "site_settings_footer_menus_links" DROP COLUMN "label";
  ALTER TABLE "site_settings_footer_menus" DROP COLUMN "title";
  ALTER TABLE "site_settings_footer_social_links" DROP COLUMN "label";
  ALTER TABLE "site_settings_footer_legal_links" DROP COLUMN "label";
  ALTER TABLE "site_settings" DROP COLUMN "tagline";
  ALTER TABLE "site_settings" DROP COLUMN "footer_text";
  ALTER TABLE "site_settings" DROP COLUMN "footer_contact_title";
  ALTER TABLE "site_settings" DROP COLUMN "footer_address";
  ALTER TABLE "site_settings" DROP COLUMN "footer_copyright";`)
  for (const [table, columns] of Object.entries(localizedTables)) {
    const result = await db.execute(sql`SELECT * FROM ${sql.identifier(table)} WHERE _locale = 'fr'`)
    for (const row of result.rows) {
      const values = columns.map(([name, type]) => type === 'jsonb' && row[name] != null
        ? sql`${JSON.stringify(translate(row[name]))}::jsonb`
        : sql`${translate(row[name])}`)
      await db.execute(sql`INSERT INTO ${sql.identifier(table)} (${sql.join(columns.map(([name]) => sql.identifier(name)), sql`, `)}, _locale, _parent_id)
        VALUES (${sql.join(values, sql`, `)}, 'en', ${row._parent_id})`)
    }
  }

}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "media" ADD COLUMN "alt" varchar;
  ALTER TABLE "pages_blocks_parcours_steps" ADD COLUMN "title" varchar;
  ALTER TABLE "pages_blocks_parcours_steps" ADD COLUMN "description" jsonb;
  ALTER TABLE "pages_blocks_parcours_steps" ADD COLUMN "information" varchar;
  ALTER TABLE "pages_blocks_parcours" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_parcours" ADD COLUMN "heading" varchar;
  ALTER TABLE "pages_blocks_parcours" ADD COLUMN "introduction" varchar;
  ALTER TABLE "pages_blocks_team_members" ADD COLUMN "role" varchar;
  ALTER TABLE "pages_blocks_team_members" ADD COLUMN "description" jsonb;
  ALTER TABLE "pages_blocks_team" ADD COLUMN "heading" varchar;
  ALTER TABLE "pages_blocks_team" ADD COLUMN "note" varchar;
  ALTER TABLE "pages_blocks_rich_text" ADD COLUMN "heading" varchar;
  ALTER TABLE "pages_blocks_rich_text" ADD COLUMN "content" jsonb;
  ALTER TABLE "pages_blocks_image_text" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_image_text" ADD COLUMN "heading" varchar;
  ALTER TABLE "pages_blocks_image_text" ADD COLUMN "content" jsonb;
  ALTER TABLE "pages_blocks_video" ADD COLUMN "heading" varchar;
  ALTER TABLE "pages_blocks_video" ADD COLUMN "caption" varchar;
  ALTER TABLE "pages_blocks_image" ADD COLUMN "caption" varchar;
  ALTER TABLE "pages_blocks_carousel_items" ADD COLUMN "caption" varchar;
  ALTER TABLE "pages_blocks_carousel" ADD COLUMN "heading" varchar;
  ALTER TABLE "pages_blocks_gallery_items" ADD COLUMN "caption" varchar;
  ALTER TABLE "pages_blocks_gallery" ADD COLUMN "heading" varchar;
  ALTER TABLE "pages" ADD COLUMN "title" varchar;
  ALTER TABLE "pages" ADD COLUMN "hero_eyebrow" varchar;
  ALTER TABLE "pages" ADD COLUMN "hero_heading" varchar;
  ALTER TABLE "pages" ADD COLUMN "hero_description" varchar;
  ALTER TABLE "pages" ADD COLUMN "hero_link_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "seo_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "_pages_v_blocks_parcours_steps" ADD COLUMN "title" varchar;
  ALTER TABLE "_pages_v_blocks_parcours_steps" ADD COLUMN "description" jsonb;
  ALTER TABLE "_pages_v_blocks_parcours_steps" ADD COLUMN "information" varchar;
  ALTER TABLE "_pages_v_blocks_parcours" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_parcours" ADD COLUMN "heading" varchar;
  ALTER TABLE "_pages_v_blocks_parcours" ADD COLUMN "introduction" varchar;
  ALTER TABLE "_pages_v_blocks_team_members" ADD COLUMN "role" varchar;
  ALTER TABLE "_pages_v_blocks_team_members" ADD COLUMN "description" jsonb;
  ALTER TABLE "_pages_v_blocks_team" ADD COLUMN "heading" varchar;
  ALTER TABLE "_pages_v_blocks_team" ADD COLUMN "note" varchar;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD COLUMN "heading" varchar;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD COLUMN "content" jsonb;
  ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN "heading" varchar;
  ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN "content" jsonb;
  ALTER TABLE "_pages_v_blocks_video" ADD COLUMN "heading" varchar;
  ALTER TABLE "_pages_v_blocks_video" ADD COLUMN "caption" varchar;
  ALTER TABLE "_pages_v_blocks_image" ADD COLUMN "caption" varchar;
  ALTER TABLE "_pages_v_blocks_carousel_items" ADD COLUMN "caption" varchar;
  ALTER TABLE "_pages_v_blocks_carousel" ADD COLUMN "heading" varchar;
  ALTER TABLE "_pages_v_blocks_gallery_items" ADD COLUMN "caption" varchar;
  ALTER TABLE "_pages_v_blocks_gallery" ADD COLUMN "heading" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_eyebrow" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_heading" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_description" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_link_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_seo_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "site_settings_navigation" ADD COLUMN "label" varchar;
  ALTER TABLE "site_settings_footer_menus_links" ADD COLUMN "label" varchar;
  ALTER TABLE "site_settings_footer_menus" ADD COLUMN "title" varchar;
  ALTER TABLE "site_settings_footer_social_links" ADD COLUMN "label" varchar;
  ALTER TABLE "site_settings_footer_legal_links" ADD COLUMN "label" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "tagline" varchar DEFAULT 'Un voyage, mille horizons.';
  ALTER TABLE "site_settings" ADD COLUMN "footer_text" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "footer_contact_title" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "footer_address" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "footer_copyright" varchar;
  UPDATE "media" AS p SET "alt" = l."alt" FROM "media_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "pages_blocks_parcours_steps" AS p SET "title" = l."title", "description" = l."description", "information" = l."information" FROM "pages_blocks_parcours_steps_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "pages_blocks_parcours" AS p SET "eyebrow" = l."eyebrow", "heading" = l."heading", "introduction" = l."introduction" FROM "pages_blocks_parcours_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "pages_blocks_team_members" AS p SET "role" = l."role", "description" = l."description" FROM "pages_blocks_team_members_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "pages_blocks_team" AS p SET "heading" = l."heading", "note" = l."note" FROM "pages_blocks_team_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "pages_blocks_rich_text" AS p SET "heading" = l."heading", "content" = l."content" FROM "pages_blocks_rich_text_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "pages_blocks_image_text" AS p SET "eyebrow" = l."eyebrow", "heading" = l."heading", "content" = l."content" FROM "pages_blocks_image_text_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "pages_blocks_video" AS p SET "heading" = l."heading", "caption" = l."caption" FROM "pages_blocks_video_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "pages_blocks_image" AS p SET "caption" = l."caption" FROM "pages_blocks_image_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "pages_blocks_carousel_items" AS p SET "caption" = l."caption" FROM "pages_blocks_carousel_items_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "pages_blocks_carousel" AS p SET "heading" = l."heading" FROM "pages_blocks_carousel_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "pages_blocks_gallery_items" AS p SET "caption" = l."caption" FROM "pages_blocks_gallery_items_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "pages_blocks_gallery" AS p SET "heading" = l."heading" FROM "pages_blocks_gallery_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "pages" AS p SET "title" = l."title", "hero_eyebrow" = l."hero_eyebrow", "hero_heading" = l."hero_heading", "hero_description" = l."hero_description", "hero_link_label" = l."hero_link_label", "seo_title" = l."seo_title", "seo_description" = l."seo_description" FROM "pages_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "_pages_v_blocks_parcours_steps" AS p SET "title" = l."title", "description" = l."description", "information" = l."information" FROM "_pages_v_blocks_parcours_steps_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "_pages_v_blocks_parcours" AS p SET "eyebrow" = l."eyebrow", "heading" = l."heading", "introduction" = l."introduction" FROM "_pages_v_blocks_parcours_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "_pages_v_blocks_team_members" AS p SET "role" = l."role", "description" = l."description" FROM "_pages_v_blocks_team_members_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "_pages_v_blocks_team" AS p SET "heading" = l."heading", "note" = l."note" FROM "_pages_v_blocks_team_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "_pages_v_blocks_rich_text" AS p SET "heading" = l."heading", "content" = l."content" FROM "_pages_v_blocks_rich_text_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "_pages_v_blocks_image_text" AS p SET "eyebrow" = l."eyebrow", "heading" = l."heading", "content" = l."content" FROM "_pages_v_blocks_image_text_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "_pages_v_blocks_video" AS p SET "heading" = l."heading", "caption" = l."caption" FROM "_pages_v_blocks_video_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "_pages_v_blocks_image" AS p SET "caption" = l."caption" FROM "_pages_v_blocks_image_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "_pages_v_blocks_carousel_items" AS p SET "caption" = l."caption" FROM "_pages_v_blocks_carousel_items_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "_pages_v_blocks_carousel" AS p SET "heading" = l."heading" FROM "_pages_v_blocks_carousel_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "_pages_v_blocks_gallery_items" AS p SET "caption" = l."caption" FROM "_pages_v_blocks_gallery_items_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "_pages_v_blocks_gallery" AS p SET "heading" = l."heading" FROM "_pages_v_blocks_gallery_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "_pages_v" AS p SET "version_title" = l."version_title", "version_hero_eyebrow" = l."version_hero_eyebrow", "version_hero_heading" = l."version_hero_heading", "version_hero_description" = l."version_hero_description", "version_hero_link_label" = l."version_hero_link_label", "version_seo_title" = l."version_seo_title", "version_seo_description" = l."version_seo_description" FROM "_pages_v_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "site_settings_navigation" AS p SET "label" = l."label" FROM "site_settings_navigation_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "site_settings_footer_menus_links" AS p SET "label" = l."label" FROM "site_settings_footer_menus_links_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "site_settings_footer_menus" AS p SET "title" = l."title" FROM "site_settings_footer_menus_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "site_settings_footer_social_links" AS p SET "label" = l."label" FROM "site_settings_footer_social_links_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "site_settings_footer_legal_links" AS p SET "label" = l."label" FROM "site_settings_footer_legal_links_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  UPDATE "site_settings" AS p SET "tagline" = l."tagline", "footer_text" = l."footer_text", "footer_contact_title" = l."footer_contact_title", "footer_address" = l."footer_address", "footer_copyright" = l."footer_copyright" FROM "site_settings_locales" AS l WHERE l._parent_id = p.id AND l._locale = 'fr';
  ALTER TABLE "media" ALTER COLUMN "alt" SET NOT NULL;
  ALTER TABLE "site_settings_navigation" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "site_settings_footer_menus_links" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "site_settings_footer_menus" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "site_settings_footer_social_links" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "site_settings_footer_legal_links" ALTER COLUMN "label" SET NOT NULL;

   ALTER TABLE "media_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_parcours_steps_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_parcours_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_team_members_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_team_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_rich_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_image_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_video_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_image_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_carousel_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_carousel_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_gallery_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_gallery_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_parcours_steps_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_parcours_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_team_members_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_team_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_rich_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_image_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_video_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_image_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_carousel_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_carousel_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_gallery_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_gallery_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_navigation_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_footer_menus_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_footer_menus_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_footer_social_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_footer_legal_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "pages_blocks_parcours_steps_locales" CASCADE;
  DROP TABLE "pages_blocks_parcours_locales" CASCADE;
  DROP TABLE "pages_blocks_team_members_locales" CASCADE;
  DROP TABLE "pages_blocks_team_locales" CASCADE;
  DROP TABLE "pages_blocks_rich_text_locales" CASCADE;
  DROP TABLE "pages_blocks_image_text_locales" CASCADE;
  DROP TABLE "pages_blocks_video_locales" CASCADE;
  DROP TABLE "pages_blocks_image_locales" CASCADE;
  DROP TABLE "pages_blocks_carousel_items_locales" CASCADE;
  DROP TABLE "pages_blocks_carousel_locales" CASCADE;
  DROP TABLE "pages_blocks_gallery_items_locales" CASCADE;
  DROP TABLE "pages_blocks_gallery_locales" CASCADE;
  DROP TABLE "pages_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_parcours_steps_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_parcours_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_team_members_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_team_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_image_text_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_video_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_image_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_carousel_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_carousel_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_locales" CASCADE;
  DROP TABLE "_pages_v_locales" CASCADE;
  DROP TABLE "site_settings_navigation_locales" CASCADE;
  DROP TABLE "site_settings_footer_menus_links_locales" CASCADE;
  DROP TABLE "site_settings_footer_menus_locales" CASCADE;
  DROP TABLE "site_settings_footer_social_links_locales" CASCADE;
  DROP TABLE "site_settings_footer_legal_links_locales" CASCADE;
  DROP TABLE "site_settings_locales" CASCADE;
  DROP INDEX "_pages_v_snapshot_idx";
  DROP INDEX "_pages_v_published_locale_idx";





































































  ALTER TABLE "_pages_v" DROP COLUMN "snapshot";
  ALTER TABLE "_pages_v" DROP COLUMN "published_locale";
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum__pages_v_published_locale";`)
}

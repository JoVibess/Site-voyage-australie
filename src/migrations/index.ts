import * as migration_20261117_125735_initial from './20261117_125735_initial';
import * as migration_20261117_131616_image_text_vertical_positions from './20261117_131616_image_text_vertical_positions';
import * as migration_20261117_132223_editable_footer from './20261117_132223_editable_footer';
import * as migration_20261117_141004_hero_text_position from './20261117_141004_hero_text_position';
import * as migration_20261117_142244_parcours_block from './20261117_142244_parcours_block';
import * as migration_20261129_175839_team_portraits from './20261129_175839_team_portraits';
import * as migration_20261130_221830_bilingual_content from './20261130_221830_bilingual_content';

export const migrations = [
  {
    up: migration_20261117_125735_initial.up,
    down: migration_20261117_125735_initial.down,
    name: '20261117_125735_initial',
  },
  {
    up: migration_20261117_131616_image_text_vertical_positions.up,
    down: migration_20261117_131616_image_text_vertical_positions.down,
    name: '20261117_131616_image_text_vertical_positions',
  },
  {
    up: migration_20261117_132223_editable_footer.up,
    down: migration_20261117_132223_editable_footer.down,
    name: '20261117_132223_editable_footer',
  },
  {
    up: migration_20261117_141004_hero_text_position.up,
    down: migration_20261117_141004_hero_text_position.down,
    name: '20261117_141004_hero_text_position',
  },
  {
    up: migration_20261117_142244_parcours_block.up,
    down: migration_20261117_142244_parcours_block.down,
    name: '20261117_142244_parcours_block',
  },
  {
    up: migration_20261129_175839_team_portraits.up,
    down: migration_20261129_175839_team_portraits.down,
    name: '20261129_175839_team_portraits',
  },
  {
    up: migration_20261130_221830_bilingual_content.up,
    down: migration_20261130_221830_bilingual_content.down,
    name: '20261130_221830_bilingual_content'
  },
];

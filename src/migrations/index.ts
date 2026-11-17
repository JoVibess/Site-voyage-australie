import * as migration_20261117_125735_initial from './20261117_125735_initial';
import * as migration_20261117_131616_image_text_vertical_positions from './20261117_131616_image_text_vertical_positions';
import * as migration_20261117_132223_editable_footer from './20261117_132223_editable_footer';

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
    name: '20261117_132223_editable_footer'
  },
];

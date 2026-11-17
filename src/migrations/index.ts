import * as migration_20261117_125735_initial from './20261117_125735_initial';

export const migrations = [
  {
    up: migration_20261117_125735_initial.up,
    down: migration_20261117_125735_initial.down,
    name: '20261117_125735_initial'
  },
];

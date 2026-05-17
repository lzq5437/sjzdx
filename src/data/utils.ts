import { readFileSync } from 'fs';
import YAML from 'yaml';

export function loadYAML(path) {
  return YAML.parse(readFileSync(path, 'utf-8'));
}

export function loadWeapons() {
  const data = loadYAML('src/data/weapons.yaml');
  return Object.values(data).flat();
}

export function loadAmmo() {
  return loadYAML('src/data/ammo.yaml');
}

export function loadOperators() {
  return loadYAML('src/data/operators.yaml');
}

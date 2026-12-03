import { TreeLocations } from './models';

export function treeLocator(map: string): TreeLocations[] {
  const rows = map.split('\n');

  const treeLocations: TreeLocations[] = [];
  for (let y = 0; y < rows.length; y++) {
    const currentRow = rows[y];
    const rowLength = currentRow.length;

    for (let x = 0; x < rowLength; x++) {
      const currentCharacter = currentRow[x];

      if (currentCharacter === '#') {
        treeLocations.push({ x, y });
      }
    }
  }

  return treeLocations;
}

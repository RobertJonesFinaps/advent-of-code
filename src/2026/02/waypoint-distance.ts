import { mod } from 'utils';

export function waypointDistance(instructions: string): number {
  // pattern is roygbv repeating
  const positions: Record<string, number> = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 };
  let currentPosition = 0;
  let distanceTravelled = 0;

  Array.from(instructions).forEach((instruction: string) => {
    const target = positions[instruction];

    const straightLineDistance = target - currentPosition;
    const currentTravel = straightLineDistance ? mod(straightLineDistance, 6) : 6;

    distanceTravelled += currentTravel;
    currentPosition = target;
  });

  return distanceTravelled;
}

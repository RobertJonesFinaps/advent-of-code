// waypoints in order are roygbv

import { readDataFromDom } from 'utils';
import { waypointDistance } from './waypoint-distance';

const data: string = readDataFromDom();

const result: number = waypointDistance(data.trim());

console.log(`distance travelled = ${result}`);

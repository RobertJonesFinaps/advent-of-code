// waypoints in order are roygbv

import { readDataFromDom } from 'utils';
import { waypointDistance } from './waypoint-distance';
import { rearrangeWaypoints } from './rearrange-waypoints';

const data: string = readDataFromDom();

const newInstructions = rearrangeWaypoints(data.trim());
const result: number = waypointDistance(newInstructions);

console.log(`distance travelled = ${result}`);

import { readDataFromDom } from 'utils';
import { firstChallenge } from './first-challenge';

const data: string = readDataFromDom();

const result = firstChallenge(data);

console.log(result);

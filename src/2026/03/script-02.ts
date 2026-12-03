import { readDataFromDom } from 'utils';
import { secondChallenge } from './second-challenge';

const data: string = readDataFromDom();

const result = secondChallenge(data);

console.log(result);

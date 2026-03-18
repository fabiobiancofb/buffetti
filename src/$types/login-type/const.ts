import type { AssertExhaustive } from '../util';
import type LoginType from './type';

const LOGIN_TYPES = ['cookie', 'token'] satisfies readonly LoginType[];
const _check4: AssertExhaustive<LoginType, typeof LOGIN_TYPES> = true;

export default LOGIN_TYPES;

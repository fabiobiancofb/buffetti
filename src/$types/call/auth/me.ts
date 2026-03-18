import { defineApi } from '..';
import MeSchema from '../../me/schema';

const Me = defineApi({
  method: 'GET',
  path: '/v1/auth/me',
  response: MeSchema,
});

export default Me;

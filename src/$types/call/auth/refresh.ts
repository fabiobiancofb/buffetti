import { defineApi } from '..';
import MeSchema from '../../me/schema';

const Refresh = defineApi({
  method: 'POST',
  path: '/v1/refresh',
  response: MeSchema,
});

export default Refresh;

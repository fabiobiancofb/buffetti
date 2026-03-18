import { defineApi } from '..';

const Logout = defineApi({
  method: 'POST',
  path: '/v1/auth/logout',
});

export default Logout;

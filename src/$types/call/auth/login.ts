import { defineApi } from '..';
import LoginRequest from '../../login-request/schema';
import MeSchema from '../../me/schema';

const Login = defineApi({
  method: 'POST',
  path: '/v1/auth/login?type=cookie',
  body: LoginRequest,
  response: MeSchema,
});

export default Login;

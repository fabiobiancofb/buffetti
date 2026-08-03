import type Me from '../me/type';

interface Auth {
  accessToken: string;
  refreshToken: string;
  user: Me;
}

export default Auth;

import type Permission from '../permission/type';

interface Me {
  id: number;
  firstName: string;
  lastName: string;
  nickname: string;
  phoneNumber: string | null;
  permissions: Permission[];
}

export default Me;

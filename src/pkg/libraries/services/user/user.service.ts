import { useUserStore } from '@/app/shared/store/user.store';

export interface User {
  name: string;
  email: string;
}

export interface UserService {
  getUser(): User | null;
  setUser(user: User): void;
  updateUser(user: Partial<User>): void;
  isLoggedIn(): boolean;
}

class UserServiceImpl implements UserService {
  getUser(): User | null {
    const { user } = useUserStore.getState();
    return user;
  }

  setUser(user: User): void {
    const { setUser } = useUserStore.getState();
    setUser(user);
  }

  updateUser(user: Partial<User>): void {
    const { updateUser } = useUserStore.getState();
    updateUser(user);
  }

  isLoggedIn(): boolean {
    const { isLoggedIn } = useUserStore.getState();
    return isLoggedIn();
  }
}

export const userService = new UserServiceImpl();

import { User } from '../entities/user.entity';

export class UserSerializer {
  /**
   * Serialize user entity by removing sensitive data
   */
  static serialize(user: User) {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  /**
   * Serialize multiple users
   */
  static serializeMany(users: User[]) {
    return users.map(user => this.serialize(user));
  }
}

/**
 * Defines the options for creating a new user.
 */
export type CreateUserOptions = {
  /**
   * The email address for the new user.
   */
  email: string;

  /**
   * The password for the new user.
   */
  password: string;

  /**
   * The name of the new user.
   */
  name: string;
};
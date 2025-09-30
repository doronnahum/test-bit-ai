export type PlainUser = {
  /**
   * a unique id for the user.
   */
  userId: string;

  /**
   * the email of the user.
   */
  email: string;

  /**
   * the username of the user.
   */
  username: string;

  /**
   * url for the user's image.
   */
  imageUrl?: string;

  /**
   * roles of the user.
   */
  roles?: string[];
};

export class User {
  constructor(
    /**
     * a unique id for the user.
     */
    readonly userId: string,

    /**
     * the email of the user.
     */
    readonly email: string,

    /**
     * the username of the user.
     */
    readonly username: string,

    /**
     * url for the user's image.
     */
    readonly imageUrl?: string,

    /**
     * roles of the user.
     */
    readonly roles: string[] = []
  ) {}

  /**
   * a virtual id for the user.
   */
  get id() {
    return this.userId;
  }

  /**
   * serialize a User into a serializable object.
   */
  toObject(): PlainUser {
    return {
      userId: this.userId,
      email: this.email,
      username: this.username,
      imageUrl: this.imageUrl,
      roles: this.roles,
    };
  }

  /**
   * create a User object from a plain object.
   */
  static from(plainUser: PlainUser): User {
    return new User(
      plainUser.userId,
      plainUser.email,
      plainUser.username,
      plainUser.imageUrl,
      plainUser.roles
    );
  }
}
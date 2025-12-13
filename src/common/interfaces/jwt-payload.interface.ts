export interface JwtPayload {
  sub: number; // user id
  iat?: number; // issued at
  exp?: number; // expiration time
}

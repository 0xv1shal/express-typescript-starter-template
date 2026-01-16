import jwt from 'jsonwebtoken';
import config from './config.js';

/**
 *
 * @param expiresIn sets expiry time as this can be used to create both access or refresh token
 * @returns a string [jwt token] signed by server
 */
export const createJwtToken = (expiresIn: '20m' | '1d', body: object): string => {
  // TODO : pass user details
  return jwt.sign(body, config.JWT_SECRET_KEY, { expiresIn });
};

/**
 *
 * @param token is the jwt token passed by middleware func
 * @returns jwtpayload for my case
 */
export const verifyJwtToken = (token: string): jwt.JwtPayload => {
  const result = jwt.verify(token, config.JWT_SECRET_KEY);
  if (typeof result === 'string') {
    throw new Error('String found in jwt payload');
  }
  return result;
};

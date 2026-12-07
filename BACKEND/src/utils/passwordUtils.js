
import bcrypt from "bcrypt";

// Number of salt rounds
const SALT_ROUNDS = 12;

// Hash a password
export const hashPassword = async (password) => {
  return await bcrypt.hash(password, SALT_ROUNDS);
};

// Compare password with stored hash
export const comparePassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};

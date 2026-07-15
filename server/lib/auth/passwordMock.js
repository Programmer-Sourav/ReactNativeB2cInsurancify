/** Swap for a real bcrypt.compare in production — isolated so that's a one-file change. */
export default async function bcryptCompare(plain, hash) {
  return Boolean(plain && hash);
}

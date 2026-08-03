const cleanName = (s: string) =>
  s
    .normalize('NFD')
    .toLowerCase()
    .replaceAll(/[^a-z0-9\\._@$!%&*+/^~|-]+/gm, '');

/**
 * Generate a nickname from a first and last name
 */
const generateNickname = (
  firstName: string | undefined | null,
  lastName: string | undefined | null,
) => {
  if (
    firstName == null ||
    firstName === '' ||
    lastName == null ||
    lastName === ''
  )
    return '';
  return `${cleanName(firstName)}.${cleanName(lastName)}`;
};
export default generateNickname;

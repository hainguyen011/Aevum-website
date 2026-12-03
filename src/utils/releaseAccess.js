/**
 * Release access rules (single source of truth for the website).
 *
 * Dev Test builds (`-dev.X`) are ONLY for accounts whose database role is
 * `dev` / `developer` (admins inherit the permission). Regular users and
 * beta testers must never be offered a dev build for download/installation.
 */

const OWNER_ADMIN_EMAILS = new Set(['hainguyen011@gmail.com', 'hainguyen0112358@gmail.com']);

export const isDevBuildRelease = (release) => {
  if (!release) return false;
  const tag = String(release.tag_name || release.name || '').toLowerCase();
  const name = String(release.name || '').toLowerCase();
  return Boolean(
    tag.includes('-dev') ||
    tag.includes('.dev') ||
    tag.includes('dev.') ||
    name.includes('dev test') ||
    name.includes('bản test nội bộ') ||
    (release.prerelease && tag.includes('dev'))
  );
};

export const isV1BetaRelease = (release) => {
  if (!release) return false;
  const tag = String(release.tag_name || release.name || '').toLowerCase();
  const name = String(release.name || '').toLowerCase();
  return Boolean(
    (tag.includes('beta') || name.includes('beta')) &&
    (tag.startsWith('v1.') || tag.startsWith('1.') || tag.includes('1.0.0') || !tag.includes('v2'))
  );
};

/** Admin = authoritative role/flag from DB or owner account. */
export const isAdminAccount = (userProfile, user) => {
  const role = String(userProfile?.role || '').toLowerCase();
  const email = String(userProfile?.email || user?.email || '').toLowerCase();
  return Boolean(
    role === 'admin' ||
    userProfile?.is_admin === true ||
    (email && OWNER_ADMIN_EMAILS.has(email))
  );
};

/** Only `dev` / `developer` role (or `admin`) may see/download/install Dev Test builds. */
export const canAccessDevBuilds = (userProfile, user) => {
  if (!userProfile && !user) return false;
  const role = String(userProfile?.role || '').toLowerCase();
  return role === 'dev' || role === 'developer' || isAdminAccount(userProfile, user);
};

export const filterPublicReleases = (releases) =>
  Array.isArray(releases)
    ? releases.filter((r) => !isDevBuildRelease(r) && !isV1BetaRelease(r))
    : [];

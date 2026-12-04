/**
 * Shared server-side helpers for Vercel API routes (`/api/releases`, `/api/download`).
 */
import { isDevBuildRelease } from '../src/utils/releaseAccess.js';

export function getCloudApiBase() {
  return (
    process.env.AEVUM_CLOUD_URL ||
    process.env.VITE_AEVUM_CLOUD_URL ||
    'https://api.aevum.ai.vn'
  ).replace(/\/+$/, '');
}

export function getServerGitHubToken() {
  const raw = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
  const token = String(raw).trim();
  if (!token || token === 'your_read_only_token_here' || token.startsWith('github_pat_your')) {
    return '';
  }
  return token;
}

/**
 * Verify caller's dev-channel eligibility against Aevum Cloud (authoritative DB role check).
 * Returns true ONLY for `dev`, `developer`, or `admin` accounts.
 */
export async function verifyDevChannelAccess(authHeader) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;

  const cloudBase = getCloudApiBase();
  try {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 3000) : null;
    const res = await fetch(`${cloudBase}/api/v1/releases/dev-access`, {
      headers: {
        Authorization: authHeader,
        Accept: 'application/json'
      },
      signal: ctrl?.signal
    });
    if (timer) clearTimeout(timer);
    if (res.ok) {
      const json = await res.json();
      if (json?.data?.allowed === true) return true;
      if (json?.data && json.data.allowed === false) return false;
    }
  } catch {
    // Fallback to direct Supabase verification below if Cloud is unreachable
  }

  const supabaseUrl = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').replace(/\/+$/, '');
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';
  if (!supabaseUrl || !supabaseAnonKey) return false;

  try {
    const userRes = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: {
        Authorization: authHeader,
        apikey: supabaseAnonKey
      }
    });
    if (!userRes.ok) return false;
    const userData = await userRes.json();
    const userId = userData?.id;
    if (!userId) return false;

    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || supabaseAnonKey;
    const profRes = await fetch(
      `${supabaseUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(userId)}&select=role,is_admin`,
      {
        headers: {
          Authorization: `Bearer ${serviceKey}`,
          apikey: serviceKey
        }
      }
    );
    if (!profRes.ok) return false;
    const profiles = await profRes.json();
    const profile = Array.isArray(profiles) ? profiles[0] : null;
    const role = String(profile?.role || '').toLowerCase();
    return role === 'dev' || role === 'developer' || role === 'admin' || profile?.is_admin === true;
  } catch {
    return false;
  }
}

export async function fetchGitHubReleasesWithToken(token) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'Aevum-Website-Release-Gateway'
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const allReleases = [];
  const maxPages = 10;
  for (let page = 1; page <= maxPages; page++) {
    const res = await fetch(
      `https://api.github.com/repos/hainguyen011/aevum-os-releases/releases?per_page=100&page=${page}`,
      { headers }
    );
    if (!res.ok) {
      if (page === 1) {
        throw new Error(`GitHub API returned status ${res.status}`);
      }
      break;
    }
    const pageData = await res.json();
    if (!Array.isArray(pageData) || pageData.length === 0) {
      break;
    }
    allReleases.push(...pageData);
    if (pageData.length < 100) {
      break;
    }
  }

  return allReleases.filter((r) => !r.draft);
}

export function rewriteReleaseAssets(list, useLocalDownloadProxy) {
  if (!Array.isArray(list)) return [];
  const cloudBase = getCloudApiBase();
  return list.map((rel) => ({
    ...rel,
    assets: (rel.assets || []).map((asset) => ({
      id: asset.id,
      name: asset.name,
      content_type: asset.content_type,
      size: asset.size,
      browser_download_url: asset.id
        ? (useLocalDownloadProxy
            ? `/api/download?assetId=${asset.id}`
            : `${cloudBase}/api/v1/releases/assets/${asset.id}/download`)
        : asset.browser_download_url
    }))
  }));
}

export { isDevBuildRelease };

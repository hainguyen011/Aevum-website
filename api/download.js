/**
 * api/download.js
 * Vercel Serverless Gateway for downloading assets from private `hainguyen011/aevum-os-releases`.
 * - Enforces `dev` / `developer` / `admin` role for `-dev` release assets.
 * - Resolves GitHub CDN pre-signed URL (`302` redirect or JSON `{ url }`) so 150MB binaries
 *   never stream through Vercel's 4.5MB serverless payload limit and GITHUB_TOKEN stays secret.
 */
import {
  fetchGitHubReleasesWithToken,
  getCloudApiBase,
  getServerGitHubToken,
  isDevBuildRelease,
  verifyDevChannelAccess
} from './_releaseProxy.js';

let cachedReleases = null;
let cachedAt = 0;
const CACHE_TTL_MS = 120_000;

async function getReleasesCached(token) {
  if (cachedReleases && Date.now() - cachedAt < CACHE_TTL_MS) {
    return cachedReleases;
  }
  const list = await fetchGitHubReleasesWithToken(token);
  cachedReleases = list;
  cachedAt = Date.now();
  return list;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Authorization');
  res.setHeader('Cache-Control', 'private, no-store');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const assetId = Number(req.query?.assetId);
  const mode = String(req.query?.mode || '').toLowerCase();
  if (!Number.isInteger(assetId) || assetId <= 0) {
    return res.status(400).json({ success: false, error: 'Invalid assetId' });
  }

  const authHeader = String(req.headers?.authorization || req.headers?.Authorization || '');
  const token = getServerGitHubToken();

  // If GITHUB_TOKEN is only configured on Aevum Cloud, delegate to Cloud Gateway
  if (!token) {
    const cloudBase = getCloudApiBase();
    if (mode === 'json') {
      try {
        const cloudRes = await fetch(`${cloudBase}/api/v1/releases/assets/${assetId}/url`, {
          headers: {
            Accept: 'application/json',
            ...(authHeader ? { Authorization: authHeader } : {})
          }
        });
        const payload = await cloudRes.json();
        return res.status(cloudRes.status).json(payload);
      } catch (err) {
        return res.status(502).json({ success: false, error: err?.message || 'Cloud gateway error' });
      }
    }
    return res.redirect(302, `${cloudBase}/api/v1/releases/assets/${assetId}/download`);
  }

  try {
    const releases = await getReleasesCached(token);
    let matchedRelease = null;
    let matchedAsset = null;

    for (const rel of releases) {
      const found = (rel.assets || []).find((a) => Number(a.id) === assetId);
      if (found) {
        matchedRelease = rel;
        matchedAsset = found;
        break;
      }
    }

    if (!matchedAsset) {
      return res.status(404).json({ success: false, error: 'Release asset not found' });
    }

    const isDev = isDevBuildRelease(matchedRelease);
    if (isDev) {
      const allowed = await verifyDevChannelAccess(authHeader);
      if (!allowed) {
        return res.status(authHeader ? 403 : 401).json({
          success: false,
          error: 'Chỉ tài khoản có role là Dev mới được phép tải bản Dev Test.'
        });
      }
    }

    const assetApiUrl =
      matchedAsset.url ||
      `https://api.github.com/repos/hainguyen011/aevum-os-releases/releases/assets/${assetId}`;

    const ghRes = await fetch(assetApiUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/octet-stream',
        'User-Agent': 'Aevum-Website-Release-Gateway'
      },
      redirect: 'manual'
    });

    const signedUrl = ghRes.headers.get('location') || (ghRes.ok && ghRes.url !== assetApiUrl ? ghRes.url : '');
    if (!signedUrl) {
      return res.status(502).json({
        success: false,
        error: `Could not obtain signed asset URL (GitHub status ${ghRes.status})`
      });
    }

    if (mode === 'json') {
      return res.status(200).json({
        success: true,
        data: {
          url: signedUrl,
          fileName: matchedAsset.name,
          tagName: matchedRelease?.tag_name
        }
      });
    }

    return res.redirect(302, signedUrl);
  } catch (err) {
    console.error('[api/download] Error resolving asset:', err);
    return res.status(502).json({ success: false, error: err?.message || 'Download gateway error' });
  }
}

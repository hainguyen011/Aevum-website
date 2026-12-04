/**
 * api/releases.js
 * Vercel Serverless Function to proxy GitHub releases API with Edge Caching.
 * Prevents client-side IP rate limiting (60 req/hr) by caching responses on Vercel's global CDN.
 */

const FALLBACK_RELEASES = [
  {
    tag_name: 'v2.0.0-dev.17',
    name: 'AevumOS v2.0.0-dev.17 (Dev Test)',
    published_at: '2026-11-26T07:27:30Z',
    created_at: '2026-11-26T07:27:30Z',
    prerelease: true,
    body: `# Aevum-OS v2.0.0-dev.17
Bản thử nghiệm Dev Test tích hợp Neural Brain v3.0 (Symplectic SE-AdLIF Q15, e-prop, CLS Cascade & Hybrid RRF Hopfield), Pipeline Training Suy luận Đa bước và hệ sinh thái kỹ năng di động .aevx.

### Tính năng mới (New Features)
- **Neural Brain v3.0 (Waves 1-5)**: Symplectic-Euler Q15 SE-AdLIF với chặn ổn định Jury-Schur trên Rust WASM, O(1) 2-trace e-prop + iSTDP giữ định luật Dale, chuỗi Benna-Fusi CFL và Hybrid RRF Hopfield bảo toàn KV-cache Zone 1A.
- **Pipeline Training Đa bước & Multi-Agent Pods**: Điều phối RAM/CPU tự động, thu hoạch cặp DPO sạch cho tác vụ tự sửa mã PoC.

### Tệp cài đặt / Installation
- Tải file cài đặt \`Aevum-OS-Setup-2.0.0-dev.17.exe\` hoặc bản macOS tương ứng bên dưới để kiểm thử nội bộ.`,
    assets: [
      {
        id: 702000017,
        name: 'Aevum-OS-Setup-2.0.0-dev.17.exe',
        browser_download_url: 'https://github.com/hainguyen011/aevum-os-releases/releases/download/v2.0.0-dev.17/Aevum-OS-Setup-2.0.0-dev.17.exe',
        content_type: 'application/x-msdownload',
        size: 128530256
      }
    ]
  },
  {
    tag_name: 'v2.0.0-dev.11',
    name: 'AevumOS v2.0.0-dev.11 (Dev Test)',
    published_at: '2026-11-13T12:20:00Z',
    created_at: '2026-11-13T12:20:00Z',
    prerelease: true,
    body: `# Aevum-OS v2.0.0-dev.11 (Dev Test)

Bản phát hành thử nghiệm nội bộ dành cho đội ngũ kỹ sư I2FLabs, nâng cấp cơ chế tự hành tiếp sức (Autonomous Chained Relay Loop) và tối ưu hóa hệ thống đóng gói.

### Tính năng mới (New Features)
- **Cơ Chế Tiếp Sức Tự Động (Autonomous Chained Relay Loop)**:
  - Tự động phát hiện chế độ Tự hành (Autonomous Mode) trong \`AntigravityHermesEngine\`.
  - Phân tách tác vụ lớn thành các chặng (Sprint) 10 phút liền mạch; tự động dọn dẹp tiến trình con và bộ đệm ngữ cảnh sau mỗi chặng để chống quá tải token, rồi tiếp sức sang chặng tiếp theo (hỗ trợ tới 6 chặng liên tục = 60 phút).
  - Tích hợp phanh an toàn \`HermesExecutionRegistry\`: Cho phép Master ngắt tác vụ tức thì (Mid-Flight Preemption) mà không để lại tiến trình rác.

### Cải tiến & Tối ưu (Improvements)
- **Tối Ưu Hóa Quy Trình Đóng Gói (Build Pipeline)**:
  - Cập nhật cấu hình \`vite.config.ts\` (\`emptyOutDir: false\`) triệt tiêu lỗi phân quyền \`EPERM\` do khóa tập tin trên môi trường Windows.
  - Chuẩn hóa quy trình nghiệm thu kế hoạch O-DDD trong vùng \`aevum_protocol_hub\`.

### Tệp cài đặt / Installation
- Tải file cài đặt \`Aevum-OS-Setup-2.0.0-dev.11.exe\` bên dưới để trải nghiệm các tính năng tự hành mới nhất.

---
*Phát hành tự động bởi Aevum CI/CD Engine*`,
    assets: [
      {
        id: 702000011,
        name: 'Aevum-OS-Setup-2.0.0-dev.11.exe',
        browser_download_url: 'https://github.com/hainguyen011/aevum-os-releases/releases/download/v2.0.0-dev.11/Aevum-OS-Setup-2.0.0-dev.11.exe',
        content_type: 'application/x-msdownload',
        size: 154820192
      }
    ]
  },
  {
    tag_name: 'v2.0.0-dev.9',
    name: 'AevumOS v2.0.0-dev.9',
    published_at: '2026-10-30T14:52:13Z',
    created_at: '2026-10-30T14:52:13Z',
    prerelease: true,
    body: `# Aevum-OS v2.0.0-dev.9
Bản phát hành Dev Test nội bộ với bộ khung tự động hóa ký số Apple Hardened Runtime, chuẩn hóa Node.js 22 và tích hợp giao thức thông báo email qua Aevum Cloud API.

### Tính năng mới (New Features)
- **Kiến trúc Hardened Runtime & Cấu hình Entitlements macOS**: Bổ sung plist entitlements cho phép JIT compiler, bộ nhớ thực thi không dấu cho terminal PTY và chuẩn bị sẵn sàng cho quy trình Apple Notarization.
- **Cơ chế Dispatch Broadcast Email qua Cloud API**: Tích hợp hook tự động thông báo qua Aevum Cloud backend dành riêng cho quản trị viên và đội ngũ kiểm thử nội bộ.
- **Hỗ trợ Timestamping Ký số Windows RFC 3161**: Cấu hình quy chuẩn máy chủ đóng dấu thời gian DigiCert tự động trong pipeline CI/CD.

### Tệp cài đặt / Installation
- Tải file cài đặt \`Aevum-OS-Setup-2.0.0-dev.9.exe\` bên dưới để tiến hành kiểm thử nội bộ.`,
    assets: [
      {
        id: 692409021,
        name: 'Aevum-OS-Setup-2.0.0-dev.9.exe',
        browser_download_url: 'https://github.com/hainguyen011/aevum-os-releases/releases/download/v2.0.0-dev.9/Aevum-OS-Setup-2.0.0-dev.9.exe',
        content_type: 'application/x-msdownload',
        size: 153092096
      }
    ]
  },
  {
    tag_name: 'v2.0.0-beta.5',
    name: 'AevumOS v2.0.0-beta.5',
    published_at: '2026-11-06T10:00:00Z',
    created_at: '2026-11-06T10:00:00Z',
    prerelease: false,
    body: `# Aevum-OS v2.0.0-beta.5
Bản phát hành Beta công khai toàn diện, tích hợp ma trận ký số tự động đa nền tảng, hệ thống phát sóng email thông báo cập nhật qua Aevum Cloud và cơ chế cập nhật vi sai Blockmap siêu tốc.

### Tính năng mới (New Features)
- **Hạ tầng Ký số Tự động & Apple Notarization**: Tích hợp đầy đủ Apple Entitlements (Hardened Runtime, JIT cho V8, PTY execution), tự động công chứng qua Apple Notarytool và ký số Windows với chuẩn RFC 3161 DigiCert Timestamping.
- **Tối ưu hóa Cập nhật Vi sai (Blockmap Delta Updates)**: Phân tách khối nhị phân thông minh, cho phép nâng cấp chỉ cần tải từ 5MB - 15MB.

### Tệp cài đặt / Installation
- **Windows (x64)**: Tải file cài đặt \`Aevum-OS-Setup-2.0.0-beta.5.exe\`.
- **macOS (Apple Silicon & Intel)**: Tải các gói \`.dmg\` tương ứng.`,
    assets: [
      {
        id: 701500001,
        name: 'Aevum-OS-Setup-2.0.0-beta.5.exe',
        browser_download_url: 'https://github.com/hainguyen011/aevum-os-releases/releases/download/v2.0.0-beta.5/Aevum-OS-Setup-2.0.0-beta.5.exe',
        content_type: 'application/x-msdownload',
        size: 154128000
      },
      {
        id: 701500002,
        name: 'Aevum-OS-2.0.0-beta.5-mac-arm64.dmg',
        browser_download_url: 'https://github.com/hainguyen011/aevum-os-releases/releases/download/v2.0.0-beta.5/Aevum-OS-2.0.0-beta.5-mac-arm64.dmg',
        content_type: 'application/x-apple-diskimage',
        size: 142100000
      },
      {
        id: 701500003,
        name: 'Aevum-OS-2.0.0-beta.5-mac-x64.dmg',
        browser_download_url: 'https://github.com/hainguyen011/aevum-os-releases/releases/download/v2.0.0-beta.5/Aevum-OS-2.0.0-beta.5-mac-x64.dmg',
        content_type: 'application/x-apple-diskimage',
        size: 146200000
      }
    ]
  },
  {
    tag_name: 'v2.0.0-dev.6',
    name: 'AevumOS v2.0.0-dev.6',
    published_at: '2026-10-25T08:00:00Z',
    created_at: '2026-10-25T08:00:00Z',
    prerelease: true,
    body: `# Aevum-OS v2.0.0-dev.6
Bản phát hành đột phá với động cơ Hermes tự hành đa tác tử, kiến trúc ảo hóa ngữ cảnh phòng ARCV & LSR, Living Knowledge Fabric v3.0 và giao diện Lean Workspace 120 FPS.`,
    assets: [
      {
        id: 689000001,
        name: 'Aevum-OS-2.0.0-dev.6-mac-arm64.dmg',
        browser_download_url: 'https://github.com/hainguyen011/aevum-os-releases/releases/download/v2.0.0-dev.6/Aevum-OS-2.0.0-dev.6-mac-arm64.dmg',
        content_type: 'application/x-apple-diskimage',
        size: 141000000
      },
      {
        id: 689000002,
        name: 'Aevum-OS-2.0.0-dev.6-mac-x64.dmg',
        browser_download_url: 'https://github.com/hainguyen011/aevum-os-releases/releases/download/v2.0.0-dev.6/Aevum-OS-2.0.0-dev.6-mac-x64.dmg',
        content_type: 'application/x-apple-diskimage',
        size: 145000000
      },
      {
        id: 689000003,
        name: 'Aevum-OS-2.0.0-dev.6-mac-arm64.zip',
        browser_download_url: 'https://github.com/hainguyen011/aevum-os-releases/releases/download/v2.0.0-dev.6/Aevum-OS-2.0.0-dev.6-mac-arm64.zip',
        content_type: 'application/zip',
        size: 139000000
      }
    ]
  }
];

import {
  fetchGitHubReleasesWithToken,
  getCloudApiBase,
  getServerGitHubToken,
  isDevBuildRelease,
  rewriteReleaseAssets,
  verifyDevChannelAccess
} from './_releaseProxy.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const query = req.query || {};
  const wantsDev = query.includeDev === 'true' || query.includeDev === '1' || query.channel === 'dev';
  const authHeader = String(req.headers?.authorization || req.headers?.Authorization || '');
  const allowDev = wantsDev ? await verifyDevChannelAccess(authHeader) : false;

  const setSuccessCacheHeader = () => {
    // Never CDN-cache responses that include dev builds or authenticated requests
    if (wantsDev || authHeader) {
      res.setHeader('Cache-Control', 'private, no-store');
    } else {
      // Edge CDN Cache: 5 mins fresh, 10 mins stale-while-revalidate
      res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    }
  };
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  const sanitizeList = (list, useLocalDownloadProxy = true) => {
    if (!Array.isArray(list)) return [];
    const filtered = allowDev ? list : list.filter((rel) => !isDevBuildRelease(rel));
    return rewriteReleaseAssets(filtered, useLocalDownloadProxy);
  };

  const token = getServerGitHubToken();
  const diagnostics = [];

  // 1. If GITHUB_TOKEN is configured on Vercel, read directly from GitHub (works for private repo)
  if (token) {
    try {
      const data = await fetchGitHubReleasesWithToken(token);
      if (Array.isArray(data) && data.length > 0) {
        setSuccessCacheHeader();
        res.setHeader('X-Release-Source', 'github-direct');
        return res.status(200).json(sanitizeList(data, true));
      }
    } catch (err) {
      diagnostics.push(`gh-token:${err?.message || 'err'}`);
      console.error('[api/releases] Direct GitHub fetch with token failed:', err?.message || err);
    }
  } else {
    diagnostics.push('gh-token:missing');
  }

  // 2. Otherwise delegate to Aevum Cloud Release Gateway (which holds GITHUB_TOKEN for private repo)
  try {
    const cloudBase = getCloudApiBase();
    const cloudEndpoint = `${cloudBase}/api/v1/releases/catalog${allowDev ? '?includeDev=true' : ''}`;
    const cloudRes = await fetch(cloudEndpoint, {
      headers: {
        Accept: 'application/json',
        ...(allowDev && authHeader ? { Authorization: authHeader } : {})
      }
    });
    if (cloudRes.ok) {
      const cloudJson = await cloudRes.json();
      if (Array.isArray(cloudJson?.data) && cloudJson.data.length > 0) {
        setSuccessCacheHeader();
        res.setHeader('X-Release-Source', 'aevum-cloud');
        return res.status(200).json(sanitizeList(cloudJson.data, false));
      }
      diagnostics.push('cloud:empty');
    } else {
      diagnostics.push(`cloud:${cloudRes.status}`);
    }
  } catch (cloudErr) {
    diagnostics.push('cloud:fetch-err');
    console.warn('[api/releases] Cloud gateway unavailable, trying unauthenticated GitHub fallback:', cloudErr?.message || cloudErr);
  }

  // 3. Legacy unauthenticated GitHub fallback (if repo is still public)
  try {
    const data = await fetchGitHubReleasesWithToken('');
    if (Array.isArray(data) && data.length > 0) {
      setSuccessCacheHeader();
      res.setHeader('X-Release-Source', 'github-public');
      return res.status(200).json(sanitizeList(data, true));
    }
  } catch (err) {
    diagnostics.push(`gh-pub:${err?.message || 'err'}`);
    console.warn('[api/releases] Unauthenticated GitHub fallback failed. Serving fallback dataset:', err?.message || err);
  }

  // Never CDN-cache fallback dataset so recovery is immediate once GITHUB_TOKEN / Cloud is ready
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('X-Release-Source', 'fallback');
  if (diagnostics.length > 0) {
    res.setHeader('X-Release-Diagnostics', diagnostics.join('; '));
  }
  return res.status(200).json(sanitizeList(FALLBACK_RELEASES, false));
}


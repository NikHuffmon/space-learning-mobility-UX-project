type UpdateOptions = { version: string; baseUrl: URL };

/** Keep returning visitors current without disabling caching for map tiles. */
export function startUpdateChecks({ version, baseUrl }: UpdateOptions) {
  let checking = false;
  let lastCheck = -Infinity;
  let refreshing = false;
  let activeRequest: AbortController | undefined;
  const guardKey = `slamlab-update:${baseUrl.pathname}`;

  // Leave the canonical shareable URL clean once the requested release is loaded.
  const current = new URL(window.location.href);
  if (current.searchParams.get('_release') === version) {
    current.searchParams.delete('_release');
    current.searchParams.delete('_refresh');
    window.history.replaceState(window.history.state, '', current.href);
  }

  async function check() {
    if (checking || refreshing || document.visibilityState === 'hidden' || !navigator.onLine) return;
    if (Date.now() - lastCheck < 5000) return;
    checking = true;
    lastCheck = Date.now();
    const controller = new AbortController();
    activeRequest = controller;
    const timeout = window.setTimeout(() => controller.abort(), 6000);
    try {
      const manifest = new URL('version.json', baseUrl);
      // A unique request URL also avoids GitHub Pages' shared ten-minute cache.
      manifest.searchParams.set('_check', String(Date.now()));
      const response = await fetch(manifest.href, { cache: 'no-store', signal: controller.signal });
      if (!response.ok) return;
      const release: unknown = await response.json();
      if (!release || typeof release !== 'object' || !('version' in release)) return;
      const next = release.version;
      if (typeof next !== 'string' || !/^[a-z0-9-]{6,64}$/i.test(next) || next === version) return;

      const target = new URL(window.location.href);
      const attempt = `${version}:${next}`;
      // Bound reload attempts if a network/proxy returns inconsistent deployment files.
      try {
        if (sessionStorage.getItem(guardKey) === attempt) return;
        sessionStorage.setItem(guardKey, attempt);
      } catch {
        // Restricted browser storage must not prevent the site from working.
        if (target.searchParams.get('_release') === next) return;
      }
      target.searchParams.set('_release', next);
      target.searchParams.set('_refresh', String(Date.now()));
      refreshing = true;
      // Preserve the hash route, selected stop, and any unrelated URL parameters.
      window.location.replace(target.href);
    } catch {
      // Missing manifest, offline access, or a failed check leaves the current site usable.
    } finally {
      window.clearTimeout(timeout);
      checking = false;
      activeRequest = undefined;
    }
  }

  const onVisible = () => { if (document.visibilityState === 'visible') void check(); };
  window.addEventListener('focus', check);
  window.addEventListener('pageshow', check);
  window.addEventListener('online', check);
  document.addEventListener('visibilitychange', onVisible);
  const interval = window.setInterval(check, 60000);
  void check();

  return () => {
    activeRequest?.abort();
    window.clearInterval(interval);
    window.removeEventListener('focus', check);
    window.removeEventListener('pageshow', check);
    window.removeEventListener('online', check);
    document.removeEventListener('visibilitychange', onVisible);
  };
}

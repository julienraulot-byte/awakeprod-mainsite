// Cloudflare Pages middleware: one public host only.
// Requests to the bare apex (awakeprod.fr) are redirected permanently to
// https://www.awakeprod.fr, keeping the path and the query string.
// /skyred/* and case or spacing variants of /redsky (/RedSky, /Red%20Sky) go to /redsky/* (301), whatever the host.
// Any other host (www, *.pages.dev previews, localhost) is served as is.

const CANONICAL_HOST = 'www.awakeprod.fr';
const APEX_HOST = 'awakeprod.fr';

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname === APEX_HOST) {
    url.protocol = 'https:';
    url.hostname = CANONICAL_HOST;
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }
  // Skyred was renamed Redsky, and Pages paths are case-sensitive: /skyred, /RedSky, /Red%20Sky, /red-sky...
  // all land on /redsky/ (301), keeping the rest of the path.
  const seg = url.pathname.split('/')[1] || '';
  if (seg !== 'redsky' && redskyAlias(seg)) {
    url.pathname = '/redsky' + (url.pathname.slice(1 + seg.length) || '/');
    return Response.redirect(url.toString(), 301);
  }
  // /DAPPA, /Dappa... land on /dappa/ (Pages paths are case-sensitive).
  if (seg !== 'dappa' && seg.toLowerCase() === 'dappa') {
    url.pathname = '/dappa' + (url.pathname.slice(1 + seg.length) || '/');
    return Response.redirect(url.toString(), 301);
  }
  return next();
}

function redskyAlias(seg) {
  let s;
  try { s = decodeURIComponent(seg); } catch { return false; }
  s = s.toLowerCase().replace(/[^a-z]/g, '');
  return s === 'redsky' || s === 'skyred';
}

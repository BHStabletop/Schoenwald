import type { PagesFunction } from '@cloudflare/workers-types';

export const onRequest: PagesFunction = ({ request, next }) => {
  const url = new URL(request.url);
  if (url.hostname === 'sw-redesign.pages.dev') {
    url.hostname = 'schoenwald-redesign.pages.dev';
    return Response.redirect(url.href, 307);
  }
  return next();
};

export { default } from 'next-auth/middleware'

export const config = {
  matcher: [
    '/homepage',
    '/scans',
    '/scans/[id]',
    '/help',
    '/profile',
    '/reporting',
    '/settings',
  ],
}

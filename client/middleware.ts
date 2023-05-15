export { default } from 'next-auth/middleware'

export const config = {
  matcher: [
    '/dashboard',
    '/scans',
    '/scans/[id]',
    '/help',
    '/profile',
    '/reporting',
    '/settings',
  ],
}

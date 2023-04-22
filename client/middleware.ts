export { default } from 'next-auth/middleware'

export const config = {
  matcher: [
    '/dashboard',
    '/alerts',
    '/details',
    '/health',
    '/help',
    '/',
    '/profile',
    '/reporting',
    '/settings',
  ],
}

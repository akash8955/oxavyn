export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/velixa_admin_ops/', '/velixa_admin_login_ops', '/velixa_admin_signup_ops', '/api/', '/private/'],
    },
    sitemap: 'https://oxavyn.com/sitemap.xml',
  }
}

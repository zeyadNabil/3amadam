export const APP_ROUTES = {
  home: '/',
  menu: '/menu',
  menuCategory: (slug: string) => `/menu/${slug}`,
  cart: '/cart',
  checkout: '/checkout',
  orderSuccess: '/order-success',
  contact: '/contact',
  styleGuide: '/style-guide',
  notFound: '/404',
} as const;
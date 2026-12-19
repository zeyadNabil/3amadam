import { Routes } from '@angular/router';

import { APP_SETTINGS } from '@core/config/app-settings';
import { environment } from '@env/environment';

const childRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('@features/home/home-page.component').then((m) => m.HomePageComponent),
  },
  {
    path: 'menu',
    loadComponent: () =>
      import('@features/menu/menu-page.component').then((m) => m.MenuPageComponent),
  },
  {
    path: 'menu/:category',
    loadComponent: () =>
      import('@features/menu/menu-page.component').then((m) => m.MenuPageComponent),
  },
  // Online ordering is switched off (APP_SETTINGS.cartEnabled): the pages stay in the code
  // but are not reachable. Set cartEnabled to true to bring them back.
  ...(APP_SETTINGS.cartEnabled
    ? [
        {
          path: 'cart',
          loadComponent: () =>
            import('@features/cart/cart-page.component').then((m) => m.CartPageComponent),
        },
        {
          path: 'checkout',
          loadComponent: () =>
            import('@features/checkout/checkout-page.component').then(
              (m) => m.CheckoutPageComponent,
            ),
        },
      ]
    : [
        { path: 'cart', redirectTo: '', pathMatch: 'full' as const },
        { path: 'checkout', redirectTo: '', pathMatch: 'full' as const },
      ]),
  {
    path: 'order-success',
    loadComponent: () =>
      import('@features/order-success/order-success-page.component').then(
        (m) => m.OrderSuccessPageComponent,
      ),
  },
  {
    path: 'offers',
    loadComponent: () =>
      import('@features/offers/offers-page.component').then((m) => m.OffersPageComponent),
  },
  {
    path: 'about',
    loadComponent: () =>
      import('@features/about/about-page.component').then((m) => m.AboutPageComponent),
  },
  {
    path: 'faq',
    loadComponent: () =>
      import('@features/faq/faq-page.component').then((m) => m.FaqPageComponent),
  },
  {
    path: 'terms',
    loadComponent: () =>
      import('@features/legal/legal-page.component').then((m) => m.LegalPageComponent),
    data: { kind: 'terms' },
  },
  {
    path: 'privacy',
    loadComponent: () =>
      import('@features/legal/legal-page.component').then((m) => m.LegalPageComponent),
    data: { kind: 'privacy' },
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('@features/about-contact/contact-page.component').then(
        (m) => m.ContactPageComponent,
      ),
  },
  ...(environment.styleGuideEnabled
    ? [
        {
          path: 'style-guide',
          loadComponent: () =>
            import('@features/style-guide/style-guide-page.component').then(
              (m) => m.StyleGuidePageComponent,
            ),
        },
      ]
    : []),
  {
    path: '404',
    loadComponent: () =>
      import('@features/not-found/not-found-page.component').then(
        (m) => m.NotFoundPageComponent,
      ),
  },
  {
    path: '**',
    loadComponent: () =>
      import('@features/not-found/not-found-page.component').then(
        (m) => m.NotFoundPageComponent,
      ),
  },
];

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('@layout/shell/shell.component').then((m) => m.ShellComponent),
    children: childRoutes,
  },
];
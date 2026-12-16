import { Routes } from '@angular/router';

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
  {
    path: 'cart',
    loadComponent: () =>
      import('@features/cart/cart-page.component').then((m) => m.CartPageComponent),
  },
  {
    path: 'checkout',
    loadComponent: () =>
      import('@features/checkout/checkout-page.component').then((m) => m.CheckoutPageComponent),
  },
  {
    path: 'order-success',
    loadComponent: () =>
      import('@features/order-success/order-success-page.component').then(
        (m) => m.OrderSuccessPageComponent,
      ),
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
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import {
  provideRouter,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';

import { APP_FEATURE_FLAGS } from '@core/config/injection-tokens';
import { MENU_REPOSITORY } from '@core/repositories/menu.repository';
import { MockMenuRepository } from '@core/repositories/mock-menu.repository';
import { MockOrderRepository } from '@core/repositories/mock-order.repository';
import { ORDER_REPOSITORY } from '@core/repositories/order.repository';
import { environment } from '@env/environment';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: ({ transition }) => {
          if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            transition.skipTransition();
          }
        },
      }),
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }),
    ),
    {
      provide: APP_FEATURE_FLAGS,
      useValue: {
        decorEnabled: environment.decorEnabled,
        styleGuideEnabled: environment.styleGuideEnabled,
      },
    },
    { provide: MENU_REPOSITORY, useClass: MockMenuRepository },
    { provide: ORDER_REPOSITORY, useClass: MockOrderRepository },
  ],
};

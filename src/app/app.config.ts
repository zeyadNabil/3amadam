import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { APP_FEATURE_FLAGS } from '@core/config/injection-tokens';
import { environment } from '@env/environment';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    {
      provide: APP_FEATURE_FLAGS,
      useValue: {
        decorEnabled: environment.decorEnabled,
        styleGuideEnabled: environment.styleGuideEnabled,
      },
    },
  ],
};
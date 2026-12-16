import { InjectionToken } from '@angular/core';

import { AppSettings, APP_SETTINGS } from './app-settings';

export const APP_SETTINGS_TOKEN = new InjectionToken<AppSettings>(
  'APP_SETTINGS',
  { factory: () => APP_SETTINGS },
);

export interface AppFeatureFlags {
  decorEnabled: boolean;
  styleGuideEnabled: boolean;
}

export const APP_FEATURE_FLAGS = new InjectionToken<AppFeatureFlags>(
  'APP_FEATURE_FLAGS',
);
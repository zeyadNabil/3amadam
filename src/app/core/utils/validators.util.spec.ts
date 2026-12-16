import { FormControl } from '@angular/forms';

import { egyptianMobileValidator } from './validators.util';

describe('egyptianMobileValidator', () => {
  const validator = egyptianMobileValidator();

  it('accepts valid numbers', () => {
    const control = new FormControl('01037877887');
    expect(validator(control)).toBeNull();
  });

  it('rejects invalid numbers', () => {
    const control = new FormControl('02123456789');
    expect(validator(control)).toEqual({ egyptianMobile: true });
  });
});
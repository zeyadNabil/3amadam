import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const EGYPT_MOBILE_PATTERN = /^01[0125][0-9]{8}$/;

export function egyptianMobileValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const raw = (control.value as string | null)?.trim() ?? '';
    if (!raw) {
      return null;
    }
    return EGYPT_MOBILE_PATTERN.test(raw) ? null : { egyptianMobile: true };
  };
}
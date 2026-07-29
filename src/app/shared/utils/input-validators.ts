import { AbstractControl, ValidationErrors } from '@angular/forms';

export const noWhiteSpaceValidator = () => {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value == null || value === '') {
      return null;
    }

    return value.trim().length === 0 ? { noWhiteSpace: true } : null;
  };
};

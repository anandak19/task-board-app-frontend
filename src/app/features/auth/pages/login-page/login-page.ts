import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { AuthService } from '@features/auth/services/auth/auth-service';
import { ButtonComponent } from '@shared/components/ui/button-component/button-component';

@Component({
  selector: 'app-login-page',
  imports: [MatFormFieldModule, MatInputModule, FormsModule, ReactiveFormsModule, ButtonComponent],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage {
  private _fb = inject(NonNullableFormBuilder);

  private _authServie = inject(AuthService)

  readonly loginForm = this._fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  // Controls
  get email() {
    return this.loginForm.controls.email;
  }

  get password() {
    return this.loginForm.controls.password;
  }

  // Error Messages
  get emailError(): string | null {
    if (!this.email.touched || this.email.valid) {
      return null;
    }

    if (this.email.hasError('required')) {
      return 'Email is required.';
    }

    if (this.email.hasError('email')) {
      return 'Please enter a valid email address.';
    }

    return null;
  }

  get passwordError(): string | null {
    if (!this.password.touched || this.password.valid) {
      return null;
    }

    if (this.password.hasError('required')) {
      return 'Password is required.';
    }

    if (this.password.hasError('minlength')) {
      return 'Password must be at least 8 characters.';
    }

    return null;
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    console.log(this.loginForm.getRawValue());
  }
}

import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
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
import { Router } from '@angular/router';
import { ILoginData } from '@features/auth/interfaces/auth.interface';
import { AuthService } from '@features/auth/services/auth/auth-service';
import { ButtonComponent } from '@shared/components/ui/button-component/button-component';
import { noWhiteSpaceValidator } from '@shared/utils/input-validators';

@Component({
  selector: 'app-login-page',
  imports: [MatFormFieldModule, MatInputModule, FormsModule, ReactiveFormsModule, ButtonComponent],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage {
  private _fb = inject(NonNullableFormBuilder);

  private _authServie = inject(AuthService);
  private _destroyRef = inject(DestroyRef);
  private router = inject(Router);

  readonly loginForm = this._fb.group({
    email: ['', [Validators.required, noWhiteSpaceValidator()]],
    password: ['', [Validators.required]],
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

    if(this.email.hasError('noWhiteSpace')) {
      return 'Email cannot contain whitespace.';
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

    const data = this.loginForm.getRawValue();
    const loginData: ILoginData = {
      email: data.email,
      password: data.password,
    };

    this._authServie
      .login(loginData)
      .pipe(takeUntilDestroyed(this._destroyRef))
      .subscribe({
        next: (res) => {
          this.router.navigate(['/board']);
        },
        error: (err) => {
          console.log(err);
        },
      });
  }
}

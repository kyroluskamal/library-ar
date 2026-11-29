import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  authService = inject(AuthService);
  router = inject(Router);
  activatedRoute = inject(ActivatedRoute);
  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
  });
  login() {
    if (this.form.valid) {
      this.authService
        .login(this.form.value.email!, this.form.value.password!)
        .subscribe({
          next: () => {
            const returnUrl =
              this.activatedRoute.snapshot.queryParams['returnUrl'];
            this.router.navigateByUrl(returnUrl || '/home', {
              replaceUrl: true,
            });
          },
          error: (error) => {
            console.log(error.message);
          },
        });
    }
  }
}

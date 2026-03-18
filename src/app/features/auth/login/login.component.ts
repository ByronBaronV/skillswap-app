import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ErrorMessageComponent } from '../../../shared/error-message/error-message.component';

// Here we define the login component
@Component({
  selector: 'app-login',

  standalone: true,

  imports: [CommonModule, FormsModule, RouterModule, ErrorMessageComponent],

  templateUrl: './login.component.html',
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMessage: string = '';

  private authService = inject(AuthService);

  private router = inject(Router);

  onSubmit(): void {
    this.errorMessage = '';

    const data = {
      email: this.email,
      password: this.password,
    };

    this.authService.login(data).subscribe({
      // This function runs when the login is successful
      next: () => {
        // On success, navigate the user to their profile page
        this.router.navigate(['/profile']);
      },
      // runs if there is an error response from the backend
      error: (err) => {
        this.errorMessage = err?.error?.error || 'Something went wrong while logging in.';
      },
    });
  }
}
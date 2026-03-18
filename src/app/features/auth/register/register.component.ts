import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ErrorMessageComponent } from '../../../shared/error-message/error-message.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, ErrorMessageComponent],

  templateUrl: './register.component.html',
})
export class RegisterComponent {
  name: string = '';
  username: string = '';
  email: string = '';
  password: string = '';
  bio: string = '';

  skillsText: string = '';

  errorMessage: string = '';

  successMessage: string = '';

  private authService = inject(AuthService);

  private router = inject(Router);

  // This method runs when the registration form is submitted
  onSubmit(): void {
    // Clear old messages before sending a new request
    this.errorMessage = '';
    this.successMessage = '';

    // Convert the comma-separated skills text into an array of trimmed strings
    const skillsArray = this.skillsText
      .split(',')
      .map((skill) => skill.trim())
      .filter((skill) => skill.length > 0);

    // Build the data object required by the backend API
    const data = {
      name: this.name,
      username: this.username,
      email: this.email,
      password: this.password,
      bio: this.bio,
      skills: skillsArray,
    };

    // Call the AuthService.register() method and subscribe to the result
    this.authService.register(data).subscribe({
      // This function runs if the registration is successful (201 Created)
      next: () => {
        this.successMessage = 'Registration successful! Redirecting to login...';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      // This function runs if the backend returns an error
      error: (err) => {
        // If the status is 409 and API returns a suggested_username, show that
        if (err?.status === 409 && err?.error?.suggested_username) {
          const suggested = err.error.suggested_username;
          this.errorMessage = `Username taken. Suggested: ${suggested}`;
        } else {
          this.errorMessage = err?.error?.error || 'Something went wrong while registering.';
        }
      },
    });
  }
}
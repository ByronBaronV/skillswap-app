// src/app/app.config.ts

// This imports the type that describes the main Angular app configuration object
import { ApplicationConfig } from '@angular/core';

// This imports helpers to set up the Angular router
import { provideRouter } from '@angular/router';

// This imports helpers to set up HTTP client and attach interceptors
import { provideHttpClient, withInterceptors } from '@angular/common/http';

// This imports the routes array that we will define in app.routes.ts
import { routes } from './app.routes';

// This imports our authentication interceptor function
// We will create this file later in STEP 5
import { authInterceptor } from './core/interceptors/auth.interceptor';

// Here we export the main application configuration object
// Angular will read this to know which services/providers to use
export const appConfig: ApplicationConfig = {
  // The providers array tells Angular what global services and features to set up
  providers: [
    // This sets up the Angular router using the routes we defined in app.routes.ts
    provideRouter(routes),

    // This sets up the HttpClient service and tells it to use our interceptor
    // withInterceptors takes an array of interceptor functions
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
};
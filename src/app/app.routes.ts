import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { MyProfileComponent } from './features/users/my-profile/my-profile.component';
import { PublicProfileComponent } from './features/users/public-profile/public-profile.component';
import { JobListComponent } from './features/jobs/job-list/job-list.component';
import { JobDetailComponent } from './features/jobs/job-detail/job-detail.component';
import { JobCreateComponent } from './features/jobs/job-create/job-create.component';
import { JobEditComponent } from './features/jobs/job-edit/job-edit.component';
import { MyPostingsComponent } from './features/jobs/my-postings/my-postings.component';

import { MyBidsComponent } from './features/proposals/my-bids/my-bids.component';

import { ReviewFormComponent } from './features/reviews/review-form/review-form.component';
import { UserReviewsComponent } from './features/reviews/user-reviews/user-reviews.component';

import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'register',
    component: RegisterComponent,
  },
  {
    path: 'profile',
    component: MyProfileComponent,
    canActivate: [authGuard],
  },
  {
    path: 'users/:username',
    component: PublicProfileComponent,
  },
  {
    path: 'jobs',
    component: JobListComponent,
  },
  {
    path: 'jobs/create',
    component: JobCreateComponent,
    canActivate: [authGuard],
  },
  {
    path: 'jobs/my-postings',
    component: MyPostingsComponent,
    canActivate: [authGuard],
  },
  {
    path: 'jobs/:id',
    component: JobDetailComponent,
    canActivate: [authGuard],
  },
  {
    path: 'jobs/:id/edit',
    component: JobEditComponent,
    canActivate: [authGuard],
  },
  {
    path: 'proposals/my-bids',
    component: MyBidsComponent,
    canActivate: [authGuard],
  },
  {
    path: 'jobs/:id/review',
    component: ReviewFormComponent,
    canActivate: [authGuard],
  },
  {
    path: 'users/:id/reviews',
    component: UserReviewsComponent,
  },
];
import { Routes } from '@angular/router';
import { WeatherComponent } from './pages/weather/weather';

export const routes: Routes = [
  { path: '', redirectTo: 'weather', pathMatch: 'full' },
  { path: 'weather', component: WeatherComponent },
];

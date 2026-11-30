import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { PortfolioComponent } from './pages/portfolio/portfolio.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Laurent BOST URBAN — Accueil' },
  { path: 'about', component: AboutComponent, title: 'À propos — Laurent BOST URBAN' },
  { path: 'portfolio', component: PortfolioComponent, title: 'Portfolio — Laurent BOST URBAN' },
  { path: '**', redirectTo: '' },
];


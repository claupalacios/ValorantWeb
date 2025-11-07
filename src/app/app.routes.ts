import { Routes } from '@angular/router';
import { AgentsListComponent } from './components/agents-list/agents-list.component';
import { WeaponsListComponent } from './components/weapons-list/weapons-list.component';
import { MapsListComponent } from './components/maps-list/maps-list.component';
import { BuddiesListComponent } from './components/buddies-list/buddies-list.component';
import { SpraysListComponent } from './components/sprays-list/sprays-list.component';
import { PlayerCardsListComponent } from './components/player-cards-list/player-cards-list.component';
import { RabbitmqDashboardComponent } from './components/rabbitmq-dashboard/rabbitmq-dashboard.component';
import { AnalyticsSummaryComponent } from './components/analytics-summary/analytics-summary.component';
import { LoginComponent } from './components/login/login.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/agents', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'rabbitmq', component: RabbitmqDashboardComponent },
  { path: 'analytics', component: AnalyticsSummaryComponent },
  { path: 'agents', component: AgentsListComponent },
  { path: 'weapons', component: WeaponsListComponent },
  { path: 'maps', component: MapsListComponent },
  { path: 'buddies', component: BuddiesListComponent },
  { path: 'sprays', component: SpraysListComponent },
  { path: 'player-cards', component: PlayerCardsListComponent }
];

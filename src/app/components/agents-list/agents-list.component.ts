import { Component, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

import { AgentsService } from '../../services/agents.service';
import { Agent } from '../../models/agent.model';
import { TranslationService, Language } from '../../services/translation.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-agents-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatIconModule,
    MatTooltipModule,

  ],
  templateUrl: './agents-list.component.html',
  styleUrls: ['./agents-list.component.css']
})
export class AgentsListComponent implements OnInit {
  agents: Agent[] = [];
  loading = true;
  error = '';

  constructor(
    private agentsService: AgentsService,
    public translationService: TranslationService,
    public themeService: ThemeService,
    private http: HttpClient
  ) {}

  isDark = computed(() => this.themeService.currentTheme() === 'dark');

  ngOnInit(): void {
    this.loadAgents();
  }

  loadAgents(): void {
    this.agentsService.getAgents().subscribe({
      next: (data) => {
        this.agents = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = this.translationService.translate('error');
        this.loading = false;
        console.error(err);
      }
    });
  }

  trackHover(agent: Agent): void {
    this.http.post('https://localhost:7049/api/Analytics/track', {
      eventType: 'HOVER',
      agentName: agent.displayName,
      agentId: agent.uuid
    }).subscribe();
  }

  trackClick(agent: Agent): void {
    this.http.post('https://localhost:7049/api/Analytics/track', {
      eventType: 'CLICK',
      agentName: agent.displayName,
      agentId: agent.uuid
    }).subscribe();
  }
}

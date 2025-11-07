import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

interface AnalyticsSummary {
  screen: string;
  visits: number;
  description: string;
}

interface AgentStats {
  agentName: string;
  hovers: number;
  clicks: number;
}

@Component({
  selector: 'app-analytics-summary',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './analytics-summary.component.html',
  styleUrls: ['./analytics-summary.component.css']
})
export class AnalyticsSummaryComponent implements OnInit {
  analytics: AnalyticsSummary[] = [];
  agentStats: AgentStats[] = [];
  loading = true;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadAnalytics();
    this.loadAgentStats();
    setInterval(() => {
      this.loadAnalytics();
      this.loadAgentStats();
    }, 5000);
  }

  loadAnalytics(): void {
    this.http.get<AnalyticsSummary[]>('https://localhost:7049/api/Analytics/summary')
      .subscribe({
        next: (data) => {
          this.analytics = data;
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.loading = false;
        }
      });
  }

  loadAgentStats(): void {
    this.http.get<AgentStats[]>('https://localhost:7049/api/Analytics/agents')
      .subscribe({
        next: (data) => {
          this.agentStats = data;
        },
        error: (err) => console.error(err)
      });
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { RabbitmqService, RabbitMQStats } from '../../services/rabbitmq.service';

@Component({
  selector: 'app-rabbitmq-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatProgressSpinnerModule, MatIconModule],
  templateUrl: './rabbitmq-dashboard.component.html',
  styleUrls: ['./rabbitmq-dashboard.component.css']
})
export class RabbitmqDashboardComponent implements OnInit {
  stats: RabbitMQStats[] = [];
  loading = true;
  error = '';

  constructor(private rabbitmqService: RabbitmqService) {}

  ngOnInit(): void {
    this.loadStats();
    setInterval(() => this.loadStats(), 5000);
  }

  loadStats(): void {
    this.rabbitmqService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar estadísticas de RabbitMQ';
        this.loading = false;
        console.error(err);
      }
    });
  }
}

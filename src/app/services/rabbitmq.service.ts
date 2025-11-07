import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface RabbitMQStats {
  queueName: string;
  messagesReady: number;
  messagesUnacknowledged: number;
  totalMessages: number;
  consumers: number;
  publishRate: number;
  deliverRate: number;
}

@Injectable({
  providedIn: 'root'
})
export class RabbitmqService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getStats(): Observable<RabbitMQStats[]> {
    return this.http.get<RabbitMQStats[]>(`${this.baseUrl}/RabbitMQ/stats`);
  }
}

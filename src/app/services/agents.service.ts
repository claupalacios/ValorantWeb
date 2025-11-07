import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Agent } from '../models/agent.model';
import { ValorantApiService } from './valorant-api.service';

@Injectable({
  providedIn: 'root'
})
export class AgentsService {
  constructor(private api: ValorantApiService) {}

  getAgents(): Observable<Agent[]> {
    return this.api.getAgents();
  }
}

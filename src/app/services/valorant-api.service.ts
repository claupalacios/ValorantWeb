import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Agent } from '../models/agent.model';
import { Weapon } from '../models/weapon.model';
import { Map } from '../models/map.model';
import { Buddy } from '../models/buddy.model';
import { Spray } from '../models/spray.model';
import { PlayerCard } from '../models/player-card.model';

interface ApiResponse<T> {
  status: number;
  data: T[];
}

@Injectable({
  providedIn: 'root'
})
export class ValorantApiService {
  private baseUrl = 'https://localhost:7049/api';

  constructor(private http: HttpClient) {}

  getAgents(): Observable<Agent[]> {
    return this.http.get<Agent[]>(`${this.baseUrl}/Agents`);
  }

  getWeapons(): Observable<Weapon[]> {
    return this.http.get<Weapon[]>(`${this.baseUrl}/Weapons`);
  }

  getMaps(): Observable<Map[]> {
    return this.http.get<Map[]>(`${this.baseUrl}/Maps`);
  }

  getBuddies(): Observable<Buddy[]> {
    return this.http.get<Buddy[]>(`${this.baseUrl}/Buddies`);
  }

  getSprays(): Observable<Spray[]> {
    return this.http.get<Spray[]>(`${this.baseUrl}/Sprays`);
  }

  getPlayerCards(): Observable<PlayerCard[]> {
    return this.http.get<PlayerCard[]>(`${this.baseUrl}/PlayerCards`);
  }
}

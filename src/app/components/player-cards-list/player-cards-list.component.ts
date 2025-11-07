import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ValorantApiService } from '../../services/valorant-api.service';
import { PlayerCard } from '../../models/player-card.model';

@Component({
  selector: 'app-player-cards-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatProgressSpinnerModule],
  templateUrl: './player-cards-list.component.html',
  styleUrls: ['./player-cards-list.component.css']
})
export class PlayerCardsListComponent implements OnInit {
  playerCards: PlayerCard[] = [];
  loading = true;

  constructor(private api: ValorantApiService) {}

  ngOnInit(): void {
    this.api.getPlayerCards().subscribe({
      next: (data) => { this.playerCards = data.slice(0, 50); this.loading = false; },
      error: () => this.loading = false
    });
  }
}

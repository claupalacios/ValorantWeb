import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ValorantApiService } from '../../services/valorant-api.service';
import { Buddy } from '../../models/buddy.model';

@Component({
  selector: 'app-buddies-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatProgressSpinnerModule],
  templateUrl: './buddies-list.component.html',
  styleUrls: ['./buddies-list.component.css']
})
export class BuddiesListComponent implements OnInit {
  buddies: Buddy[] = [];
  loading = true;

  constructor(private api: ValorantApiService) {}

  ngOnInit(): void {
    this.api.getBuddies().subscribe({
      next: (data) => { this.buddies = data.slice(0, 50); this.loading = false; },
      error: () => this.loading = false
    });
  }
}

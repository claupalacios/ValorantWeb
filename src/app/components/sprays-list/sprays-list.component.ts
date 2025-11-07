import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ValorantApiService } from '../../services/valorant-api.service';
import { Spray } from '../../models/spray.model';

@Component({
  selector: 'app-sprays-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatProgressSpinnerModule],
  templateUrl: './sprays-list.component.html',
  styleUrls: ['./sprays-list.component.css']
})
export class SpraysListComponent implements OnInit {
  sprays: Spray[] = [];
  loading = true;

  constructor(private api: ValorantApiService) {}

  ngOnInit(): void {
    this.api.getSprays().subscribe({
      next: (data) => { this.sprays = data.slice(0, 50); this.loading = false; },
      error: () => this.loading = false
    });
  }
}

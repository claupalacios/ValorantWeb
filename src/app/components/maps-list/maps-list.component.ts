import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ValorantApiService } from '../../services/valorant-api.service';
import { Map } from '../../models/map.model';

@Component({
  selector: 'app-maps-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatProgressSpinnerModule],
  templateUrl: './maps-list.component.html',
  styleUrls: ['./maps-list.component.css']
})
export class MapsListComponent implements OnInit {
  maps: Map[] = [];
  loading = true;

  constructor(private api: ValorantApiService) {}

  ngOnInit(): void {
    this.api.getMaps().subscribe({
      next: (data) => { this.maps = data; this.loading = false; },
      error: () => this.loading = false
    });
  }
}

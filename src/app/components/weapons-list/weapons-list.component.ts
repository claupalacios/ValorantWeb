import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { ValorantApiService } from '../../services/valorant-api.service';
import { Weapon } from '../../models/weapon.model';

@Component({
  selector: 'app-weapons-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatProgressSpinnerModule, MatIconModule],
  templateUrl: './weapons-list.component.html',
  styleUrls: ['./weapons-list.component.css']
})
export class WeaponsListComponent implements OnInit {
  weapons: Weapon[] = [];
  loading = true;

  constructor(private api: ValorantApiService) {}

  ngOnInit(): void {
    this.api.getWeapons().subscribe({
      next: (data) => { this.weapons = data; this.loading = false; },
      error: () => this.loading = false
    });
  }
}

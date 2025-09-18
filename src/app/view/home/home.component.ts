import { Component, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HeaderComponent } from "../../template/header/header.component";

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: true,
  imports: [HeaderComponent]
})
export class HomeComponent implements AfterViewInit {

  private map!: any;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  async ngAfterViewInit(): Promise<void> {
    if (this.isBrowser) {
      const L = await import('leaflet'); // ✅ só carrega no browser

      this.map = L.map('map').setView([-23.5505, -46.6333], 13);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(this.map);

      this.addMarkers(L);

      setTimeout(() => {
        this.map.invalidateSize();
      }, 0);
    }
  }

  private addMarkers(L: any): void {
    const geradores: { name: string; coords: [number, number] }[] = [
      { name: 'Gerador 1', coords: [-23.5505, -46.6333] },
      { name: 'Gerador 2', coords: [-23.5605, -46.6400] },
      { name: 'Gerador 3', coords: [-23.5450, -46.6200] }
    ];

    geradores.forEach(g => {
      L.marker(g.coords)
        .addTo(this.map)
        .bindPopup(`<b>${g.name}</b>`);
    });
  }

}

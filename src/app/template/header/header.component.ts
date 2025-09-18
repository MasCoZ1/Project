import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from '@angular/router'; // para usar routerLink
import { MatIconModule } from '@angular/material/icon'; // para usar <i class="material-icons">

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  standalone: true,
  imports: [
    MatToolbarModule,
    RouterModule,
    MatIconModule
  ]
})
export class HeaderComponent { }

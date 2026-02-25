// import { Component } from '@angular/core';
// import { Navbar } from './navbar/navbar';
// import { RouterOutlet } from '@angular/router';
// import { Sidebar } from './sidebar/sidebar';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [Navbar, RouterOutlet, Sidebar],
//   template: `
//     <app-navbar></app-navbar>
//     <app-sidebar></app-sidebar>
//     <router-outlet></router-outlet>
//   `
// })
// export class App {}

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Sidebar } from './sidebar/sidebar';
import { CommonModule } from '@angular/common';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, Navbar, Sidebar, RouterOutlet,Footer],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  collapsed = false;  
  sidebarCollapsed = false;
  
  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }
}

import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

interface Notification {
  title: string;
  message: string;
  time: string;
  image?: string;
  icon?: string;
}

interface User {
  name: string;
  role: string;
  image: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {

  @Output() menuToggle = new EventEmitter<void>();

  constructor(private router: Router) {}

  // 🔥 Selected tab (no default highlight)
  selectedTab: string = '';

  // 🔥 Dynamic Category Switch
  switchCategory(category: string) {

    this.selectedTab = category;   // Highlight only when clicked

    const currentUrl = this.router.url;

    const parts = currentUrl.split('/');

    // URL example:
    // ['', 'dashboard', 'aggregates', 'oms', 'e-sales']

    const subPath = parts.slice(3).join('/'); 

    if (subPath) {
      this.router.navigate([`/dashboard/${category}/${subPath}`]);
    } else {
      this.router.navigate([`/dashboard/${category}`]);
    }
  }

  user: User = {
    name: 'Mr. Sathish',
    role: 'SUPER ADMIN',
    image: 'assets/images/faces/DP.jpg'
  };

  notifications: Notification[] = [
    {
      title: 'New Messages',
      message: 'Jane Sam sent you a message.',
      time: 'Now',
      image: 'assets/images/faces/1.jpg'
    },
    {
      title: 'Order Updates',
      message: 'Order #54321 shipped.',
      time: '2 hours ago',
      icon: 'bi bi-cart'
    }
  ];
}
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

interface MenuItem {
  label: string;
  icon?: string;
  route?: string;
  children?: MenuItem[];
  open?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class Sidebar implements OnChanges {

  @Input() collapsed = false;

  currentModule: 'aggregates' | 'bricks' = 'aggregates';

  menu: MenuItem[] = [];

  constructor(private router: Router) {

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.detectModule();
        this.buildMenu();
      });

    this.detectModule();
    this.buildMenu();
  }

  detectModule() {
    const url = this.router.url;

    if (url.includes('/bricks')) {
      this.currentModule = 'bricks';
    } else {
      this.currentModule = 'aggregates';
    }
  }

  buildMenu() {

    this.menu = [

      // ✅ FIXED DASHBOARD ROUTE
      {
        label: 'Dashboard',
        icon: 'bi bi-speedometer2',
        route: '/dashboard'
      },

      {
        label: 'OMS',
        icon: 'bi bi-cart',
        open: false,
        children: [
          {
            label: 'e-Sales',
            route: `/dashboard/${this.currentModule}/oms/e-sales`
          },
          {
            label: 'Sales',
            route: `/dashboard/${this.currentModule}/oms/sales`
          }
        ]
      },

      {
        label: 'Onboarding',
        icon: 'bi bi-person-plus',
        open: false,
        children: [
          {
            label: 'Partner Workbook',
            route: `/dashboard/${this.currentModule}/onboarding/partner-workbook`
          },
          {
            label: 'Branches',
            route: `/dashboard/${this.currentModule}/onboarding/branches`
          }
        ]
      },

      {
        label: 'Accounts',
        icon: 'bi bi-calculator',
        open: false,
        children: [
          { label: 'Cost Master', route: '/cost-master' },
          { label: 'Cancelled Orders', route: '/cancelled-orders' },
          { label: 'Bill of Supply', route: '/bill-of-supply' }
        ]
      },

      {
        label: 'Support',
        icon: 'bi bi-chat-dots',
        open: false,
        children: [
          { label: 'Customer Feedback', route: '/customer-feedback' },
          { label: 'Service Ticket', route: '/service-ticket' },
          {
             label:'Telecaller',route:`/dashboard/${this.currentModule}/support/telecaller`
          }
        ]
      },

      {
        label: 'Master',
        icon: 'bi bi-box',
        open: false,
        children: [
          { label: 'Master Settings', route: '/master-settings' },
          { label: 'Stock', route: '/stock' }
        ]
      },

      {
        label: 'Marketing',
        icon: 'bi bi-megaphone',
        route: '/marketing'
      },

      {
        label: 'Earnings',
        icon: 'bi bi-cash-stack',
        route: '/earnings'
      }

    ];
  }

  toggle(clickedItem: MenuItem) {
    this.menu.forEach(item => {
      if (item !== clickedItem) item.open = false;
    });

    clickedItem.open = !clickedItem.open;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['collapsed']?.currentValue === true) {
      this.menu.forEach(item => item.open = false);
    }
  }
}
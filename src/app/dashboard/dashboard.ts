import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from 'express';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './dashboard.html'
})
export class Dashboard {

  companies = 31876;

  summaryCards = [
    { title: 'Quantity Sold', value: 854, icon: 'ti ti-shopping-cart', bg: 'bg-primary' },
    { title: 'Net Banking', value: '31,876', icon: 'ti ti-users', bg: 'bg-primary1' },
    { title: 'UPI', value: '$34,241', icon: 'ti ti-currency-dollar', bg: 'bg-primary2' },
    { title: 'EPOD', value: '1,76,586', icon: 'ti ti-chart-bar', bg: 'bg-primary3' },
    { title: 'POD', value: '1,76,586', icon: 'ti ti-chart-bar', bg: 'bg-warning' }
  ];

  salesStats = [
    { label: 'Placed', value: '64,241', icon: 'ri-stack-line', bg: 'bg-primary-transparent' },
    { label: 'Confirmed', value: '1,543', icon: 'ri-rocket-line', bg: 'bg-primary1-transparent' },
    { label: 'Dispatched', value: '3,848', icon: 'ri-check-line', bg: 'bg-primary2-transparent' },
    { label: 'Delivered', value: '938', icon: 'ri-time-line', bg: 'bg-primary3-transparent' }
  ];

  directSales = [
    { label: 'Sales Volume', value: '596.8', icon: 'ri-bank-card-line' },
    { label: 'UPI', value: '200.00/2', icon: 'ri-paypal-line' },
    { label: 'EPOD', value: '0/0', icon: 'ri-visa-line' },
    { label: 'POD', value: '8160.00/2', icon: 'ri-apple-line' },
    { label: 'Credit', value: '48425.00/29', icon: 'ri-google-line' }
  ];
  selectedTab: string = 'aggregates';

  selectTab(tab: string) {
    this.selectedTab = tab;
  }

  

}
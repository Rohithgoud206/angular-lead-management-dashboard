import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dm-leads',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dm-leads.html',
  styleUrl: './dm-leads.css'
})
export class DMLeads {

  activeStatus:'PENDING'|'VALID'|'CLOSED'='PENDING';

  leads=[
    {name:'Kiran',status:'PENDING'},
    {name:'Rahul',status:'VALID'},
    {name:'Suresh',status:'CLOSED'}
  ];

  get pendingCount(){
    return this.leads.filter(l=>l.status==='PENDING').length;
  }

  get validCount(){
    return this.leads.filter(l=>l.status==='VALID').length;
  }

  get closedCount(){
    return this.leads.filter(l=>l.status==='CLOSED').length;
  }

  get tableData(){
    return this.leads.filter(
      l=>l.status===this.activeStatus
    );
  }

}
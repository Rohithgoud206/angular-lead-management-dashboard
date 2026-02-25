import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Smart } from '../smart/smart';
import { DMLeads } from '../dashboard/telecaller/dm-leads/dm-leads';

@Component({
  selector:'app-telecaller',
  standalone:true,
  imports:[CommonModule, Smart, DMLeads],
  templateUrl:'./telecaller.html',
  styleUrl:'./telecaller.css'
})
export class Telecaller {

  activeTab:'SMART'|'DM'='SMART';

}
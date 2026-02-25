import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-e-sales',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './e-sales.html',
  styleUrl: './e-sales.css'
})
export class ESales {

  moduleName: string = '';

  constructor(private route: ActivatedRoute) {
    this.moduleName = this.route.snapshot.paramMap.get('type') || '';
  }

}
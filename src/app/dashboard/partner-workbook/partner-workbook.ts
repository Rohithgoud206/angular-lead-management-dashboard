import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-partner-workbook',
  standalone: true,
  templateUrl: './partner-workbook.html',
  styleUrls: ['./partner-workbook.css']
})
export class PartnerWorkbook {

  moduleName = '';

  constructor(private route: ActivatedRoute) {
    const parent = this.route.snapshot.parent?.url[0]?.path;
    this.moduleName = parent === 'bricks' ? 'Bricks' : 'Aggregates';
  }

}
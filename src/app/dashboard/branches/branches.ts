import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-branches',
  standalone: true,
  templateUrl: './branches.html',
  styleUrls: ['./branches.css']
})
export class Branches {

  moduleName = '';

  constructor(private route: ActivatedRoute) {
    const parent = this.route.snapshot.parent?.url[0]?.path;
    this.moduleName = parent === 'bricks' ? 'Bricks' : 'Aggregates';
  }

}
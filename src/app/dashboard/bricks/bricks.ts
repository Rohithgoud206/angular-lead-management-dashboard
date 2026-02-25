import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';   

@Component({
  selector: 'app-bricks',
  standalone: true,
  imports: [CommonModule, RouterModule],   
  templateUrl: './bricks.html',
  styleUrls: ['./bricks.css']
})
export class Bricks {

}
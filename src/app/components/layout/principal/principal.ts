import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from '../menu/menu';
@Component({
  selector: 'app-principal', standalone: true, imports: [Menu, RouterOutlet],
  templateUrl: './principal.html', styleUrl: './principal.scss'
})
export class Principal {}

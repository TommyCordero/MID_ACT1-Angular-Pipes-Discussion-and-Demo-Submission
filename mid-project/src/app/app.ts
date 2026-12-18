import { Component } from '@angular/core';
import { PipesDemo } from './pipes-demo/pipes-demo';

@Component({
  selector: 'app-root',
  imports: [PipesDemo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
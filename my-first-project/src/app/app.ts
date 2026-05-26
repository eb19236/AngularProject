import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskComponent } from './task/task'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TaskComponent], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'my-first-project';
}
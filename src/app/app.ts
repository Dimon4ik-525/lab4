import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ExampleComponent} from './example-component/example-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ExampleComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('lab4');
}

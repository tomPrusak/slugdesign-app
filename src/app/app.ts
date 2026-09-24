import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopMenu } from './shared/top-menu/top-menu';

@Component({
  imports: [RouterOutlet, TopMenu],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('slugdesign-app');
}

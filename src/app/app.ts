import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopMenu } from './shared/top-menu/top-menu';
import { TranslatePipe } from './core/i18n/i18n.pipe';
@Component({
  imports: [RouterOutlet, TopMenu],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}

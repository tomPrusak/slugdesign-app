import { Component } from '@angular/core';
import { TranslatePipe } from '../../core/i18n/i18n.pipe';

@Component({
  imports: [TranslatePipe],

  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {}

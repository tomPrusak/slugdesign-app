import { Component } from '@angular/core';
import { TranslatePipe } from '../../core/i18n/i18n.pipe';
import { ContentText } from '../content-text/content-text';

@Component({
  imports: [ContentText],
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {}

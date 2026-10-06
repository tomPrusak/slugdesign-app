import { Component, input } from '@angular/core';
import { TranslatePipe } from '../../core/i18n/i18n.pipe';

@Component({
  imports: [TranslatePipe],
  selector: 'app-content-text',
  styleUrl: './content-text.css',
  templateUrl: './content-text.html',
})
export class ContentText {
  headerType = input<string>();
  headerText = input<string>('');
  subheaderText = input<string>('');
  button1Text = input<string>('');
  button2Text = input<string>('');
  contentText = input<string>('');
}

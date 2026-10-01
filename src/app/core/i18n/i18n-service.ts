import { Service, signal } from '@angular/core';
import i18next from 'i18next';

@Service()
export class I18nService {

  readonly language = signal(i18next.language);

  translate(key: string): string {
    return i18next.t(key);
  }

  async changeLanguage(language: string): Promise<void> {
    await i18next.changeLanguage(language);

    this.language.set(language);
  }


}

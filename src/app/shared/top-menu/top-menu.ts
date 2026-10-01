import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { catchError, of, shareReplay } from 'rxjs';
import { ImagesService } from '../../features/services/images-service';

@Component({
  imports: [AsyncPipe, RouterLink, RouterLinkActive],
  selector: 'app-top-menu',
  styleUrl: './top-menu.css',
  templateUrl: './top-menu.html',
})
export class TopMenu {
  private readonly imagesService = inject(ImagesService);
  readonly logoUrl$ = this.imagesService.getImageUrl('images/logos/sluglogo.png').pipe(
    catchError((error: unknown) => {
      console.error('Failed to load the logo from Firebase Storage.', error);
      return of('');
    }),
  );
  readonly images$ = this.imagesService.getAllImages('Images').pipe(
    catchError((error: unknown) => {
      console.error('Failed to load images from Firebase Storage.', error);
      return of([] as string[]);
    }),
    shareReplay({ bufferSize: 1, refCount: true }),
  );
}

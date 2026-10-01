import { Service } from '@angular/core';
import { ref, getDownloadURL, listAll } from 'firebase/storage';
import { storage } from '../../../../firebase';
import { forkJoin, from, Observable, of, switchMap } from 'rxjs';

@Service()
export class ImagesService {
  getImageUrl(path: string): Observable<string> {
    const imageRef = ref(storage, path);
    return from(getDownloadURL(imageRef));
  }

  getAllImages(path: string): Observable<string[]> {
    const folderRef = ref(storage, path);

    return from(listAll(folderRef)).pipe(
      switchMap((result) =>
        result.items.length > 0
          ? forkJoin(result.items.map((fileRef) => this.getImageUrl(fileRef.fullPath)))
          : of([]),
      ),
    );
  }
}

import { Service } from '@angular/core';
import { ref, getDownloadURL, listAll } from 'firebase/storage';
import { storage } from '../../../../firebase';
@Service()
export class ImagesService {
  async getImageUrl(path: string): Promise<string> {
    const imageRef = ref(storage, path);
    return getDownloadURL(imageRef);
  }
  async getAllImages(path: string): Promise<string[]> {
    const folderRef = ref(storage, path);

    const result = await listAll(folderRef);

    return Promise.all(result.items.map((fileRef) => getDownloadURL(fileRef)));
  }
}

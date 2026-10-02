export enum ImagePath {
  GalleryFolder = 'Images',
  SlugLogo = 'images/logos/sluglogo.png',
}

export const IMAGE_FILES = {
  sun: 'sun.png',
  sky: 'sky.jpg',
  responsiveMac: 'responsiveMac.png',
  repUnderWater: 'repUnderWater.png',
  repTriBlack: 'repTriBlack.png',
  repStoneKex: 'repStoneKex.png',
  repStone: 'repStone.png',
  repStalactics: 'repStalactics.png',
  repKex: 'repKex.png',
  repFloor: 'repFloor.jpg',
  repCaveStal: 'repCaveStal.png',
  repCaveMountain: 'repCaveMountain.png',
  polcutting: 'polcutting-300x150.jpg',
  land: 'land.png',
  kexSocial: 'kexSocial.png',
  kexSmartweb: 'kexSmartweb.png',
  kexPrint: 'kexPrint.png',
  kexOptimisation: 'kexOptimisation.png',
  kexMarketing: 'kexMarketing.png',
  kexEcommerce: 'kexEcommerce.png',
  kexContent: 'kexContent.png',
  kexBrand: 'kexBrand.png',
  imageNoise: 'img-noise-361x370.png',
  house: 'house.png',
  elBridge: 'elBridge.png',
  clouds: 'clouds.png',
  breenschool: 'breenschool-300x150.jpg',
  bottomOfficeRight: 'bottomOfficeRight.png',
  bottomOfficeLeft: 'bottomOfficeLeft.png',
  anRiver: 'anRiver.png',
  anCaveSigns: 'anCaveSigns.png',
  anBubleFire: 'anBubleFire.png',
  allosales: 'allosales-300x150.jpg',
  mountainFront: 'MountainFront.png',
  mountainBack: 'MountainBack.png',
} as const;

export type ImageFileName = (typeof IMAGE_FILES)[keyof typeof IMAGE_FILES];

// global use of images
export const IMAGE_GLOBAL = {
  bgNoise: 'bgNoise',
  repTriBlack: 'repTriBlack',
  repStone: 'repStone',
} as const;

export const IMAGE_TOP_BANNER = {
  sun: 'sun',
  sky: 'sky',
  house: 'house',
  clouds: 'clouds',
  mountainFront: 'mountainFront',
  mountainBack: 'mountainBack',
  land: 'land',
} as const;

export const IMAGE_HELLO = {
  responsiveMac: 'responsiveMac',
} as const;
export const IMAGE_TOGETHER = {
  bottomOfficeRight: 'bottomOfficeRight',
  bottomOfficeLeft: 'bottomOfficeLeft',
  repUnderWater: 'repUnderWater',
  repFloor: 'repFloor',
} as const;

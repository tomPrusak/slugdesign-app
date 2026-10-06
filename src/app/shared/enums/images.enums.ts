export enum ImagePath {
  GalleryFolder = 'Images',
  SlugLogo = 'images/logos/sluglogo.png',
}

export const IMAGE_FILES = {
  sun: 'sun',
  sky: 'sky',
  responsiveMac: 'responsiveMac',
  repUnderWater: 'repUnderWate',
  repTriBlack: 'repTriBlack',
  repStoneKex: 'repStoneKex',
  repStone: 'repStone',
  repStalactics: 'repStalactics',
  repKex: 'repKex',
  repFloor: 'repFloor',
  repCaveStal: 'repCaveStal',
  repCaveMountain: 'repCaveMountain',
  polcutting: 'polcutting',
  land: 'land.png',
  kexSocial: 'kexSocial.png',
  kexSmartweb: 'kexSmartweb',
  kexPrint: 'kexPrint',
  kexOptimisation: 'kexOptimisation',
  kexMarketing: 'kexMarketing',
  kexEcommerce: 'kexEcommerce',
  kexContent: 'kexContent',
  kexBrand: 'kexBrand',
  imageNoise: 'img-noise',
  house: 'house.png',
  elBridge: 'elBridge',
  clouds: 'clouds.png',
  breenschool: 'breenschool',
  bottomOfficeRight: 'bottomOfficeRight',
  bottomOfficeLeft: 'bottomOfficeLeft',
  anRiver: 'anRiver',
  anCaveSigns: 'anCaveSigns',
  anBubleFire: 'anBubleFire',
  allosales: 'allosales',
  mountainFront: 'MountainFront',
  mountainBack: 'MountainBack',
} as const;

export type ImageFileName = (typeof IMAGE_FILES)[keyof typeof IMAGE_FILES];

// global use of images
export const IMAGE_GLOBAL = {
  bgNoise: 'bgNoise',
  repTriBlack: 'repTriBlack',
  repStone: 'repStone',
  repStalactics: 'repStalactics',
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

export const IMAGE_DESIGN = {
  anRiver: 'anRiver',
  anBubleFire: 'anBubleFire',
  polcutting: 'polcutting',
  allosales: 'allosales',
  breenschool: 'breenschool',
} as const;

export const IMAGE_TEAM = {
  anCaveSigns: 'anCaveSigns',
  elBridge: 'elBridge',
  repCaveStal: 'repCaveStal',
  repCaveMountain: 'repCaveMountain',
  repKex: 'repKex',
} as const;

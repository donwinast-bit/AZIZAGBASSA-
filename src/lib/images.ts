import { ImageKey } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_sanctuary_1798077953980.jpg';

export const TIP_IMAGES: Record<Exclude<ImageKey, 'none'>, string> = {
  purification: '/src/assets/images/tip_purification_1798077953590.jpg',
  paix: '/src/assets/images/tip_paix_1798077954887.jpg',
  protection: '/src/assets/images/tip_protection_1798077955198.jpg',
  prosperite: '/src/assets/images/tip_prosperite_1798077955676.jpg',
};

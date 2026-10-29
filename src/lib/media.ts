import variants from '../data/image-variants.json';
type DeliveryImage = { src:string; srcset:string; width:number; height:number };
type ImageRole = 'cards' | 'badges' | 'houses';
const images = variants as Record<ImageRole, Record<string,DeliveryImage>>;
export const optimizedImage = (source:string, role:ImageRole) => images[role][source];
export function responsiveImage(source:string, role:ImageRole, sizes:string) {
 const image=optimizedImage(source,role);
 return image?{src:image.src,srcset:image.srcset,sizes}:{src:source};
}

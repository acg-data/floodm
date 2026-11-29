import variants from '../data/image-variants.json';
type DeliveryImage = { src:string; srcset:string; width:number; height:number };
type ImageRole = 'cards' | 'badges' | 'houses' | 'brand' | 'photos';
const images = variants as Record<ImageRole, Record<string,DeliveryImage>>;
export const optimizedImage = (source:string, role:ImageRole) => images[role][source];
export function responsiveImage(source:string, role:ImageRole, sizes:string) {
 const image=optimizedImage(source,role);
 return image?{src:image.src,srcset:image.srcset,sizes}:{src:source};
}

/** Attributes for a project photograph: smaller files where they exist, the original otherwise. */
export function photoImage(source:string, sizes:string) {
 const image=optimizedImage(source,'photos');
 return image?{src:image.src,srcset:image.srcset,sizes}:{src:source};
}
/** The header and footer logo, drawn 260px wide. */
export const logoImage = () => {
 const source='/assets/brand/flood-mitigators-logo.png',image=optimizedImage(source,'brand');
 return image?{src:image.src,srcset:image.srcset,sizes:'260px',width:image.width,height:image.height}:{src:source,width:1919,height:641};
};

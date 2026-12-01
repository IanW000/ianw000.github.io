import type { GallerySource } from '../components/gallery/galleryTypes';
import artwork1 from '../assets/gallery-check/gradient-mesh-pepper.webp';
import artwork2 from '../assets/gallery-check/caridrop.webp';
import artwork3 from '../assets/gallery-check/railway-photograph.webp';
import artwork4 from '../assets/gallery-check/procedural-modern-art.webp';
import artwork5 from '../assets/gallery-check/traffic-jam.webp';
import artwork6 from '../assets/gallery-check/mobile-app-wireframe.webp';
import artwork7 from '../assets/gallery-check/mobile-app-mockup.webp';
import artwork8 from '../assets/gallery-check/ui-wireframe-overview.webp';
import artwork9 from '../assets/gallery-check/dreadarmilla-level-2.webp';
import artwork10 from '../assets/gallery-check/dreadarmilla-loading.webp';

export const galleryArtwork = [
  { id: "gradient-mesh-pepper", image: artwork1, title: "Gradient Mesh Pepper", alt: "A golden bell pepper with a green stem on a transparent background." },
  { id: "caridrop", image: artwork2, title: "Cairdrop", alt: "Cairdrop website header with a balloon logo and the slogan Dropping Happiness Your Way.", displayFormat: "png" },
  { id: "railway-photograph", image: artwork3, title: "Photography", alt: "Railway tracks curve through a wooded valley in autumn." },
  { id: "procedural-modern-art", image: artwork4, title: "Procedural Modern Art", alt: "A grayscale composition of layered geometric blocks." },
  { id: "traffic-jam", image: artwork5, title: "Traffic Jam", alt: "An isometric intersection surrounded by streets, trees, and buildings." },
  { id: "mobile-app-wireframe", image: artwork6, title: "Mobile App Wireframe", alt: "Two phone screens show separate Customer and Deliverer sign-in flows.", displayFormat: "png" },
  { id: "mobile-app-mockup", image: artwork7, title: "Mobile App Wireframe Mockup", alt: "A person holds a phone with a mobile app mockup beside a laptop." },
  { id: "ui-wireframe-overview", image: artwork8, title: "EasyLife UI Overview", alt: "A board of mobile screen layouts and interface states arranged in groups.", displayFormat: "png", displayLongEdge: 2880 },
  { id: "dreadarmilla-level-2", image: artwork9, title: "DreadArmilla Level 2", alt: "A green beam crosses a rocky mountain landscape at sunset." },
  { id: "dreadarmilla-loading", image: artwork10, title: "DreadArmilla Loading Page", alt: "A white loading message and progress bar on a black screen.", displayFormat: "png" },
] satisfies readonly GallerySource[];

import type { GallerySource } from '../components/gallery/galleryTypes';
import artwork1 from '../assets/home/dmsa-design-campaign.webp';
import artwork2 from '../assets/home/projjam-2021.webp';
import artwork3 from '../assets/home/dmsa-game-night-2.webp';
import artwork4 from '../assets/home/dmsa-workshop.webp';
import artwork5 from '../assets/home/dmsa-game-night-1.webp';
import artwork6 from '../assets/home/dmsa-workshop-poster.webp';
import artwork7 from '../assets/home/commercial-poster-6.webp';
import artwork8 from '../assets/home/commercial-poster-2.webp';
import artwork9 from '../assets/home/commercial-poster-1.webp';
import artwork10 from '../assets/home/creative-resume-2018.webp';
import artwork11 from '../assets/home/dmsa-logo-2021.webp';
import artwork12 from '../assets/home/business-brand-brochure-2.webp';
import artwork13 from '../assets/home/business-brand-brochure-3.webp';
import artwork14 from '../assets/home/business-brand-brochure-1.webp';
import artwork15 from '../assets/home/business-brochure-1.webp';

export const homeArtwork = [
  { id: 'dmsa-design-campaign', image: artwork1, title: "DMSA Design Campaign Poster1.png",
    alt: "Blue and white Digital Media Design Competition poster.", displayFormat: 'png', displayLongEdge: 2560 },
  { id: 'projjam-2021', image: artwork2, title: "Projjam 2021.png",
    alt: "Yellow Projjam 2021 event poster with a pixel-art logo." },
  { id: 'dmsa-game-night-2', image: artwork3, title: "DMSA Game Night Event Poster2.png",
    alt: "Game Night 2021 poster with a neon game controller.", displayFormat: 'png', displayLongEdge: 2560 },
  { id: 'dmsa-workshop', image: artwork4, title: "DMSA Workshop.png",
    alt: "Pink DMSA workshops poster with a registration QR code.", displayFormat: 'png', displayLongEdge: 2560 },
  { id: 'dmsa-game-night-1', image: artwork5, title: "DMSA Game Night Event Poster1.png",
    alt: "DMSA Game Night 2021 poster with a game controller on a starry background.", displayFormat: 'png', displayLongEdge: 2560 },
  { id: 'dmsa-workshop-poster', image: artwork6, title: "DMSA Workshop Poster.jpg",
    alt: "Blender and Processing workshop poster.", displayFormat: 'png', displayLongEdge: 2560 },
  { id: 'commercial-poster-6', image: artwork7, title: "Commercial Poster6.png",
    alt: "Tall white commercial event poster with blue and red typography.", displayFormat: 'png', displayLongEdge: 2560 },
  { id: 'commercial-poster-2', image: artwork8, title: "Commercial Poster2.png",
    alt: "Beige commercial poster with golden foliage and Chinese lettering.", displayFormat: 'png', displayLongEdge: 2560 },
  { id: 'commercial-poster-1', image: artwork9, title: "Commercial Poster1.png",
    alt: "Commercial poster with a green folding fan, ink illustration and Chinese lettering.", displayFormat: 'png', displayLongEdge: 2560 },
  { id: 'creative-resume-2018', image: artwork10, title: "Creative Resume 2018.png",
    alt: "Ian Wang’s 2018 graphic résumé in a geometric layout.", displayFormat: 'png', displayLongEdge: 2560 },
  { id: 'dmsa-logo-2021', image: artwork11, title: "DMSA Logo 2021.png",
    alt: "Eight variations of the Digital Media YorkU logo.", displayFormat: 'png', displayLongEdge: 2560 },
  { id: 'business-brand-brochure-2', image: artwork12, title: "Business Brand Brochure2.png",
    alt: "An open brand brochure on an aqua background." },
  { id: 'business-brand-brochure-3', image: artwork13, title: "Business Brand Brochure3.png",
    alt: "An open brochure with a runner pictured on the right page." },
  { id: 'business-brand-brochure-1', image: artwork14, title: "Business Brand Brochure1.png",
    alt: "A closed illustrated brand brochure on an aqua background." },
  { id: 'business-brochure-1', image: artwork15, title: "Business Brochure1.png",
    alt: "An exhibition design board with the 2020 brochure and its component layouts.", displayFormat: 'png', displayLongEdge: 2560 },
] satisfies readonly GallerySource[];

import type { ImageMetadata } from 'astro';
import feature1 from '../assets/home/dreadarmilla-feature.webp';
import feature2 from '../assets/home/tigercat-feature.jpg';
import preview1 from '../assets/home/neon-flash-preview.jpg';
import preview2 from '../assets/home/traffic-jam-preview.webp';
import preview3 from '../assets/home/neon-break-preview.jpg';
import preview4 from '../assets/home/dummy-insomnia-preview.webp';

interface FeaturedProject {
  title: string;
  year: string;
  category: string;
  href: string;
  image: ImageMetadata;
  alt: string;
  thumbnailCrop?: {
    position: string;
    widths: number[];
    sizes: string;
    radius: number;
  };
}

export interface HomeProject {
  id: string;
  number: string;
  title: string;
  genre: string;
  role: string;
  quote?: string;
  paragraphs: readonly string[];
  href: string;
  image: ImageMetadata;
  alt: string;
  crop: string;
  previewTop: number;
  previewBottom: number;
  genreCenter: number;
  detailHeight: number;
  ruleTop?: number;
  roleGap: number;
  copyGap: number;
  actionGap: number;
  titleArrowGap: number;
  textWidth: number;
  lineHeight: number;
}

export const featuredProjects = [
  { title: 'DreadArmilla', year: '2022', category: 'Recommended', href: 'https://www.ianwang.info/dreadarmilla',
    image: feature1, alt: "DreadArmilla logo over a metallic interior." },
  { title: 'Tigercat Simulator', year: '2025', category: 'Latest Work', href: 'https://www.ianwang.info/tigercat-simulator',
    image: feature2, alt: "Tigercat virtual operator training simulator.",
    thumbnailCrop: {
      // Wix crops 18px from the source left edge. Cap the offset as the tile narrows.
      position: 'max(11.2%, -5.475px) center',
      widths: [276, 390, 780, 920],
      sizes: '(min-width: 768px) 390px, max(276px, 50vw)',
      radius: 10,
    } },
] satisfies readonly FeaturedProject[];

export const homeProjects: readonly HomeProject[] = [
  {
    id: 'neon-flash', number: '01', title: 'Neon Flash', genre: "SCI-FI ACTION ROLE-PLAYING",
    role: 'Solo-dev', quote: "“I was able to live as my own person, if only in passing.”",
    paragraphs: [
      "Neon Flash is a 3D action sci-fi rpg game set in the megalopolis of Night City, where you play as a feminine cyborg AZ who was raised up by a syndicate corporation \"Rinne\" and trained for the sole purpose -- carried out assassinations under their program.",
      "The game begins with AZ executing a murder mission while she accidentally found the organization fixer who assigned her the mission betrayed her and intended to kill AZ and her mission target Mori simultaneously. AZ was wrapped up in a do-or-die fight between her and Rinne. She decided to protect Mori while finding and consuming those related to the conspiracy in order to uncover the truth...",
    ],
    href: 'https://www.ianwang.info/neon-flash', image: preview1, alt: "Neon Flash logo and a character amid the neon lights of Night City.",
    crop: '50% 50%', previewTop: 0, previewBottom: 0,
    genreCenter: 322.5, detailHeight: 606, ruleTop: 606, roleGap: 41, copyGap: 47, actionGap: 38,
    titleArrowGap: 70, textWidth: 728, lineHeight: 21,
  },
  {
    id: 'traffic-jam', number: '02', title: 'Traffic Jam', genre: "CHAOTIC  CROSSING GUARD",
    role: 'Director, Lead Programmer', quote: "“Do your darndest and you will get promoted in no time!”",
    paragraphs: [
      "Traffic Jam is a chaotic couch co-op crossing guard game. As a crossing guard, you will have to act fast to clear various obstacles that might clog up your crosswalk. Hastily manage your pedestrians before they take matters into their own hands!",
    ],
    href: 'https://www.ianwang.info/traffic-jam', image: preview2, alt: "Traffic Jam logo on a yellow pattern of cars and crossing signs.",
    crop: '0% 50%', previewTop: 41, previewBottom: 0,
    genreCenter: 320.5, detailHeight: 533, ruleTop: 495, roleGap: 41, copyGap: 47, actionGap: 48,
    titleArrowGap: 65, textWidth: 728, lineHeight: 21,
  },
  {
    id: 'neon-break', number: '03', title: 'Neon Break', genre: "HACK AND SLASH",
    role: 'UI Designer, UI Programmer',
    paragraphs: [
      "Neon Break is an action hack and slash game where players battle to reach the highest score in defeating as many incoming waves of enemies as possible!",
    ],
    href: 'https://www.ianwang.info/neon-break', image: preview3, alt: "Neon Break logo above a figure in a neon wireframe city.",
    crop: '50% 0%', previewTop: 0, previewBottom: 1,
    genreCenter: 263.5, detailHeight: 537, ruleTop: 465, roleGap: 38, copyGap: 55, actionGap: 43,
    titleArrowGap: 53, textWidth: 720, lineHeight: 24,
  },
  {
    id: 'dummy-insomnia', number: '04', title: 'Dummy Insomnia', genre: "STEALTH HORROR",
    role: 'UI Designer, UI Programmer, Environment Artist',
    paragraphs: [
      "Dummy Insomnia is a third-person sneaking horror game, where you as the player are trying to escape from a facility that you found yourself spawn in. You play as a mannequin that came to life and are trying to find out what exactly happened to you. Use your new body as a way to blend in and avoid the guards from seeing or hearing you!!",
    ],
    href: 'https://www.ianwang.info/dummy-insomnia', image: preview4, alt: "Dummy Insomnia title over a dim industrial corridor.",
    crop: '50% 0%', previewTop: 0, previewBottom: 0,
    genreCenter: 276.5, detailHeight: 528, roleGap: 60, copyGap: 70, actionGap: 61,
    titleArrowGap: 44, textWidth: 712, lineHeight: 24,
  },
];

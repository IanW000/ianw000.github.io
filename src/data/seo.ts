import type { ImageMetadata } from 'astro';
import { professionalGames, sideGames } from './gameListing';
import { projectPath, projects, type ProjectId } from './projects/registry';

interface Metadata {
  title: string;
  description: string;
}

type MainPath = '/' | '/game/' | '/graphic/' | '/ui-ux/' | '/about/';

export interface PageMetadata extends Metadata {
  type: 'website' | 'profile';
  preview?: ImageMetadata;
  imageAlt?: string;
}

export const siteName = 'Ian Wang';
export const professionalTitle = 'Game Developer & Software Developer';
export const linkedinUrl = 'https://www.linkedin.com/in/ianwang8585/';
export const defaultPreview = {
  src: '/images/social/portfolio-preview.jpg',
  width: 1200,
  height: 630,
  alt: 'Ian Wang, Game Developer & Software Developer, over a neon-lit cityscape.',
};

const mainMetadata = {
  '/': {
    title: `${siteName} | ${professionalTitle}`,
    description: "Explore Ian Wang's portfolio of game development, software development, industrial simulation, technical art, and interactive experiences using Unity, Unreal Engine, C#, and C++.",
  },
  '/game/': {
    title: 'Game Development Portfolio | Ian Wang',
    description: 'Browse Ian Wang’s professional and independent work in gameplay programming, industrial simulation, and game design.',
  },
  '/graphic/': {
    title: 'Graphic Design & Technical Art | Ian Wang',
    description: 'Explore Ian Wang’s graphic design portfolio, including commercial artwork, photography, 3D animation, procedural art, and web design.',
  },
  '/ui-ux/': {
    title: 'Mobile App & Game UI/UX Design | Ian Wang',
    description: 'See Ian Wang’s EasyLife and Best Taste mobile app presentations and a gallery of game interfaces, wireframes, and mockups.',
  },
  '/about/': {
    title: 'About & Contact | Ian Wang',
    description: 'Learn about Ian Wang’s education, professional experience, and project skills in game and software development, and find contact information.',
  },
} satisfies Record<MainPath, Metadata>;

const projectMetadata = {
  other: {
    description: 'Explore four smaller projects by Ian Wang, from a C++ Bomberman-style game and Unreal multiplayer Pong to Unity VR and a 2D puzzle game.',
    imageAlt: 'Illustration of a laptop displaying code beside a game controller.',
  },
  'tigercat-simulator': {
    description: 'See Ian Wang’s software development work on the Tigercat Forestry Simulator, an operator-training platform built with Unity and Vortex Studio.',
    imageAlt: 'Tigercat training simulator with forestry machinery on the display and an operator at the controls.',
  },
  scotty: {
    description: 'Explore Ian Wang’s Unity gameplay programming for Scotty, including quests, player input, locomotion, and camera controls.',
    imageAlt: 'Scotty, a black dog, in a colorful landscape with an oversized bone.',
  },
  'neon-flash': {
    description: 'Follow Ian Wang’s solo development of Neon Flash in Unreal Engine 5 through gameplay demos, screenshots, and a development task list.',
    imageAlt: 'Neon Flash logo beside an armored figure on a neon-lit street.',
  },
  dreadarmilla: {
    description: 'Explore DreadArmilla, Ian Wang’s solo Unity game about surviving an insect invasion, with gameplay videos, screenshots, and development notes.',
    imageAlt: 'DreadArmilla emblem and title against a dense network of industrial pipes.',
  },
  'neon-break': {
    description: 'See Ian Wang’s interface art and programming for Neon Break, with gameplay footage and screenshots of the neon-styled game.',
    imageAlt: 'Glowing figure in a cyan wireframe city beneath the Neon Break title.',
  },
  'dummy-insomnia': {
    description: 'Explore Ian Wang’s UI art, UI programming, and environment art for Dummy Insomnia through gameplay footage and project screenshots.',
    imageAlt: 'Dummy Insomnia title above a shadowy corridor with a figure on the floor.',
  },
  'toy-mania': {
    description: 'See Ian Wang’s UI art, UI programming, and 2D art for Toy Mania, alongside the game’s development notes, video, and screenshots.',
    imageAlt: 'Toy Mania title spelled in blocks above a teddy bear in a decorated room.',
  },
  'traffic-jam': {
    description: 'Explore Traffic Jam, a Unity game directed and lead-programmed by Ian Wang, with its development notes, demos, and screenshots.',
    imageAlt: 'Traffic Jam title against a yellow pattern of pedestrians, cars, and road signs.',
  },
  'yell-out-for-survival': {
    description: 'See Ian Wang’s direction, programming, level design, and art for Yell Out For Survival, with its gameplay video and development breakdown.',
    imageAlt: 'Yell Out For Survival title above three panels of different game creatures.',
  },
} satisfies Record<ProjectId, { description: string; imageAlt: string }>;

const gameListings = [...professionalGames, ...sideGames];
export const publicMetadata = new Map<string, PageMetadata>([
  ...Object.entries(mainMetadata).map(([path, metadata]) => [path, {
    ...metadata, type: path === '/about/' ? 'profile' : 'website',
  }] as const),
  ...projects.map(([id, name]) => {
    const { description, imageAlt } = projectMetadata[id];
    const preview = gameListings.find((entry) => entry.id === id)?.artwork;
    return [projectPath(id), {
      title: `${name} | Ian Wang`, description, type: 'website', preview, imageAlt,
    }] as const;
  }),
]);

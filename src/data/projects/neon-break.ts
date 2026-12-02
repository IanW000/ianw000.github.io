import type { GallerySource } from '../../components/gallery/galleryTypes';
import artwork1 from '../../assets/milestone-6/p06-animation-01.webp';
import artwork2 from '../../assets/milestone-6/p06-animation-02.webp';
import artwork3 from '../../assets/milestone-6/p06-animation-03.webp';
import artwork4 from '../../assets/milestone-6/p06-image-01.webp';
import artwork5 from '../../assets/milestone-5/ux-g-10.webp';
import artwork6 from '../../assets/milestone-6/p06-image-03.webp';
import artwork7 from '../../assets/milestone-5/ux-g-11.webp';
import artwork8 from '../../assets/milestone-5/ux-g-12.webp';
import artwork9 from '../../assets/milestone-5/ux-g-13.webp';
import artwork10 from '../../assets/milestone-6/p06-image-07.webp';

export const overview = [
  {
    label: "ROLE",
    lines: [
      "UI Artist, UI Programmer"
    ]
  },
  {
    label: "BRIEF DESCRIPTION",
    lines: [
      "Neon Break is an action hack and slash game where players battle to reach the highest score in defeating as many incoming waves of enemies as possible!"
    ]
  },
  {
    label: "Done List",
    lines: [
      "Creating visuals for Title Card & UI (including Main menu/ Options Menu/Pause menu/Win screen/Fail screen/Volume screen/Level Selecting Page/ Combat Screen[HP Bar, Energy Bar, Ultimate Attack button, Dash Button, Score System, Wave System])",
      "Coding UI structure/logic",
      "UI assets implementation",
      "Creating UI sound effects & animation for general menus",
      "Coding Score/ Combo/ HP/ Energy/ Dash/ Wave/ Ultimate Attack Cooldown systems",
      "Attaching VFX to Energy Bar",
      "Creating UI animation for combat screen UI for enhancing hit response and overall game feeling"
    ],
    list: "ordered"
  }
] as const;

export const metadata = [
  {
    label: "LINK",
    lines: [
      "https://avanic-insanity.itch.io/neon-break"
    ],
    href: "https://avanic-insanity.itch.io/neon-break"
  },
  {
    label: "GENRE",
    lines: [
      "3D Action Battle, Hack and Slash"
    ]
  },
  {
    label: "PLATFORM",
    lines: [
      "PC"
    ]
  },
  {
    label: "DEVELOPMENT TEAM SIZE",
    lines: [
      "5"
    ]
  },
  {
    label: "DEVELOPMENT DURATION",
    lines: [
      "6 Weeks"
    ]
  }
] as const;

export const videos = [
  { id: 'aTfgXNHmhX8', title: "Neon Break gameplay" },
];

export const screenshots: readonly GallerySource[] = [
  { id: "p06-animation-01", image: artwork1, title: "Neon Break Opening", alt: "Neon Break Opening.gif", animation: { kind: 'mp4', src: '/videos/milestone-6/p06-animation-01.mp4' } },
  { id: "p06-animation-02", image: artwork2, title: "Neon Break Battle Gif", alt: "Neon Break Battle Gif.gif", animation: { kind: 'mp4', src: '/videos/milestone-6/p06-animation-02.mp4' } },
  { id: "p06-animation-03", image: artwork3, title: "Neon Break Ult Attack GIF", alt: "Neon Break Ult Attack GIF.gif", animation: { kind: 'mp4', src: '/videos/milestone-6/p06-animation-03.mp4' } },
  { id: "p06-image-01", image: artwork4, title: "Early-time Cover Page", alt: "NNsFXT.jpg" },
  { id: "p06-image-02", image: artwork5, title: "Neon Break Screenshot1 Main Menu", alt: "Neon Break Screenshot1 Main Menu.png" },
  { id: "p06-image-03", image: artwork6, title: "Neon Break Screenshot2 Setting Menu", alt: "Neon Break Screenshot2 Setting Menu.png" },
  { id: "p06-image-04", image: artwork7, title: "Neon Break Screenshot3 Sound Page", alt: "Neon Break Screenshot3 Sound Page.png" },
  { id: "p06-image-05", image: artwork8, title: "Neon Break Screenshot4 Controls Page", alt: "Neon Break Screenshot4 Controls Page.png" },
  { id: "p06-image-06", image: artwork9, title: "Neon Break Screenshot5 In-game UI", alt: "Neon Break Screenshot6 Battle UI.png" },
  { id: "p06-image-07", image: artwork10, title: "Early-time Battle Screenshot", alt: "x5ci_y.jpg" },
];

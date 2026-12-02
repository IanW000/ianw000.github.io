import type { GallerySource } from '../../components/gallery/galleryTypes';
import artwork1 from '../../assets/milestone-6/p08-animation-01.webp';
import artwork2 from '../../assets/milestone-6/p08-animation-02.webp';
import artwork3 from '../../assets/milestone-6/p08-animation-03.webp';
import artwork4 from '../../assets/milestone-6/p08-image-01.webp';
import artwork5 from '../../assets/milestone-6/p08-image-02.webp';

export const overview = [
  {
    label: "ROLE",
    lines: [
      "UI Artist, UI Programmer, 2D Artist"
    ]
  },
  {
    label: "BRIEF DESCRIPTION",
    lines: [
      "In Toy Mania your objective is to make the ball reach the goal boat using various intricate component placements. Use your arsenal on the right to drag and drop the components onto your screen and find ways to get the ball in!!"
    ]
  },
  {
    label: "Done List",
    lines: [
      "Creating visuals for Title Card & UI (including Main menu/ Options Menu/Pause menu/Win screen/Fail screen/Volume screen/Level Selecting Page/Item box/Item placing screen)",
      "Coding UI structure/logic",
      "UI assets implementation",
      "Creating UI sound effects & animation",
      "Helping out with level design"
    ],
    list: "ordered"
  }
] as const;

export const metadata = [
  {
    label: "LINK",
    lines: [
      "https://avanic-insanity.itch.io/toy-mania"
    ],
    href: "https://avanic-insanity.itch.io/toy-mania"
  },
  {
    label: "GENRE",
    lines: [
      "Puzzle"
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
      "3 Weeks"
    ]
  }
] as const;

export const videos = [
  { id: 'rDxqJJxJcxc', title: "Toy Mania gameplay" },
];

export const screenshots: readonly GallerySource[] = [
  { id: "p08-animation-01", image: artwork1, title: "Toy Mania Placing Objects & Tool Box UI.gif", alt: "Toy Mania Placing Objects & Tool Box UI.gif", animation: { kind: 'mp4', src: '/videos/milestone-6/p08-animation-01.mp4' } },
  { id: "p08-animation-02", image: artwork2, title: "Level2.gif", alt: "Level2.gif", animation: { kind: 'mp4', src: '/videos/milestone-6/p08-animation-02.mp4' } },
  { id: "p08-animation-03", image: artwork3, title: "Level3.gif", alt: "Level3.gif", animation: { kind: 'mp4', src: '/videos/milestone-6/p08-animation-03.mp4' } },
  { id: "p08-image-01", image: artwork4, title: "Toy Mania 2D Background Art.png", alt: "Toy Mania 2D Background Art.png" },
  { id: "p08-image-02", image: artwork5, title: "Toy Mania Word Blocks.png", alt: "Toy Mania Word Blocks.png" },
];

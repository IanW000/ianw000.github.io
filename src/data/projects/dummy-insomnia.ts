import type { GallerySource } from '../../components/gallery/galleryTypes';
import artwork1 from '../../assets/milestone-6/p07-animation-01.webp';
import artwork2 from '../../assets/milestone-6/p07-animation-02.webp';
import artwork3 from '../../assets/milestone-5/ux-g-14.webp';
import artwork4 from '../../assets/milestone-6/p07-image-02.webp';
import artwork5 from '../../assets/milestone-6/p07-image-03.webp';
import artwork6 from '../../assets/milestone-6/p07-image-04.webp';
import artwork7 from '../../assets/milestone-6/p07-image-05.webp';

export const overview = [
  {
    label: "ROLE",
    lines: [
      "UI Artist, UI Programmer, Environment Artist"
    ]
  },
  {
    label: "BRIEF DESCRIPTION",
    lines: [
      "Dummy Insomnia is a third-person sneaking horror game, where you as the player are trying to escape from a facility that you found yourself spawn in. You play as a mannequin that came to life and are trying to find out what exactly happened to you. Use your new body as a way to blend in and avoid the guards from seeing or hearing you!!"
    ]
  },
  {
    label: "Done List",
    lines: [
      "Creating visuals for Title Card & UI (including Main menu/Options Menu/Pause menu/Win screen/Dead screen/Volume screen/Indicator/Enemy suspicious & alert)",
      "Coding UI structure/logic",
      "UI assets implementation",
      "Creating UI sound effects & animation",
      "Implementing, texturing, and placing 3D environment assets."
    ],
    list: "ordered"
  }
] as const;

export const metadata = [
  {
    label: "LINK",
    lines: [
      "https://avanic-insanity.itch.io/dummy-insomnia"
    ],
    href: "https://avanic-insanity.itch.io/dummy-insomnia"
  },
  {
    label: "GENRE",
    lines: [
      "3D STEALTH, HORROR"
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
  { id: 'Q2oCWBzJa80', title: "Dummy Insomnia gameplay" },
];

export const screenshots: readonly GallerySource[] = [
  { id: "p07-animation-01", image: artwork1, title: "Dummy Insomnia Opening Real-time Rendered CameraWork", alt: "Dummy Insomnia Opening Real-time render animation.gif", animation: { kind: 'mp4', src: '/videos/milestone-6/p07-animation-01.mp4' } },
  { id: "p07-animation-02", image: artwork2, title: "Dummy Insomnia Player Animation.gif", alt: "Dummy Insomnia Player Animation.gif", animation: { kind: 'mp4', src: '/videos/milestone-6/p07-animation-02.mp4' } },
  { id: "p07-image-01", image: artwork3, title: "Dummy Insomnia Screenshot1 Main Menu", alt: "Dummy Insomnia Screenshot1 Main Menu.png" },
  { id: "p07-image-02", image: artwork4, title: "Dummy Insomnia Screenshot2 Opening", alt: "Dummy Insomnia Screenshot2 Opening.jpg" },
  { id: "p07-image-03", image: artwork5, title: "Dummy Insomnia Screenshot3 Opening", alt: "Dummy Insomnia Screenshot3 Opening.jpg" },
  { id: "p07-image-04", image: artwork6, title: "Dummy Insomnia Screenshot4 Indicator", alt: "Dummy Insomnia Screenshot4 Indicator.png" },
  { id: "p07-image-05", image: artwork7, title: "Dummy Insomnia Screenshot5 gameplay", alt: "Dummy Insomnia Screenshot5.png" },
];

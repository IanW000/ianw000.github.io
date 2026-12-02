import type { GallerySource } from '../../components/gallery/galleryTypes';
import artwork1 from '../../assets/milestone-6/p09-image-01.webp';
import artwork2 from '../../assets/milestone-6/p09-image-02.webp';
import artwork3 from '../../assets/milestone-6/p09-image-03.webp';
import artwork4 from '../../assets/gallery-check/traffic-jam.webp';
import artwork5 from '../../assets/milestone-6/p09-image-05.webp';
import artwork6 from '../../assets/milestone-6/p09-image-06.webp';
import artwork7 from '../../assets/milestone-6/p09-image-07.webp';
import artwork8 from '../../assets/milestone-6/p09-video-poster-01.webp';
import artwork9 from '../../assets/milestone-6/p09-video-poster-02.webp';

export const overview = [
  {
    label: "ROLE",
    lines: [
      "Lead Programmer, Director"
    ]
  },
  {
    label: "BRIEF DESCRIPTION",
    lines: [
      "“Do your darndest and you will get promoted in no time!”",
      "Traffic Jam is a chaotic couch co-op crossing guard game. As a crossing guard, you will have to act fast to clear various obstacles that might clog up your crosswalk. Hastily manage your pedestrians before they take matters into their own hands."
    ]
  },
  {
    label: "Done List",
    lines: [],
    groups: [
      {
        label: "Early Stage",
        ordered: true,
        lines: [
          "Unity project setup",
          "Setup and manage the workflow of the game production using Notion",
          "Environment art (sidewalk, crosswalk, road, intersection, and house)",
          "Vehicle & Pedestrian spawners",
          "Pedestrian movement  (NavMesh)",
          "Traffic system",
          "Vehicle movement",
          "Vehicle front sensor & patience system",
          "Vehicle crash (collide with people)",
          "Player",
          "Grab system",
          "Score system",
          "Countdown system",
          "Implement BGM and SFX",
          "Player movement block(prevent the player to move out of the screen)",
          "Stop sign system",
          "Cinemachine camera",
          "Camera shake (while the player is being hit in a vehicle crash)",
          "Collision layer type",
          "Pedestrian direction UI",
          "Pedestrian patience system",
          "Create a playable prototype (game demo)",
          "Build itch.io page"
        ]
      },
      {
        label: "Late Stage",
        lines: [
          "Collaborate with all team members to smooth over technical issues, solve codes problem, and create solutions"
        ]
      }
    ]
  }
] as const;

export const metadata = [
  {
    label: "LINK",
    lines: [
      "https://ian8585.itch.io/traffic-jam"
    ],
    href: "https://ian8585.itch.io/traffic-jam"
  },
  {
    label: "GENRE",
    lines: [
      "Traffic Police Simulation, Party, Co-op"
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
      "6"
    ]
  },
  {
    label: "DEVELOPMENT DURATION",
    lines: [
      "4 Months"
    ]
  },
  {
    label: "DEVELOPMENT TOOLS",
    lines: [
      "Unity 3D (game development engine)",
      "Plastic SCM (version control)",
      "Visual Studio (coding C#)",
      "Notion (setup workflows & project management)"
    ],
    list: "ordered"
  }
] as const;

export const videos = [
  { id: 'qYtz482rUQ4', title: "TRAILER", image: artwork8 },
  { id: 'dRedzKVfGTg', title: "GAMEPLAY", image: artwork9 },
];

export const screenshots: readonly GallerySource[] = [
  { id: "p09-image-01", image: artwork1, title: "traffic jam screenshot3.png", alt: "traffic jam screenshot3.png" },
  { id: "p09-image-02", image: artwork2, title: "traffic jam screenshot5.png", alt: "traffic jam screenshot5.png" },
  { id: "p09-image-03", image: artwork3, title: "traffic jam screenshot 6.png", alt: "traffic jam screenshot 6.png" },
  { id: "p09-image-04", image: artwork4, title: "traffic jam screenshot.png", alt: "traffic jam screenshot.png" },
  { id: "p09-image-05", image: artwork5, title: "traffic jam screenshot 4.png", alt: "traffic jam screenshot 4.png" },
  { id: "p09-image-06", image: artwork6, title: "traffic light screenshot 7.png", alt: "traffic light screenshot 7.png" },
  { id: "p09-image-07", image: artwork7, title: "traffic light screenshot8.png", alt: "traffic light screenshot8.png" },
];

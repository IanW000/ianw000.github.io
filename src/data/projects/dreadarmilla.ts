import type { GallerySource } from '../../components/gallery/galleryTypes';
import artwork1 from '../../assets/milestone-6/p05-animation-01.webp';
import artwork2 from '../../assets/milestone-6/p05-animation-02.webp';
import artwork3 from '../../assets/milestone-6/p05-animation-03.webp';
import artwork4 from '../../assets/milestone-5/ux-g-05.webp';
import artwork5 from '../../assets/milestone-5/ux-g-07.webp';
import artwork6 from '../../assets/milestone-5/ux-g-08.webp';
import artwork7 from '../../assets/milestone-6/p05-image-04.webp';
import artwork8 from '../../assets/milestone-6/p05-image-05.webp';
import artwork9 from '../../assets/milestone-6/p05-image-06.webp';
import artwork10 from '../../assets/milestone-6/p05-image-07.webp';
import artwork11 from '../../assets/milestone-6/p05-image-08.webp';
import artwork12 from '../../assets/milestone-6/p05-image-09.webp';
import artwork13 from '../../assets/milestone-6/p05-image-10.webp';
import artwork14 from '../../assets/milestone-6/p05-video-poster-01.webp';
import artwork15 from '../../assets/milestone-6/p05-video-poster-02.webp';

export const overview = [
  {
    label: "ROLE",
    lines: [
      "Solo-dev"
    ]
  },
  {
    label: "BRIEF DESCRIPTION",
    lines: [
      "Armilla Defender is an FPS survival game in which the player fights against hordes of giant insects who act extremely aggressive. The player needs to fight their way through three stages with the goal of escaping at each stage’s final within a time limit.",
      "In the game, players will assume the role of the last remaining human who wakes up in the city of pipes -- Armilla. While Armilla is invaded by dangerous insects who intend to drive out all human beings in the city. Players need to fight and get rid of insects with a variety of weapons in order to survive the insect apocalypse.",
      "The game features different maps for each stage (3 in total). The playing field takes place in Armilla which features wasteland-industrial visual aesthetics, hence the environment included an abandoned factory, a solitude island, and a bustling modern city.",
      "Most maps have more than 1 route for players to achieve the goal. Some routes are designed as shortcuts while they're significantly more difficult and complex. Challenge yourself!"
    ]
  }
] as const;

export const metadata = [
  {
    label: "LINK",
    lines: [
      "https://ian8585.itch.io/dreadarmilla"
    ],
    href: "https://ian8585.itch.io/dreadarmilla"
  },
  {
    label: "GENRE",
    lines: [
      "First-person Shooter"
    ]
  },
  {
    label: "PLATFORM",
    lines: [
      "PC, MAC"
    ]
  },
  {
    label: "DEVELOPMENT TEAM SIZE",
    lines: [
      "1"
    ]
  },
  {
    label: "DEVELOPMENT DURATION",
    lines: [
      "3 Months, 300+ Hours"
    ]
  },
  {
    label: "DEVELOPMENT TOOLS",
    lines: [
      "Unity 3D (game development engine)",
      "Adobe Illustrator (making 2D visual assets)",
      "Visual Studio (coding C#)",
      "Maya (3D modelling)"
    ],
    list: "ordered"
  }
] as const;

export const phases = [
  {
    title: "DONE LIST (1st Phrase)",
    tasks: [
      { number: 1, text: "UFPS set up" },
      { number: 2, text: "First-person character (rigging, render, animation) & Item set up" },
      { number: 3, text: "Create shootable weapon" },
      { number: 4, text: "Create 1st person UI & Camera" },
      { number: 5, text: "Implement audio & animation" },
      { number: 6, text: "UI structure & Visuals (Main menu & Pause menu & Fail screen)" },
      { number: 7, text: "Health System" },
      { number: 8, text: "Shootable weapon’s muzzle flash & shell" },
      { number: 9, text: "Enemy setup" },
      { number: 10, text: "EnemyAI & NavMesh (patrolling, chasing, attacking)" },
      { number: 11, text: "Enemy animation (move, stab attack)" },
      { number: 12, text: "Enemy Health & Damage" },
      { number: 13, text: "Enemy spawn point" },
      { number: 14, text: "Reloading supplies/equipment system (Ammo Box)" },
      { number: 15, text: "Lighting & skybox" },
      { number: 16, text: "Camera shake when firing" },
      { number: 17, text: "Damage Indicator (show the position where the damage comes from)" },
      { number: 18, text: "Time Limit" },
      { number: 19, text: "Building map (painting terrain)" },
      { number: 20, text: "Placing objects on the map" }
    ]
  },
  {
    title: "DONE LIST (2nd Phrase)",
    tasks: [
      { number: 1, text: "Win & lose system logic" },
      { number: 2, text: "Pause & resume logic" },
      { number: 3, text: "Enemy knock-back system" },
      { number: 4, text: "Environmental objects knock-back system" },
      { number: 5, text: "Enemy dies or takes damage & spawn animation" },
      { number: 6, text: "Enemy … sound effects" },
      { number: 7, text: "VFX(explosion & pawn & win)" },
      { number: 8, text: "Win/death sound effect" },
      { number: 9, text: "Waypoint  UI system" },
      { number: 10, text: "New weapon(pistols) set up" },
      { number: 11, text: "Crosshair system logic" },
      { number: 12, text: "Character sound effects" },
      { number: 13, text: "Enemy suspicious alert (“!” mark above the enemy)" },
      { number: 14, text: "Environment destruction system" },
      { number: 15, text: "Surface system (spawning effects caused by collisions and impacts)" },
      { number: 15, text: "Hitscan system" },
      { number: 16, text: "Blood particles (enemy take damage)" },
      { number: 16, text: "Text description for the tutorial (trigger by colliding with a specific point on the map)" },
      { number: 17, text: "Level selecting page UI" },
      { number: 18, text: "Scene loading progress bar system" },
      { number: 19, text: "Skybox rotation" },
      { number: 20, text: "Enemy pathfinding" },
      { number: 21, text: "Faster/slower orb (an item that can increase/decrease player’s movement(local timeScale)" },
      { number: 22, text: "Placing game objects for guiding players to the right path" },
      { number: 23, text: "Redesigning Level1 map" },
      { number: 24, text: "Enemy health bar" },
      { number: 25, text: "Damage zone system like deadly gas in Battle Royale games (2nd level)" }
    ]
  },
  {
    title: "DONE LIST (3rd Phrase)",
    tasks: [
      { number: 1, text: "Cursor outlook" },
      { number: 2, text: "Game & Personal brand Icon" },
      { number: 3, text: "Splash Image" },
      { number: 4, text: "Controls Page(Main Screen)" },
      { number: 5, text: "Background Story (Main Screen)" },
      { number: 6, text: "Driving set up" },
      { number: 7, text: "Driving animation & status" },
      { number: 8, text: "Driving UI" },
      { number: 9, text: "Level2 setup" },
      { number: 10, text: "Water/Sand/Grass/Rock surface system (foot effects, bullet effects, projectile effects)" },
      { number: 11, text: "Terrain texture painting" },
      { number: 12, text: "Damage Zone logic (safety zone becomes smaller over time & UI changed inside/outside zone)" },
      { number: 13, text: "Terrain tree & grass" },
      { number: 15, text: "Level2 Boss Battle" },
      { number: 16, text: "Ocean" },
      { number: 17, text: "Minimap UI/Camera" },
      { number: 18, text: "Level2 lighting & skybox" },
      { number: 19, text: "Level 3 set up" },
      { number: 20, text: "Level3 Mobs Battle" },
      { number: 21, text: "Health recovery item" },
      { number: 22, text: "Character fall damage" },
      { number: 23, text: "Teleport system" },
      { number: 24, text: "Optimized HP UI" },
      { number: 25, text: "Invisible Wall" },
      { number: 26, text: "No gravity zone system" },
      { number: 27, text: "Level3 Boss Design (movements and attack patterns like shoot magic arrow to player & short-ranged AoE & summon mob enemies)" },
      { number: 28, text: "Level 3 Boss Battle" },
      { number: 29, text: "BGM Fade-in & Fade-out animation between general BGM and boss battle theme" },
      { number: 30, text: "Upgrade AI nav mesh logic" },
      { number: 31, text: "Level3 UI (target enemy waypoints, Boss Health Bar, tutorial text description)" }
    ]
  }
] as const;

export const videos = [
  { id: 'rk_W1LkyN-Y', title: "TECH DEMO", image: artwork14 },
  { id: 'Ox38NjEjYQs', title: "GAMEPLAY", image: artwork15 },
];

export const screenshots: readonly GallerySource[] = [
  { id: "p05-animation-01", image: artwork1, title: "DreadArmilla Battle Gif.gif", alt: "DreadArmilla Battle Gif.gif", animation: { kind: 'mp4', src: '/videos/milestone-6/p05-animation-01.mp4' } },
  { id: "p05-animation-02", image: artwork2, title: "DreadArmilla Objects Destruction.gif", alt: "DreadArmilla Objects Destruction.gif", animation: { kind: 'mp4', src: '/videos/milestone-6/p05-animation-02.mp4' } },
  { id: "p05-animation-03", image: artwork3, title: "DreadArmilla Surface Impact.gif", alt: "DreadArmilla Surface Impact.gif", animation: { kind: 'mp4', src: '/videos/milestone-6/p05-animation-03.mp4' } },
  { id: "p05-image-01", image: artwork4, title: "DreadArmilla Screenshot1 Main Menu", alt: "DreadArmilla Screenshot1 Main Menu.png" },
  { id: "p05-image-02", image: artwork5, title: "DreadArmilla Screenshot2 Level Selecting Page", alt: "DreadArmilla Preview5.png" },
  { id: "p05-image-03", image: artwork6, title: "DreadArmilla Screenshot3 Controls Page", alt: "DreadArmilla Preview3.png" },
  { id: "p05-image-04", image: artwork7, title: "DreadArmilla Screenshot5 Level2 Island", alt: "DreadArmillaPreview1.png" },
  { id: "p05-image-05", image: artwork8, title: "DreadArmilla Screenshot6 Level3 City", alt: "DreadArmilla Preview2.png" },
  { id: "p05-image-06", image: artwork9, title: "DreadArmilla Screenshot7 Zero-gravity", alt: "DreadArmilla Preview4.png" },
  { id: "p05-image-07", image: artwork10, title: "DreadArmilla Screenshot8 Battle", alt: "DreadArmilla Screenshot8 Battle UI3.png" },
  { id: "p05-image-08", image: artwork11, title: "DreadArmilla Screenshot9 Vehicle", alt: "DreadArmillaShow.png" },
  { id: "p05-image-09", image: artwork12, title: "Game Design Document.tiff", alt: "Game Design Document.tiff" },
  { id: "p05-image-10", image: artwork13, title: "Game Design Document.tiff", alt: "Game Design Document.tiff" },
];

import type { GallerySource } from '../../components/gallery/galleryTypes';
import artwork1 from '../../assets/milestone-6/p10-image-01.webp';
import artwork2 from '../../assets/milestone-6/p10-image-02.webp';
import artwork3 from '../../assets/milestone-6/p10-image-03.webp';
import artwork4 from '../../assets/milestone-6/p10-image-04.webp';
import artwork5 from '../../assets/milestone-6/p10-image-05.webp';
import artwork6 from '../../assets/milestone-6/p10-image-06.webp';
import artwork7 from '../../assets/milestone-6/p10-image-07.webp';

export const overview = [
  {
    label: "ROLE",
    lines: [
      "Director, Lead Programmer, Level Designer, Environment Artist, UI Artist"
    ]
  },
  {
    label: "BRIEF DESCRIPTION",
    lines: [
      "Yell Out for Survival is a multi-genres sound-driven game including genres of Runner, Adventure, and First-person Action. Throughout the whole gameplay, you will control/command the character only using your voice input. The game is separated into 3 stages, each stage presents a unique gameplay experience with different goals to achieve. Not only the mechanics but also the visual style are changed immensely in every stage. The game aims to provide players with a unique interactive gameplay experience.",
      "The first level is a 2D runner game in that you will use voice loudness (volume) to control the character moving up and down to avoid being hit by obstacles while getting rid of a monster behind which is chasing you.",
      "The second level is a 3D top-down camera-view runner game in that you will use voice frequency (pitch) to control the character to jump from a safe platform to the next moving towards the goal.",
      "The third level is a 1st-person Action Battle game in that you will use both voice volume and pitch as your weapon to attack and knockback incoming waves of enemies to survive 60 seconds."
    ]
  }
] as const;

export const metadata = [
  {
    label: "LINK",
    lines: [
      "https://ian8585.itch.io/yell-out-for-survivial"
    ],
    href: "https://ian8585.itch.io/yell-out-for-survivial"
  },
  {
    label: "GENRE",
    lines: [
      "Audio-driven Adventure Game"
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
      "3"
    ]
  },
  {
    label: "DEVELOPMENT DURATION",
    lines: [
      "8 Months"
    ]
  },
  {
    label: "DEVELOPMENT TOOLS",
    lines: [
      "Unity 3D (game development engine)",
      "Github (version control)",
      "Adobe Illustrator (making 2D visual assets)",
      "Visual Studio (coding C#)",
      "After Effects (editing video)",
      "Notion (workflow setup & project management)"
    ],
    list: "ordered"
  }
] as const;

export const phases = [
  {
    title: "DONE LIST (1st Phrase)",
    tasks: [
      { number: 1, text: "Research technical tools" },
      { number: 2, text: "Decide on what software and tools are used" },
      { number: 3, text: "Set up workflows of art production" },
      { number: 4, text: "Set up projects in Unity Engine & Github" },
      { number: 5, text: "Code basic mechanics for 1st Level (2D runner)" },
      { number: 6, text: "Code player, obstacles, enemy movement logic" },
      { number: 7, text: "Implement 2D sprites for player, enemy, obstacle, background" },
      { number: 8, text: "Animate 2D Spritesheets for Obstacle collision, Player idle & win, Enemy idle & die, Seagrass & Sunlight(background) idle" },
      { number: 9, text: "Player & Enemy health system" },
      { number: 10, text: "Camera shake" },
      { number: 11, text: "Win & lose system logic" },
      { number: 12, text: "Implement SFX for player win & die & take damage, enemy die & take damage" },
      { number: 13, text: "UI structure & visuals (Main menu & Pause menu & Win screen & Fail screen & Volume control & Input device sensitivity control & Player health bar & Boss health bar)" },
      { number: 14, text: "Implement speech detection & obtaining voice input information" },
      { number: 15, text: "Code to convert voice-input volume to values adjusting player’s position" },
      { number: 16, text: "Tutorial (tutorial text at the beginning of every levels with a count down)" },
      { number: 17, text: "Controls page" }
    ]
  },
  {
    title: "DONE LIST (2nd Phrase)",
    tasks: [
      { number: 1, text: "Level 2 setup" },
      { number: 2, text: "Code basic mechanics for 2nd Level (3D top-down camera-view runner)" },
      { number: 3, text: "Code player movement logic" },
      { number: 4, text: "Win & lose system logic" },
      { number: 5, text: "Environmental Art — paint terrain, rock, trees, grass" },
      { number: 6, text: "Seagulls (random automatically flying objects system)" },
      { number: 7, text: "Ocean system" },
      { number: 8, text: "Environmental object & items — normal platform, glass platform, banana" },
      { number: 9, text: "Implement 3D models and animations for player idle & jump & fall, flag(destination), banana" },
      { number: 10, text: "Design 2nd level map layout & gameplay" },
      { number: 11, text: "Code to convert voice-input frequency to values adjusting player’s position" },
      { number: 12, text: "Implement SFX for player win & die & jump & collide with glass/banana" },
      { number: 13, text: "UI structure & visuals (Pause menu & Player height display)" },
      { number: 14, text: "Level 1-2 Transition video" },
      { number: 15, text: "Level selecting page" }
    ]
  },
  {
    title: "DONE LIST (3rd Phrase)",
    tasks: [
      { number: 1, text: "Level 3 setup" },
      { number: 2, text: "Code basic mechanics for 3rd Level (3D first-person action battle)" },
      { number: 3, text: "Code player, enemy movement logic" },
      { number: 4, text: "Player & Enemy health system" },
      { number: 5, text: "Environmental Art — paint terrain, rock, trees, grass" },
      { number: 6, text: "Set 1st-person Camera" },
      { number: 7, text: "Design 3rd level map layout & gameolay" },
      { number: 8, text: "Enemy Spawners" },
      { number: 9, text: "Implement enemy models & animations for idle, walk, attack, die, take damage" },
      { number: 10, text: "Win & lose system logic" },
      { number: 11, text: "UI Structure & visuals (Pause menu & Player health bar & Enemy health bar)" },
      { number: 12, text: "Implement player model & animations for idle, attack" },
      { number: 13, text: "Implement SFX for player attack, take damage, die & enemy attack, take damage, die" },
      { number: 14, text: "Knock-back system" },
      { number: 15, text: "Convert voice-input volume and frequency to values that equal to player's attack power" },
      { number: 16, text: "Level 2-3 Transition video" },
      { number: 17, text: "Logo" }
    ]
  }
] as const;

export const videos = [
  { id: 'fqcF2I2a-cc', title: "Yell Out For Survival gameplay" },
];

export const screenshots: readonly GallerySource[] = [
  { id: "p10-image-01", image: artwork1, title: "yell out for survival 5.png", alt: "yell out for survival 5.png" },
  { id: "p10-image-02", image: artwork2, title: "yell out for survival1.png", alt: "yell out for survival1.png" },
  { id: "p10-image-03", image: artwork3, title: "yell out for survival 2.png", alt: "yell out for survival 2.png" },
  { id: "p10-image-04", image: artwork4, title: "yell out for survival 4.png", alt: "yell out for survival 4.png" },
  { id: "p10-image-05", image: artwork5, title: "yell out for survival 3.png", alt: "yell out for survival 3.png" },
  { id: "p10-image-06", image: artwork6, title: "yell out for survival 6.png", alt: "yell out for survival 6.png" },
  { id: "p10-image-07", image: artwork7, title: "yell out for survivial 7.png", alt: "yell out for survivial 7.png" },
];

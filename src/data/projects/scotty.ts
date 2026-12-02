import type { GallerySource } from '../../components/gallery/galleryTypes';
import obstacleCourse from '../../assets/milestone-6/p03-image-01.webp';
import dungeonExit from '../../assets/milestone-6/p03-image-02.webp';
import poolArea from '../../assets/milestone-6/p03-image-03.webp';
import { scottyOfficial } from './registry';

export const scottyOverview = [
  { label: "ROLE", lines: ["Gameplay Programmer"] },
  { label: "BRIEF GAME DESCRIPTION", lines: ["Scotty is a VR Adventure Puzzle game that intends to provide a fun immersive experience allowing the player to explore the VR environments from the low-level perspective of a dog. There are lots of objects to interact with, puzzles to solve, and cool tricks to try. It’s a fun competition against time while learning and using new skills and overcoming challenges. The progress is tracked and the player can either play the game or try certain puzzles individually as side games."] },
  { label: "RESPONSIBILITIES", list: true, lines: [
    "Developed gameplay systems in Unity (C#), including quest systems, player input, locomotion, and camera control",
    "Collaborated with designers and artists to define requirements and iteratively build solutions",
    "Optimized AI and pathfinding systems to improve code eﬃciency and AI behavior accuracy",
    "Identified potential risks and communicated updates to technical leadership",
    "Conducted testing and debugging prior to release",
  ] },
] as const;

export const scottyMetadata = [
  { label: 'LINK', href: scottyOfficial, lines: [scottyOfficial] },
  { label: "DEVELOPER", lines: ["Visualhawk Studio"] },
  { label: "PUBLISHER", lines: ["Visualhawk Solution Inc."] },
  { label: "First Release", lines: ["Sep 11th, 2022"] },
  { label: "GENRE", lines: ["VR, Adventure, Puzzle"] },
  { label: "PLATFORM", lines: ["Oculus VR"] },
] as const;

export const scottyScreens = [
  { id: 'p03-image-01', image: obstacleCourse, title: 'Level1 Preview.png', alt: 'obstacle_course.png' },
  { id: 'p03-image-02', image: dungeonExit, title: 'Level3 Preview.png', alt: 'Dungeon_exit.png' },
  { id: 'p03-image-03', image: poolArea, title: 'Level2 Preview.png', alt: 'pool_area.png' },
] satisfies readonly GallerySource[];

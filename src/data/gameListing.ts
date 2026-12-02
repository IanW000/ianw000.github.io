import type { ImageMetadata } from 'astro';
import type { ProjectId } from './projects/registry';
import tigercat from '../assets/home/tigercat-feature.jpg';
import dreadarmilla from '../assets/home/dreadarmilla-feature.webp';
import scotty from '../assets/milestone-5/ga-p-02.webp';
import neonFlash from '../assets/milestone-5/ga-s-01.webp';
import neonBreak from '../assets/milestone-5/ga-s-03.webp';
import dummyInsomnia from '../assets/milestone-5/ga-s-04.webp';
import toyMania from '../assets/milestone-5/ga-s-05.webp';
import trafficJam from '../assets/milestone-5/ga-s-06.webp';
import yellOutForSurvival from '../assets/milestone-5/ga-s-07.webp';
import other from '../assets/milestone-5/ga-s-08.webp';

export interface GameListingEntry {
  title: string;
  role: string;
  id: ProjectId;
  artwork: ImageMetadata;
  position?: string;
}

export const professionalGames: readonly GameListingEntry[] = [
  { title: 'Tigercat Simulator', role: 'Software Developer', id: 'tigercat-simulator', artwork: tigercat },
  { title: 'Scotty', role: 'Gameplay Programmer', id: 'scotty', artwork: scotty },
];

export const sideGames: readonly GameListingEntry[] = [
  { title: 'Neon Flash', role: 'Solo-dev', id: 'neon-flash', artwork: neonFlash, position: '100% 50%' },
  { title: 'DreadArmilla', role: 'Solo-dev', id: 'dreadarmilla', artwork: dreadarmilla },
  { title: 'Neon Break', role: 'UI Artist, UI Programmer', id: 'neon-break', artwork: neonBreak },
  { title: 'Dummy Insomnia', role: 'UI Artist, UI Programmer, Environment Artist', id: 'dummy-insomnia', artwork: dummyInsomnia },
  { title: 'Toy Mania', role: 'UI Artist, UI Programmer, 2D Artist', id: 'toy-mania', artwork: toyMania },
  { title: 'Traffic Jam', role: 'Director, Lead Programmer', id: 'traffic-jam', artwork: trafficJam },
  { title: 'Yell Out for Survival', role: 'Director, Lead Programmer, Level Designer, Environment Artist, UI Artist', id: 'yell-out-for-survival', artwork: yellOutForSurvival },
  { title: 'Other', role: 'Solo-dev', id: 'other', artwork: other },
];

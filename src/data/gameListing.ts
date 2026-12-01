import type { ImageMetadata } from 'astro';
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
  href: string;
  artwork: ImageMetadata;
  position?: string;
}

const wix = 'https://www.ianwang.info';

export const professionalGames: readonly GameListingEntry[] = [
  { title: 'Tigercat Simulator', role: 'Software Developer', href: wix + '/tigercat-simulator', artwork: tigercat },
  { title: 'Scotty', role: 'Gameplay Programmer', href: wix + '/scotty', artwork: scotty },
];

export const sideGames: readonly GameListingEntry[] = [
  { title: 'Neon Flash', role: 'Solo-dev', href: wix + '/neon-flash', artwork: neonFlash, position: '100% 50%' },
  { title: 'DreadArmilla', role: 'Solo-dev', href: wix + '/dreadarmilla', artwork: dreadarmilla },
  { title: 'Neon Break', role: 'UI Artist, UI Programmer', href: wix + '/neon-break', artwork: neonBreak },
  { title: 'Dummy Insomnia', role: 'UI Artist, UI Programmer, Environment Artist', href: wix + '/dummy-insomnia', artwork: dummyInsomnia },
  { title: 'Toy Mania', role: 'UI Artist, UI Programmer, 2D Artist', href: wix + '/toy-mania', artwork: toyMania },
  { title: 'Traffic Jam', role: 'Director, Lead Programmer', href: wix + '/traffic-jam', artwork: trafficJam },
  { title: 'Yell Out for Survival', role: 'Director, Lead Programmer, Level Designer, Environment Artist, UI Artist', href: wix + '/yell-out-for-survival', artwork: yellOutForSurvival },
  { title: 'Other', role: 'Solo-dev', href: wix + '/copy-of-scotty', artwork: other },
];

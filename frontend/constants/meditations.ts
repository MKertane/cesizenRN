export type Meditation = {
  id: string;
  title: string;
  image: any;  // require('...')
  audio: any;  // require('...')
  durationSec?: number;
};

// NOTE: paths point to your current asset folders exactly as listed.
export const MEDITATIONS: Meditation[] = [
  {
    id: 'beach',
    title: 'Beach',
    image: require('../assets/meditation-images-20250903T213523Z-1-001/meditation-images/beach.webp'),
    audio: require('../assets/audio-20250903T213518Z-1-001/audio/beach.mp3'),
    durationSec: 480
  },
  {
    id: 'meditate-under-tree',
    title: 'Under the Tree',
    image: require('../assets/meditation-images-20250903T213523Z-1-001/meditation-images/meditate-under-tree.webp'),
    audio: require('../assets/audio-20250903T213518Z-1-001/audio/meditate-under-tree.mp3'),
    durationSec: 420
  },
  {
    id: 'river',
    title: 'River',
    image: require('../assets/meditation-images-20250903T213523Z-1-001/meditation-images/river.webp'),
    audio: require('../assets/audio-20250903T213518Z-1-001/audio/river.mp3'),
    durationSec: 360
  },
  {
    id: 'trees',
    title: 'Forest Trees',
    image: require('../assets/meditation-images-20250903T213523Z-1-001/meditation-images/trees.webp'),
    audio: require('../assets/audio-20250903T213518Z-1-001/audio/trees.mp3'),
    durationSec: 300
  },
  {
    id: 'waterfall',
    title: 'Waterfall',
    image: require('../assets/meditation-images-20250903T213523Z-1-001/meditation-images/waterfall.webp'),
    audio: require('../assets/audio-20250903T213518Z-1-001/audio/waterfall.mp3'),
    durationSec: 420
  },
  {
    id: 'yosemite-stars',
    title: 'Yosemite Stars',
    image: require('../assets/meditation-images-20250903T213523Z-1-001/meditation-images/yosemite-stars.webp'),
    audio: require('../assets/audio-20250903T213518Z-1-001/audio/yosemite-stars.mp3'),
    durationSec: 540
  }
];

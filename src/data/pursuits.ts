export interface Pursuit {
  id: string;
  tag: string;
  title: string;
  description: string;
  detail: string;
}

export const PURSUITS: Pursuit[] = [
  {
    id: 'chess-puzzles',
    tag: 'Board & Logic',
    title: 'Tactical Chess & Grid Puzzles',
    description:
      'I unwind with chess, KenKen grids, and mental-math puzzles. They sharpen the same habits that matter in engineering—reading a position patiently, checking candidate lines, and staying calm under constraint.',
    detail: 'Chess · KenKen grids · Mental math & structured calculation',
  },
  {
    id: 'audio-music-tools',
    tag: 'Sound & Automation',
    title: 'Audio Synthesis & Music Tools',
    description:
      'I enjoy exploring gentle sound design with the Web Audio API—synthesizing the piano and chime harmonics on this site—alongside building practical Python audio tools like my local Spotify Mix Builder CLI.',
    detail: 'Web Audio API · Spotify Mix Builder CLI · Python & FFmpeg',
  },
  {
    id: 'physical-books',
    tag: 'Reading & Reflection',
    title: 'Physical Books & Analog Notes',
    description:
      'Away from monitors, I prefer physical paperbacks on mindset, philosophy, and clear decision-making. Slowing down with ink and paper resets my attention better than any digital feed.',
    detail: 'Physical paperbacks · Mindset & philosophy · Screen-free reading',
  },
  {
    id: 'hardware-tinkering',
    tag: 'Embedded & IoT',
    title: 'Hardware & Embedded Tinkering',
    description:
      'I like taking code off the screen and onto small boards—prototyping with Raspberry Pi 4, Arduino Nano, and ESP8266 microcontrollers to connect buttons, indicators, and sensors to web backends.',
    detail: 'Raspberry Pi 4 · Arduino Nano · ESP8266 NodeMCU',
  },
];

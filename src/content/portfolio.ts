/**
 * EDIT YOUR PORTFOLIO HERE.
 *
 * 1. Change your name and about paragraph below.
 * 2. Paste a YouTube URL into a project's `url` and write its `description`.
 * 3. Copy a project object to add another video, or delete one to remove it.
 * 4. Commit/push your changes to redeploy on Vercel.
 *
 * Titles and thumbnails come from YouTube automatically.
 * Add { url: "YOUR_YOUTUBE_URL", description: "Your description" } to a videos array.
 * Empty collections display no video cards.
 */

export type VideoEntry = {
  url: string;
  description: string;
};

export type Category = {
  slug: string;
  name: string;
  headline: string;
  description: string;
  shortDescription: string;
  videos: VideoEntry[];
};

export const portfolio = {
  name: "jzlong",
  role: "Video editor",
  about:
    "Hi, I'm jzlong. Been editing most of my life.",
  // Optional: add your email to show a contact link in the footer.
  email: "ironboldz@gmail.com",
};

export const categories: Category[] = [
  {
    slug: "youtube",
    name: "YouTube",
    headline: "Stories that stick.",
    description: "Thoughtful cuts, a little personality, and a reason to keep watching.",
    shortDescription: "Long-form stories. Short-form attention.",
    videos: [
      {
        url: "https://youtu.be/L69YJlKJNAY",
        description: "Cinematic edit of Tatsuki Fujimoto's Look Back"
      },
      {
        url: "https://youtu.be/NfZCw5uibK8",
        description: "Parody intro of Breaking Bad in the style of the 1997 Berserk anime",
      },
      {
        url: "https://youtu.be/F2EifjHj184?si=zlQGoGco_af7yEKl",
        description: "Helped my friend edit a Valorant video"
      }
    ],
  },
  {
    slug: "esports",
    name: "Esports",
    headline: "Game highlight videos.",
    description: "The build-up. The big play. The edit that makes you feel it again.",
    shortDescription: "Big moments. Frame-perfect energy.",
    videos: [
      {
        url: "https://youtu.be/6Ni7kNIDaTs",
        description: "Game from my ongoing minecraft tnt wars tournament! I learned how to use Flashback and a lot of datapack stuff. Comes with replays, match stats, player interviews and 'elite' commentary (okay, that last part is a lie)"
      },
      {
        url: "https://www.youtube.com/watch?v=3RajMScuhCU",
        description: "Gameweek highlight videos I edited for the now defunct Stylis Competitive League"
      }, 
      {
        url: "https://youtu.be/T_btvVb2elU?si=oPndudcPXzGUef1g",
        description: "More traditional esports highlights for a collegiate esports team"
      }, 
    ],
  },
  {
    slug: "motion-graphics",
    name: "Motion graphics",
    headline: "Ideas, in motion.",
    description: "A little movement goes a long way. Design with rhythm and intention.",
    shortDescription: "Design that refuses to sit still.",
    videos: [
      {
        url: "https://youtu.be/1MIRBMQ9Uaw",
        description: "Made a parody intro of the Cowboy Bebop opening"
      },
      {
        url: "https://youtu.be/_JOKb6Dg-zo",
        description: "Made a parody intro of the Right Action music video by Franz Ferdinand"
      },
    ],
  },
];

import { useEffect, useRef, useState } from 'react';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { tinyTick } from '../../lib/sounds';

interface PlaylistTrack {
  id: string;
  title: string;
  artist: string;
  cover: string;
  preview: string;
  url: string;
}

const PLAYLIST_URL = 'https://open.spotify.com/playlist/7vcmvUAHBN1KU4KUQqDP03';
const FAVORITE_ARTIST_URL = 'https://open.spotify.com/artist/4YRxDV8wJFPHPTeXepOstw';
const FAVORITE_ARTIST_IMAGE =
  'https://image-cdn-ak.spotifycdn.com/image/ab67616100005174adfb0b2df04b77e43b5f7375';

const TRACKS: PlaylistTrack[] = [
  {
    id: '36N5awamOX6XX5pQn3aFXZ',
    title: 'Soni Soni',
    artist: 'Darshan Raval, Jonita Gandhi',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e022452fdaeb1028ab11be77b27',
    preview: 'https://p.scdn.co/mp3-preview/8d3c3362361d24d57f6ecf84aa4358ade62477ae',
    url: 'https://open.spotify.com/track/36N5awamOX6XX5pQn3aFXZ',
  },
  {
    id: '2E5kZ1qnB7V9bcwBEKvZv8',
    title: 'Kasturi',
    artist: 'Arijit Singh, Prasad S',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0267d0f145dcdced1054fa0ffe',
    preview: 'https://p.scdn.co/mp3-preview/79ba06219510de9e7e6e5c8aba4ba092aea66d24',
    url: 'https://open.spotify.com/track/2E5kZ1qnB7V9bcwBEKvZv8',
  },
  {
    id: '0qheD9ZwdmVKu5ktHXFbb0',
    title: 'Andaaz e Karam',
    artist: 'Madhur Sharma, Moin',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e029e012a63ed996813dff3435e',
    preview: 'https://p.scdn.co/mp3-preview/0d9a92086b903777e59a979f66b9776d211ee559',
    url: 'https://open.spotify.com/track/0qheD9ZwdmVKu5ktHXFbb0',
  },
  {
    id: '02vCIHmJKXFOS9iUMXKf9W',
    title: 'Perfect Timing',
    artist: 'Ray Saetta',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0266c9070de918a32ba64699e2',
    preview: 'https://p.scdn.co/mp3-preview/8ccc8b51828d3bae03c0f8fe2fbf2bed75739150',
    url: 'https://open.spotify.com/track/02vCIHmJKXFOS9iUMXKf9W',
  },
  {
    id: '2xLaYf6XYIFz3tuUJjELAs',
    title: 'Toota Jo Kabhi Tara',
    artist: 'Sumedha Karmahe, Atif Aslam',
    cover: 'https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e028808ea1ba2cfba519e797a14',
    preview: 'https://p.scdn.co/mp3-preview/1707b1135e704c955c904001c845794c6b688464',
    url: 'https://open.spotify.com/track/2xLaYf6XYIFz3tuUJjELAs',
  },
  {
    id: '7KvmhfB69XIb4ojiUhRjir',
    title: 'Usey Kehna',
    artist: 'A.R. Rahman, Nitesh Aher, Jonita Gandhi',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e027b7d130a7c838135415470f8',
    preview: 'https://p.scdn.co/mp3-preview/c1e1eb16fbb7fd9fecd294c820250782fb36c336',
    url: 'https://open.spotify.com/track/7KvmhfB69XIb4ojiUhRjir',
  },
  {
    id: '1VoorSPoJTq6K0tObRIQOv',
    title: 'Aitbaar',
    artist: 'Sachin-Jigar, Faheem Abdullah',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02a4c7655c434eaaf5744e1989',
    preview: 'https://p.scdn.co/mp3-preview/9f78dabf1cfc7179c94b05e535862386839dc22f',
    url: 'https://open.spotify.com/track/1VoorSPoJTq6K0tObRIQOv',
  },
  {
    id: '3o3KPmpaI6QqLX9VOGF70Q',
    title: 'Majaal',
    artist: 'Tehseen, Joshwa Javaid',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e021444f4e3605faffb48c62298',
    preview: 'https://p.scdn.co/mp3-preview/e2b02d4a34522f0b3f1f7a14e5d18e916c6cb805',
    url: 'https://open.spotify.com/track/3o3KPmpaI6QqLX9VOGF70Q',
  },
  {
    id: '1PjHp1bH1jfGC0xMCY4ioN',
    title: 'Nazar Lagi - Unplugged',
    artist: 'Goldie Sohel, Asees Kaur',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02967b961e8ee8eb9ce597e00a',
    preview: 'https://p.scdn.co/mp3-preview/ec28674dc75b3bc1603779c98d37ab6259b2d793',
    url: 'https://open.spotify.com/track/1PjHp1bH1jfGC0xMCY4ioN',
  },
  {
    id: '1oHCAYOHUIrjBcizvDShgD',
    title: 'Mann Jogiya',
    artist: 'Arijit Singh, Ishita Vishwakarma',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e029f7a328276d3aa6c38a15596',
    preview: 'https://p.scdn.co/mp3-preview/87196f5869d61bbba0e396c38d341ec4e4f66cf5',
    url: 'https://open.spotify.com/track/1oHCAYOHUIrjBcizvDShgD',
  },
  {
    id: '39aHB0LHPLDZNwVhMf3DNH',
    title: 'Tere Ishk Mein',
    artist: 'A.R. Rahman, Arijit Singh',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02cf9866d286f21348ebdfd2ec',
    preview: 'https://p.scdn.co/mp3-preview/26c25e5128fa4d217ed753c5feff17d9686347c4',
    url: 'https://open.spotify.com/track/39aHB0LHPLDZNwVhMf3DNH',
  },
  {
    id: '0jfPsVkuCCqz8A9vDkWkMr',
    title: 'Ve Junoon',
    artist: 'Mithoon, Sayeed Quadri, Subodhh Sharma',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02d8ab7965db50cf9f2ba1b89c',
    preview: 'https://p.scdn.co/mp3-preview/bc10f653c58d14f9920f8bdd3a597cbb3e9ba911',
    url: 'https://open.spotify.com/track/0jfPsVkuCCqz8A9vDkWkMr',
  },
  {
    id: '2oxJR1QaLRhLMDVZGhf2y2',
    title: 'Chann (Udta Teer)',
    artist: 'Sachin-Jigar, Arijit Singh',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02765858150b49389c64064f2c',
    preview: 'https://p.scdn.co/mp3-preview/88f3872591713ad5733ea0cd0ce5eaa66840a4ca',
    url: 'https://open.spotify.com/track/2oxJR1QaLRhLMDVZGhf2y2',
  },
  {
    id: '0H2iJVgorRR0ZFgRqGUjUM',
    title: 'Channa Mereya',
    artist: 'Pritam, Arijit Singh',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0258397d59e15b5149adf86033',
    preview: 'https://p.scdn.co/mp3-preview/9d026b4bc13afee51e8413bf3f51494a3394f1fc',
    url: 'https://open.spotify.com/track/0H2iJVgorRR0ZFgRqGUjUM',
  },
  {
    id: '0eCajpR75pDW0r64U6hP2x',
    title: 'Jo Tum Mere Ho',
    artist: 'Anuv Jain',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0272a77d038887cdc425f5ee55',
    preview: 'https://p.scdn.co/mp3-preview/3a031660b71a0f633205d140cdd63096d222213f',
    url: 'https://open.spotify.com/track/0eCajpR75pDW0r64U6hP2x',
  },
  {
    id: '1hlbywc8Jhl1FFqJxAMabE',
    title: 'Ishq',
    artist: 'Faheem Abdullah, Rauhan Malik',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e020de04fd2c7c3bdc0a1d765f5',
    preview: 'https://p.scdn.co/mp3-preview/c09d0eed5f995f7784edf47e3ac9556dabef212e',
    url: 'https://open.spotify.com/track/1hlbywc8Jhl1FFqJxAMabE',
  },
  {
    id: '2XrR0OYUdNHPoenxWnLmME',
    title: 'Sanson Ki Mala',
    artist: 'Nusrat Fateh Ali Khan',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02baab79714d224a93c1917794',
    preview: 'https://p.scdn.co/mp3-preview/7eab0576fa75189129de2494fed9c8195a084fbc',
    url: 'https://open.spotify.com/track/2XrR0OYUdNHPoenxWnLmME',
  },
  {
    id: '08GYLNhKthS3arMdXsveRI',
    title: 'Haseen',
    artist: 'Talwiinder, NDS, Rippy Grewal',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02f11ce6fc02b56993d7e8995a',
    preview: 'https://p.scdn.co/mp3-preview/98f437618d5144f48a6e9490f0a268e380778a62',
    url: 'https://open.spotify.com/track/08GYLNhKthS3arMdXsveRI',
  },
];

export const MusicShelf = () => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleTrackClick = (track: PlaylistTrack) => {
    if (playingId === track.id && audioRef.current) {
      audioRef.current.pause();
      setPlayingId(null);
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(track.preview);
    audio.volume = 0.35;
    audioRef.current = audio;

    audio.onended = () => setPlayingId(null);
    audio.onerror = () => {
      setPlayingId(null);
      window.open(track.url, '_blank', 'noopener,noreferrer');
    };

    audio
      .play()
      .then(() => {
        setPlayingId(track.id);
      })
      .catch(() => {
        setPlayingId(null);
        window.open(track.url, '_blank', 'noopener,noreferrer');
      });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-base sm:text-[17px] font-semibold font-hanken text-foreground pt-4">
        A bit more
      </h3>

      <p>
        Music and photography are two of my favorite mediums outside of code. I don&apos;t really stick to one genre so
        much as a mood that shifts every few days—from soulful acoustic tracks to upbeat late-night coding playlists. One
        of my most listened to artists at the moment is{' '}
        <a
          href={FAVORITE_ARTIST_URL}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => tinyTick()}
          className="group inline-flex items-center gap-1.5 text-foreground/95 hover:text-foreground no-underline transition-colors"
        >
          <span className="w-[17px] h-[17px] rounded-[4px] overflow-hidden bg-muted border border-black/10 dark:border-white/10 inline-flex items-center justify-center align-middle shadow-xs transition-transform duration-200 ease-out group-hover:-rotate-12 group-hover:scale-110">
            <img
              src={FAVORITE_ARTIST_IMAGE}
              alt="Arijit Singh"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </span>
          <span className="text-foreground font-medium group-hover:opacity-80 transition-opacity">
            Arijit Singh
          </span>
        </a>
        .
      </p>

      <p>
        These are some of the tracks on repeat in my{' '}
        <a
          href={PLAYLIST_URL}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => tinyTick()}
          className="text-[#059669] dark:text-[#00DC82] no-underline hover:opacity-80 transition-opacity"
        >
          Spotify playlist
        </a>
        :
      </p>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3 pt-1">
        {TRACKS.map((track) => {
          const isPlaying = playingId === track.id;

          return (
            <Tooltip key={track.id}>
              <TooltipTrigger>
                <button
                  type="button"
                  onClick={() => handleTrackClick(track)}
                  onMouseEnter={() => tinyTick()}
                  aria-label={`${isPlaying ? 'Pause' : 'Play preview for'} ${track.title} by ${track.artist}`}
                  className={`group relative w-full aspect-square rounded-[6px] border bg-neutral-100/90 dark:bg-[#161618] p-1.5 overflow-hidden cursor-pointer transition-all duration-300 shadow-xs ${
                    isPlaying
                      ? 'border-[#1DB954]/70 ring-1 ring-[#1DB954]/40'
                      : 'border-black/10 dark:border-white/10 hover:border-black/25 dark:hover:border-white/25'
                  }`}
                >
                  {/* Jewel-case top sheen */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[6px] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  />

                  {/* Circular Vinyl / CD Disc */}
                  <div
                    className={`relative w-full h-full rounded-full overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.3)] transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                      isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
                    }`}
                  >
                    <img
                      src={track.cover}
                      alt={`${track.title} — ${track.artist}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />

                    {/* Subtle radial disc glare */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.18),transparent_55%)]"
                    />

                    {/* Center CD hub + spindle hole */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[26%] h-[26%] rounded-full bg-white/30 backdrop-blur-[2px] border border-white/45 flex items-center justify-center"
                    >
                      <span className="w-[46%] h-[46%] rounded-full bg-neutral-900 dark:bg-[#0d0d0f] border border-white/25" />
                    </span>
                  </div>
                </button>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p className="font-medium">{track.title}</p>
                <p className="text-[11px] opacity-75">
                  {track.artist} {isPlaying ? '• Playing' : ''}
                </p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </div>
  );
};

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
    id: '0kNe3kmRFq7eKVlL15h7nb',
    title: 'Anuvanuvuu',
    artist: 'Sunny M.R., Arijit Singh',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e029daa4e57258767164ab09cac',
    preview: 'https://p.scdn.co/mp3-preview/608af0b8c5dfbb4c1df212d2fff458164be35d3b',
    url: 'https://open.spotify.com/track/0kNe3kmRFq7eKVlL15h7nb',
  },
  {
    id: '7cLGKaJXLFpUU7Up34vVr1',
    title: 'Tera Rastaa Chhodoon Na',
    artist: 'Vishal-Shekhar, Anusha Mani',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02dfd1ddf5b8431d6fc5210d6c',
    preview: 'https://p.scdn.co/mp3-preview/cc7551621d1f0a77e3c9336ed0bd861deb295b6e',
    url: 'https://open.spotify.com/track/7cLGKaJXLFpUU7Up34vVr1',
  },
  {
    id: '4kP69y3GKHi9tXckfgp4bK',
    title: 'For Once In My Life',
    artist: 'Stevie Wonder',
    cover: 'https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e024629fe1633a7d9460fe1e28b',
    preview: 'https://p.scdn.co/mp3-preview/fdd50098d238c4063a61c1057cc8587728fc5510',
    url: 'https://open.spotify.com/track/4kP69y3GKHi9tXckfgp4bK',
  },
  {
    id: '0XwRlvv3KlOu4HWlOH34XG',
    title: 'Lover',
    artist: 'Diljit Dosanjh',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02ef759d4ae310020a06939e99',
    preview: 'https://p.scdn.co/mp3-preview/96311034e96ad9290f55cfa9e3e9d0082f6d49fa',
    url: 'https://open.spotify.com/track/0XwRlvv3KlOu4HWlOH34XG',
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
    id: '2r32XiAWtZbT3eLUvf4pag',
    title: 'Jee Le Zaraa',
    artist: 'Vishal Dadlani, Ram Sampath',
    cover: 'https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02e8acd7446270164f4806f9d2',
    preview: 'https://p.scdn.co/mp3-preview/257e6cf9f34cd72b571e124ffd866df265f32c3d',
    url: 'https://open.spotify.com/track/2r32XiAWtZbT3eLUvf4pag',
  },
  {
    id: '6yvxu91deFKt3X1QoV6qMv',
    title: 'Arabic Kuthu',
    artist: 'Anirudh Ravichander, Jonita Gandhi',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02b6b3b7f26f0bc0e0197163a0',
    preview: 'https://p.scdn.co/mp3-preview/fa5ac33ff747d7b71a99d6ad9ca4a3aaa1cc5f1b',
    url: 'https://open.spotify.com/track/6yvxu91deFKt3X1QoV6qMv',
  },
  {
    id: '5thVzD79BxlDTYy0LfHzvu',
    title: 'Zaroor',
    artist: 'Aparshakti Khurana, Savi Kahlon',
    cover: 'https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02237d1d1fd586f53a9f6b20aa',
    preview: 'https://p.scdn.co/mp3-preview/0e95d285518b78efa81f3061bd099345193d9b90',
    url: 'https://open.spotify.com/track/5thVzD79BxlDTYy0LfHzvu',
  },
  {
    id: '5Wf61wso1rDW8lvhX6Ccry',
    title: 'Ratiyaan',
    artist: 'Hansika Pareek, Sagnik Kolay',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02e248dcc39f61806135554dbb',
    preview: 'https://p.scdn.co/mp3-preview/1f1000703abfef8c26b3b30718502cb1f8481315',
    url: 'https://open.spotify.com/track/5Wf61wso1rDW8lvhX6Ccry',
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
    id: '5NdVbWjNxxzv3SMxtINLu2',
    title: 'Nai Lagda',
    artist: 'Vishal Mishra, Asees Kaur',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e022a777a3754573e85dad3e9d7',
    preview: 'https://p.scdn.co/mp3-preview/2d5c001f32a053380b21c8820849dd7113da3d87',
    url: 'https://open.spotify.com/track/5NdVbWjNxxzv3SMxtINLu2',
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
          <span className="w-[17px] h-[17px] rounded-[4px] bg-[#d9483b] text-white text-[10px] font-bold inline-flex items-center justify-center align-middle shadow-xs transition-transform duration-200 ease-out group-hover:-rotate-12 group-hover:scale-110">
            A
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
          className="text-[#d9483b] dark:text-[#f06458] no-underline hover:opacity-80 transition-opacity"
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

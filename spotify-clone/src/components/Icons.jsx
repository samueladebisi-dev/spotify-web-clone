export const HomeIcon = ({ size = 24, filled = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {filled ? (
      <path d="M12.5 3.247a1 1 0 0 0-1 0L4 7.577V20h4.5v-6a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v6H20V7.577l-7.5-4.33z" fill="currentColor"/>
    ) : (
      <path d="M12.5 3.247a1 1 0 0 0-1 0L4 7.577V20h4.5v-6a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v6H20V7.577l-7.5-4.33zM21 8.645l-8.5-4.908a2 2 0 0 0-2 0L3 8.645v12.354a1 1 0 0 0 1 1h5.5a1 1 0 0 0 1-1v-5h3v5a1 1 0 0 0 1 1H20a1 1 0 0 0 1-1V8.645z" fill="currentColor"/>
    )}
  </svg>
);

export const SearchIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M10.533 1.279c-5.18 0-9.407 4.274-9.407 9.280s4.226 9.279 9.407 9.279c2.234 0 4.29-.78 5.907-2.069l4.558 4.57a1 1 0 0 0 1.418-1.412l-4.54-4.553a9.32 9.32 0 0 0 2.064-5.814c0-5.007-4.226-9.281-9.407-9.281zm-7.407 9.28c0-4.148 3.374-7.28 7.407-7.28s7.407 3.133 7.407 7.28-3.374 7.279-7.407 7.279-7.407-3.131-7.407-7.28z" fill="currentColor"/>
  </svg>
);

export const LibraryIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v18a1 1 0 0 1-1 1zM15.5 2.134A1 1 0 0 0 14 3v18a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V6.464a1 1 0 0 0-.5-.866l-6-3.464zM9 2a1 1 0 0 0-1 1v18a1 1 0 0 0 2 0V3a1 1 0 0 0-1-1z" fill="currentColor"/>
  </svg>
);

export const PlusIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 3a1 1 0 0 1 1 1v7h7a1 1 0 1 1 0 2h-7v7a1 1 0 1 1-2 0v-7H4a1 1 0 1 1 0-2h7V4a1 1 0 0 1 1-1z" fill="currentColor"/>
  </svg>
);

export const HeartIcon = ({ size = 24, filled = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {filled ? (
      <path d="M12 21.543 10.659 20.3C5.41 15.56 2 12.485 2 8.696 2 5.621 4.42 3.2 7.5 3.2c1.74 0 3.41.81 4.5 2.09C13.09 4.01 14.76 3.2 16.5 3.2 19.58 3.2 22 5.621 22 8.696c0 3.789-3.41 6.864-8.659 11.604L12 21.543z" fill="#1db954"/>
    ) : (
      <path d="M12 21.543 10.659 20.3C5.41 15.56 2 12.485 2 8.696 2 5.621 4.42 3.2 7.5 3.2c1.74 0 3.41.81 4.5 2.09C13.09 4.01 14.76 3.2 16.5 3.2 19.58 3.2 22 5.621 22 8.696c0 3.789-3.41 6.864-8.659 11.604L12 21.543zm0-2.155 1.03-.94C17.9 14.137 21 11.32 21 8.696c0-2.295-1.79-4.496-4.5-4.496-1.576 0-3.077.764-4.047 1.998l-.453.585-.453-.585C10.577 4.964 9.076 4.2 7.5 4.2 4.79 4.2 3 6.401 3 8.696c0 2.624 3.1 5.441 7.97 9.751L12 19.388z" fill="currentColor"/>
    )}
  </svg>
);

export const PlayIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M7.05 3.606l13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z" fill="currentColor"/>
  </svg>
);

export const PauseIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M5.7 3a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7H5.7zm10 0a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7h-2.6z" fill="currentColor"/>
  </svg>
);

export const NextIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M17.7 3a.7.7 0 0 0-.7.7v6.805L5.05 3.606A.7.7 0 0 0 4 4.212v15.576a.7.7 0 0 0 1.05.606L17 13.495V20.3a.7.7 0 0 0 .7.7h1.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7h-1.6z" fill="currentColor"/>
  </svg>
);

export const PrevIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M6.3 3a.7.7 0 0 1 .7.7v6.805l11.95-6.899A.7.7 0 0 1 20 4.212v15.576a.7.7 0 0 1-1.05.606L7 13.495V20.3a.7.7 0 0 1-.7.7H4.7a.7.7 0 0 1-.7-.7V3.7a.7.7 0 0 1 .7-.7h1.6z" fill="currentColor"/>
  </svg>
);

export const ShuffleIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M16.483 2.438a.75.75 0 0 0 0 1.5h1.729L15.033 7.12l-.002.002a5.25 5.25 0 0 0-7.427.174L5.97 8.97a.75.75 0 0 0 1.06 1.061l1.635-1.674a3.75 3.75 0 0 1 5.305-.125l-3.19 3.19.001.002a.75.75 0 0 0 1.061 1.061L14.97 9.35a3.75 3.75 0 0 1-.124 5.307L13.12 16.28l-.001.003L10 19.5v-1.5a.75.75 0 0 0-1.5 0V21a.75.75 0 0 0 .75.75H12a.75.75 0 0 0 0-1.5h-1.5l3.19-3.19.002-.001a5.25 5.25 0 0 0 .174-7.427l3.182-3.182V8.18a.75.75 0 0 0 1.5 0V3a.75.75 0 0 0-.75-.75l-1.315.188z" fill="currentColor"/>
    <path d="M3.97 4.97a.75.75 0 0 1 1.06 0l4.5 4.5a.75.75 0 0 1-1.06 1.06l-4.5-4.5a.75.75 0 0 1 0-1.06zM3.97 19.03a.75.75 0 0 0 1.06 0l3.19-3.19a.75.75 0 1 0-1.06-1.06l-3.19 3.19a.75.75 0 0 0 0 1.06z" fill="currentColor"/>
  </svg>
);

export const RepeatIcon = ({ size = 24, mode = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {mode === "one" ? (
      <path d="M0 13.335C0 17.065 3.5 20 7.5 20h1a.5.5 0 0 0 0-1h-1C4 19 1 16.508 1 13.335c0-3.174 3-5.67 6.5-5.67h8.379l-2.94 2.94a.5.5 0 0 0 .707.707l3.647-3.646a.5.5 0 0 0 0-.708L13.646 3.31a.5.5 0 0 0-.707.707l2.94 2.648H7.5C3.5 6.665 0 9.604 0 13.335zM13.5 17H12v-6.5l-2 .5v-.5L12.5 9h1v8z" fill="currentColor"/>
    ) : (
      <path d="M0 13.335C0 17.065 3.5 20 7.5 20H8v1.5a.5.5 0 0 0 .854.354l3-3a.5.5 0 0 0 0-.708l-3-3A.5.5 0 0 0 8 15.5V17H7.5C4 17 1 14.508 1 13.335c0-3.174 3-5.67 6.5-5.67H16v2.168a.5.5 0 0 0 .854.354l3-3a.5.5 0 0 0 0-.708l-3-3A.5.5 0 0 0 16 3.835V6H7.5C3.5 6 0 8.938 0 12.668v.667z" fill="currentColor"/>
    )}
  </svg>
);

export const VolumeHighIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M13.5 3.5a.75.75 0 0 0-1.095-.663L5.967 7H2.5A1.5 1.5 0 0 0 1 8.5v7A1.5 1.5 0 0 0 2.5 17h3.467l6.438 4.163A.75.75 0 0 0 13.5 20.5V3.5zm4.42 5.665a.75.75 0 0 1 .916 1.189A4.73 4.73 0 0 0 17 14.25a4.72 4.72 0 0 0 1.836 3.896.75.75 0 0 1-.916 1.188A6.22 6.22 0 0 1 15.5 14.25a6.22 6.22 0 0 1 2.42-5.085z" fill="currentColor"/>
    <path d="M21.054 7.018a.75.75 0 0 1 .985 1.131 8.225 8.225 0 0 0-2.534 6.1 8.22 8.22 0 0 0 2.534 6.102.75.75 0 1 1-.985 1.13A9.72 9.72 0 0 1 18.005 14.25a9.72 9.72 0 0 1 3.05-7.232z" fill="currentColor"/>
  </svg>
);

export const VolumeLowIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M13.5 3.5a.75.75 0 0 0-1.095-.663L5.967 7H2.5A1.5 1.5 0 0 0 1 8.5v7A1.5 1.5 0 0 0 2.5 17h3.467l6.438 4.163A.75.75 0 0 0 13.5 20.5V3.5zm4.42 5.665a.75.75 0 0 1 .916 1.189A4.73 4.73 0 0 0 17 14.25a4.72 4.72 0 0 0 1.836 3.896.75.75 0 0 1-.916 1.188A6.22 6.22 0 0 1 15.5 14.25a6.22 6.22 0 0 1 2.42-5.085z" fill="currentColor"/>
  </svg>
);

export const VolumeMuteIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M13.5 3.5a.75.75 0 0 0-1.095-.663L7.13 6.75H2.5A1.5 1.5 0 0 0 1 8.25v7.5A1.5 1.5 0 0 0 2.5 17.25H7.13l5.275 3.913A.75.75 0 0 0 13.5 20.5V3.5zM16.28 9.22a.75.75 0 0 1 1.06 0L19 10.88l1.66-1.66a.75.75 0 1 1 1.06 1.06L20.06 12l1.66 1.66a.75.75 0 1 1-1.06 1.06L19 13.06l-1.66 1.66a.75.75 0 1 1-1.06-1.06L17.94 12l-1.66-1.66a.75.75 0 0 1 0-1.06z" fill="currentColor"/>
  </svg>
);

export const QueueIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M15 4a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2h-6zm0 4a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2h-6zm0 4a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2h-6zM3 4a1 1 0 0 0 0 2h8a1 1 0 1 0 0-2H3zm0 4a1 1 0 0 0 0 2h8a1 1 0 1 0 0-2H3zm-1 5a1 1 0 0 1 1-1h6a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1zm0 4a1 1 0 0 1 1-1h6a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1z" fill="currentColor"/>
  </svg>
);

export const DotsIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M4.5 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm15 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm-7.5 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" fill="currentColor"/>
  </svg>
);

export const MusicNoteIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M20.5 2.5a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-.5.5h-6a.5.5 0 0 1-.5-.5V7a.5.5 0 0 1 .5-.5H19V3a.5.5 0 0 1 .5-.5h1zM9 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM3 9a6 6 0 1 1 12 0A6 6 0 0 1 3 9zm6 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm-6 4a6 6 0 1 1 12 0 6 6 0 0 1-12 0zm14-4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm-6 4a6 6 0 1 1 12 0 6 6 0 0 1-12 0z" fill="currentColor"/>
  </svg>
);

export const ArrowLeftIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M15.957 2.793a1 1 0 0 1 0 1.414L8.164 12l7.793 7.793a1 1 0 1 1-1.414 1.414L5.336 12l9.207-9.207a1 1 0 0 1 1.414 0z" fill="currentColor"/>
  </svg>
);

export const ArrowRightIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M8.043 2.793a1 1 0 0 0 0 1.414L15.836 12l-7.793 7.793a1 1 0 1 0 1.414 1.414L18.664 12 9.457 2.793a1 1 0 0 0-1.414 0z" fill="currentColor"/>
  </svg>
);

export const ClockIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm0 2a8 8 0 1 1 0 16A8 8 0 0 1 12 4zm1 3v5.414l3.293 3.293-1.414 1.414L11 13.414V7h2z" fill="currentColor"/>
  </svg>
);

export const SpotifyLogoIcon = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" fill="#1DB954"/>
  </svg>
);

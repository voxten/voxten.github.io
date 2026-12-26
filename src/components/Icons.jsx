const PATHS = {
    // project kinds
    "2d": <path d="M4 5h16v14H4zM4 15l5-5 4 4 2-2 5 5M15.5 9h.01" />,
    "3d": <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9" />,
    mobile: <path d="M7 3h10v18H7zM11 18h2" />,
    web: <path d="M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18" />,
    // facts
    team: <path d="M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 4.5a3.5 3.5 0 010 6M18 14.5c2.3.8 3.5 2.7 3.5 5.5" />,
    solo: <path d="M12 11a4 4 0 100-8 4 4 0 000 8zM4.500 21c0-4.500 3.500-7 7.500-7s7.500 2.500 7.500 7" />,
    engine: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
    years: <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />,
    finished: <path d="M12 3a9 9 0 100 18 9 9 0 000-18zM8 12.500l2.800 2.800L16 9.500" />,
    progress: <path d="M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3.500 2" />,
    jam: <path d="M13 2L5 14h6l-1 8 8-12h-6z" />,
    // actions
    download: <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />,
    open: <path d="M7 17L17 7M9 7h8v8" />,
    prev: <path d="M15 5l-7 7 7 7" />,
    next: <path d="M9 5l7 7-7 7" />,
    close: <path d="M6 6l12 12M18 6L6 18" />,
    expand: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
    shrink: <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />,
};

const Icon = ({ name, className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {PATHS[name]}
    </svg>
);

export default Icon;

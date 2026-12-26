import { useEffect, useRef, useState } from "react";
import { KIND_LABELS, fetchGallery } from "../../utils/projects";
import Icon from "../Icons";
import ProjectImage from "./ProjectImage";

const MAX_SHOTS = 5;
const SHOT_TIME = 1100;

// At rest a card is only artwork, a name and a type icon.
// Under the cursor (or keyboard focus) it plays through the project's screenshots.
const ProjectCard = ({ project, size, onOpen }) => {
    const [active, setActive] = useState(false);
    const [shots, setShots] = useState([]);
    const [shot, setShot] = useState(-1); // -1 = main image
    const timer = useRef(0);

    useEffect(() => {
        if (!active) return;
        let stale = false;
        fetchGallery(project.id)
            .then((urls) => !stale && setShots(urls.slice(0, MAX_SHOTS)))
            .catch(() => {});
        return () => {
            stale = true;
        };
    }, [active, project.id]);

    useEffect(() => {
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!active || !shots.length || still) {
            setShot(-1);
            return;
        }
        setShot(0);
        timer.current = setInterval(() => setShot((i) => (i + 1) % shots.length), SHOT_TIME);
        return () => clearInterval(timer.current);
    }, [active, shots]);

    const big = size.includes("is-big");

    return (
        <article
            className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-[20px] cursor-pointer ${size}`}
            style={{ "--card": project.tone, background: "color-mix(in oklab, var(--card) 50%, #000)" }}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(true)}
            onPointerLeave={() => setActive(false)}
            onFocus={() => setActive(true)}
            onBlur={() => setActive(false)}
        >
            {/* The artwork ends above the name, so logos on it stay readable */}
            <div className="absolute -z-10 inset-x-0 top-0 bottom-[17%] overflow-hidden">
                <ProjectImage project={project} className="transition-transform duration-500 ease-out group-hover:scale-[1.04]" />

                {active && shots.map((src, i) => (
                    <img
                        key={src}
                        src={src}
                        alt=""
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${i === shot ? "opacity-100" : "opacity-0"}`}
                    />
                ))}

                <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(0deg, color-mix(in oklab, var(--card) 50%, #000), transparent 42%)" }}
                />
            </div>

            {active && shots.length > 1 && (
                <div className="absolute inset-x-4 top-4 flex gap-1.5" aria-hidden="true">
                    {shots.map((src, i) => (
                        <span key={src} className={`h-1 flex-1 rounded-full ${i === shot ? "bg-white" : "bg-white/35"}`} />
                    ))}
                </div>
            )}

            {/* Not positioned on purpose: the button below stretches over the whole card, picture included */}
            <div className={`flex items-end gap-3 ${big ? "p-4 sm:p-7" : "p-3.5 sm:p-5"}`}>
                <h3 className={`flex-1 min-w-0 font-black leading-[1.05] tracking-[-0.015em] ${big ? "text-[26px] sm:text-[clamp(28px,3vw,46px)]" : "text-[17px] sm:text-[clamp(18px,1.55vw,25px)]"}`}>
                    {/* The whole card opens the preview */}
                    <button type="button" onClick={onOpen} className="text-left after:absolute after:inset-0 after:rounded-[20px] outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:-outline-offset-4 focus-visible:after:outline-white">
                        {project.name}
                        <span className="sr-only">, {KIND_LABELS[project.kind]}, see details</span>
                    </button>
                </h3>

                <span className={`grid place-items-center flex-none transition-opacity duration-200 ${project.url ? "sm:group-hover:opacity-0 sm:group-focus-within:opacity-0" : ""} ${big ? "w-12 h-12" : "max-sm:hidden w-9 h-9"}`}>
                    <Icon name={project.kind} className={big ? "w-8 h-8" : "w-6 h-6"} />
                </span>

                {project.url && (
                    <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.kind === "web" ? "Open" : "Download"} ${project.name}`}
                        className={`hidden sm:grid absolute z-10 place-items-center rounded-full bg-white text-[#101214] opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100 transition duration-200 ${big ? "right-6 bottom-6 w-14 h-14" : "right-4 bottom-4 w-11 h-11"}`}
                    >
                        <Icon name={project.kind === "web" ? "open" : "download"} className={big ? "w-6 h-6" : "w-5 h-5"} />
                    </a>
                )}
            </div>
        </article>
    );
};

export default ProjectCard;

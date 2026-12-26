import { useEffect, useRef, useState } from "react";
import { KIND_LABELS, fetchGallery, formatYears } from "../../utils/projects";
import Icon from "../Icons";
import ProjectImage from "./ProjectImage";

const roundButton = "grid place-items-center w-12 h-12 rounded-full bg-black/60 hover:bg-black/90 transition-colors";

const factsOf = (project) =>
    [
        { icon: project.kind, label: "Type", value: KIND_LABELS[project.kind] },
        project.tech && { icon: "engine", label: "Made with", value: project.tech },
        { icon: "years", label: "Years", value: formatYears(project) },
        { icon: project.solo ? "solo" : "team", label: "Team", value: project.solo ? "Solo" : "Group" },
        { icon: project.finished ? "finished" : "progress", label: "Status", value: project.finished ? "Finished" : "In development" },
        project.jam && { icon: "jam", label: "Made for", value: "Game jam" },
    ].filter((fact) => fact && fact.value);

// Big picture with arrows, thumbnails, full window mode and, for websites, the live page
const Media = ({ project, shots, expanded, setExpanded }) => {
    const [index, setIndex] = useState(0);
    const [live, setLive] = useState(false);
    const strip = useRef(null);
    const images = [...new Set([project.image, ...shots])].filter(Boolean);
    const many = images.length > 1;

    const show = (next) => {
        const wrapped = (next + images.length) % images.length;
        const thumb = strip.current?.children[wrapped];
        setLive(false);
        setIndex(wrapped);
        if (thumb) strip.current.scrollTo({ left: thumb.offsetLeft - strip.current.clientWidth / 2 + thumb.clientWidth / 2, behavior: "smooth" });
    };

    useEffect(() => {
        if (!many || live) return;
        const handleKeys = (event) => {
            const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
            if (step) {
                event.preventDefault();
                show(index + step);
            }
        };
        window.addEventListener("keydown", handleKeys);
        return () => window.removeEventListener("keydown", handleKeys);
    });

    return (
        <div className="min-w-0">
            <div className={expanded ? "fixed inset-0 z-30 bg-black" : "relative aspect-video overflow-hidden rounded-[18px] bg-black isolate"}>
                {live ? (
                    <iframe src={project.url} title={`${project.name}, live website`} className="w-full h-full bg-white" />
                ) : images.length ? (
                    <>
                        {/* Blurred copy fills the sides of images that are not 16:9 */}
                        <img src={images[index]} alt="" className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-50" />
                        <img src={images[index]} alt={`${project.name}, picture ${index + 1} of ${images.length}`} className="absolute inset-0 w-full h-full object-contain" />
                    </>
                ) : (
                    <ProjectImage project={project} />
                )}

                {many && !live && (
                    <>
                        <button type="button" aria-label="Previous picture" className={`${roundButton} absolute left-3 top-1/2 -translate-y-1/2`} onClick={() => show(index - 1)}><Icon name="prev" /></button>
                        <button type="button" aria-label="Next picture" className={`${roundButton} absolute right-3 top-1/2 -translate-y-1/2`} onClick={() => show(index + 1)}><Icon name="next" /></button>
                        <span className="absolute left-3 bottom-3 px-3 py-1.5 rounded-full bg-black/60 text-[15px] font-bold">{index + 1} / {images.length}</span>
                    </>
                )}

                {(images.length > 0 || live) && (
                    <button type="button" aria-label={expanded ? "Leave full window" : "Fill the window"} className={`${roundButton} absolute right-3 bottom-3`} onClick={() => setExpanded(!expanded)}>
                        <Icon name={expanded ? "shrink" : "expand"} />
                    </button>
                )}

                {project.kind === "web" && project.url && (
                    <button type="button" className="absolute left-1/2 -translate-x-1/2 bottom-3 min-h-[48px] px-5 rounded-full font-black whitespace-nowrap bg-white text-[#101214] shadow-lg" onClick={() => setLive(!live)}>
                        {live ? "Back to pictures" : "Try it here"}
                    </button>
                )}
            </div>

            {many && (
                <div ref={strip} className="no-scrollbar relative flex gap-2 overflow-x-auto mt-2.5 p-1 -mx-1">
                    {images.map((src, i) => (
                        <button
                            key={src}
                            type="button"
                            aria-label={`Show picture ${i + 1}`}
                            aria-current={i === index && !live}
                            onClick={() => show(i)}
                            className={`flex-none w-[104px] sm:w-[124px] aspect-video rounded-[10px] overflow-hidden transition-opacity ${i === index && !live ? "ring-[3px] ring-white" : "opacity-60 hover:opacity-100"}`}
                        >
                            <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

const GetIt = ({ project }) => {
    if (!project.url) return null;
    const web = project.kind === "web";
    const { latest } = project;
    const note = web ? project.host : [latest && `${latest.name}, ${latest.date}`, project.host && `on ${project.host}`].filter(Boolean).join(", ");

    return (
        <a href={project.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-[18px] bg-[#f4f5f6] hover:bg-white text-[#101214] px-5 py-4 transition-colors">
            <Icon name={web ? "open" : "download"} className="w-7 h-7 flex-none" />
            <span className="min-w-0">
                <span className="block font-black text-[19px] leading-tight">{web ? "Open website" : "Download latest"}</span>
                {note && <span className="block text-[15px] font-bold opacity-75 truncate">{note}</span>}
            </span>
        </a>
    );
};

// The build behind the main button is not repeated here
const Versions = ({ versions, title }) => (
    <section>
        <h3 className="font-black text-[20px] mb-3">{title}</h3>
        <ol className="relative">
            {versions.map((version, i) => (
                <li key={version.url + version.name} className="relative pl-7 pb-2 last:pb-0">
                    {i < versions.length - 1 && <span className="absolute left-[6px] top-8 -bottom-6 w-0.5 bg-white/25" />}
                    <span className="absolute left-0 top-[24px] w-3.5 h-3.5 rounded-full border-[3px] border-white bg-[var(--deep)]" />
                    <a href={version.url} target="_blank" rel="noopener noreferrer" aria-label={`Download ${version.name}, ${version.date}, from ${version.host}`} className="group/version flex items-center gap-4 rounded-[14px] bg-white/[0.08] hover:bg-white/[0.18] pl-4 pr-2.5 py-2 min-h-[60px] transition-colors">
                        <span className="flex-1 min-w-0">
                            <span className="block font-black text-lg leading-tight">{version.name}</span>
                            <span className="block text-[15px] opacity-80">{version.date}</span>
                        </span>
                        <span className="grid place-items-center flex-none w-11 h-11 rounded-full bg-white/[0.12] group-hover/version:bg-white group-hover/version:text-[#101214] transition-colors"><Icon name="download" /></span>
                    </a>
                </li>
            ))}
        </ol>
    </section>
);

const Neighbour = ({ project, direction, onOpen }) => (
    <button type="button" onClick={() => onOpen(project)} className={`group relative isolate flex-1 min-w-0 h-[112px] sm:h-[150px] rounded-[18px] overflow-hidden flex items-end gap-2 p-3.5 sm:p-5 ${direction === "next" ? "justify-end text-right" : "text-left"}`}>
        <span className="absolute inset-0 -z-10"><ProjectImage project={project} className="transition-transform duration-500 group-hover:scale-105" /></span>
        <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 to-black/20" />
        {direction === "prev" && <Icon name="prev" className="w-6 h-6 flex-none" />}
        <span className="font-black text-[16px] sm:text-[22px] leading-tight"><span className="sr-only">{direction === "next" ? "Next" : "Previous"} project: </span>{project.name}</span>
        {direction === "next" && <Icon name="next" className="w-6 h-6 flex-none" />}
    </button>
);

const ProjectModal = ({ project, list, onOpen, onClose }) => {
    const dialog = useRef(null);
    const [gallery, setGallery] = useState({ id: null, shots: [] });
    const [expanded, setExpanded] = useState(false);

    useEffect(() => {
        const element = dialog.current;
        element.showModal();
        return () => element.close();
    }, []);

    useEffect(() => {
        let stale = false;
        dialog.current.scrollTop = 0;
        setExpanded(false);
        fetchGallery(project.id)
            .then((shots) => !stale && setGallery({ id: project.id, shots }))
            .catch(() => {});
        return () => {
            stale = true;
        };
    }, [project.id]);

    const position = list.findIndex((item) => item.id === project.id);
    const previous = list[(position - 1 + list.length) % list.length];
    const next = list[(position + 1) % list.length];
    const olderVersions = project.versions.filter((version) => version !== project.latest);

    // Escape first leaves the full window picture, then closes the preview
    const handleKeyDown = (event) => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        if (expanded) setExpanded(false);
        else onClose();
    };

    return (
        <dialog
            ref={dialog}
            aria-labelledby="preview-title"
            onKeyDown={handleKeyDown}
            onClose={() => dialog.current && !dialog.current.open && onClose()}
            onClick={(event) => event.target === dialog.current && onClose()}
            style={{ "--tone": project.tone }}
            className="preview tone-bg text-[#f4f5f6] p-0 m-auto rounded-[26px] overflow-y-auto overflow-x-hidden"
        >
            <div className="p-4 sm:p-8 grid gap-8 sm:gap-11">
                <div className="flex items-start justify-between gap-4 -mb-3 sm:-mb-5">
                    <h2 id="preview-title" className="font-black tracking-[-0.02em] leading-[1.02] text-[clamp(32px,4.4vw,60px)] pt-1">{project.name}</h2>
                    <button type="button" autoFocus onClick={onClose} aria-label="Close preview" className={`${roundButton} sticky top-4 z-20 flex-none`}><Icon name="close" className="w-6 h-6" /></button>
                </div>

                <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-[auto_1fr] gap-x-8 gap-y-8 items-start">
                    <Media key={project.id} project={project} shots={gallery.id === project.id ? gallery.shots : []} expanded={expanded} setExpanded={setExpanded} />

                    <aside className="grid gap-7 lg:col-start-2 lg:row-start-1 lg:row-span-2">
                        <GetIt project={project} />
                        {olderVersions.length > 0 && <Versions versions={olderVersions} title={project.latest ? "Older versions" : "All versions"} />}
                        <dl className="grid grid-cols-2 lg:grid-cols-1 gap-x-4">
                            {factsOf(project).map((fact) => (
                                <div key={fact.label} className="flex items-center gap-3.5 py-[11px] border-t border-white/[0.14]">
                                    <Icon name={fact.icon} className="w-6 h-6 flex-none opacity-80" />
                                    <div className="min-w-0 lg:flex lg:flex-1 lg:justify-between lg:gap-3">
                                        <dt className="text-[15px] opacity-80">{fact.label}</dt>
                                        <dd className="font-black">{fact.value}</dd>
                                    </div>
                                </div>
                            ))}
                        </dl>
                    </aside>

                    {project.description && (
                        <section>
                            <h3 className="font-black text-[26px] tracking-[-0.01em] mb-3">About the project</h3>
                            <p className="text-[18px] leading-[1.6] max-w-[66ch] whitespace-pre-line">{project.description}</p>
                        </section>
                    )}
                </div>

                {list.length > 1 && (
                    <nav aria-label="Other projects" className="flex gap-3 sm:gap-4">
                        {list.length > 2 && <Neighbour project={previous} direction="prev" onOpen={onOpen} />}
                        <Neighbour project={next} direction="next" onOpen={onOpen} />
                    </nav>
                )}
            </div>
        </dialog>
    );
};

export default ProjectModal;

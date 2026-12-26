import { useEffect, useMemo, useRef, useState } from "react";
import { featuredIds } from "../constants/showcase";
import { KIND_LABELS, fetchGallery } from "../utils/projects";
import Icon from "./Icons";
import ProjectImage from "./projects/ProjectImage";

const firstSentence = (text) => text.match(/^[^.!?]+[.!?]*/)?.[0] || "";

const loadImage = (src) =>
	new Promise((resolve) => {
		const image = new Image();
		image.onload = image.onerror = () => resolve(src);
		image.src = src;
	});

const heroImage = async (project) => {
	if (project.heroImage !== null) return project.heroImage || project.image;
	if (project.hero === null) return project.image;
	const shots = await fetchGallery(project.id).catch(() => []);
	return shots[project.hero] || project.image;
};

const Header = ({ projects, onOpen }) => {
	const featured = useMemo(() => {
		const chosen = projects.filter((project) => project.featured !== null).sort((a, b) => a.featured - b.featured);
		if (chosen.length) return chosen;
		const picked = featuredIds.map((id) => projects.find((project) => project.id === id)).filter(Boolean);
		return picked.length ? picked : projects.slice(0, 10);
	}, [projects]);

	const [index, setIndex] = useState(0);
	const [layers, setLayers] = useState([]); // last one is visible, the one before fades out under it
	const shelf = useRef(null);
	const current = featured[index];

	useEffect(() => {
		if (!current) return;
		let stale = false;
		document.documentElement.style.setProperty("--tone", current.tone);
		heroImage(current)
			.then((src) => src && loadImage(src))
			.then((src) => {
				if (stale) return;
				setLayers((old) => [...old.filter((layer) => layer.id !== current.id).slice(-1), { id: current.id, src, logo: current.heroLogo }]);
			});
		return () => {
			stale = true;
		};
	}, [current]);

	const select = (next) => {
		const wrapped = (next + featured.length) % featured.length;
		const tile = shelf.current.children[wrapped];
		setIndex(wrapped);
		tile.focus({ preventScroll: true });
		shelf.current.scrollTo({ left: tile.offsetLeft - window.innerWidth * 0.3, behavior: "smooth" });
	};

	const handleKeys = (event) => {
		const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
		if (!step) return;
		event.preventDefault();
		select(index + step);
	};

	return (
		<section className="relative isolate min-h-[100svh] grid grid-rows-[1fr_auto] overflow-hidden" aria-label="Featured projects">
			{/* Clicking the picture does the same as "See the project" */}
			<div className="absolute inset-0 -z-10 cursor-pointer" style={{ background: "var(--tone)" }} onClick={() => current && onOpen(current)}>
				{layers.map((layer, i) => (
					<img
						key={layer.id}
						src={layer.src}
						alt=""
						className={`absolute inset-0 w-full h-full object-cover ${layer.logo ? "stage-logo" : "object-[70%_40%]"} ${i === layers.length - 1 ? "animate-[fade_.7s_ease-out]" : ""}`}
					/>
				))}
				<div className="stage-shade absolute inset-0" />
			</div>

			<div className="page-gutter self-end pt-32 pb-7 max-w-[860px]">
				<h1 className="font-bold text-[clamp(17px,1.5vw,20px)] leading-normal max-w-[34ch] mb-[clamp(22px,5vh,56px)]">
					Hi, I'm Voxten, a game developer and full-stack developer from Poland.
				</h1>
				{current && (
					<>
						<div aria-live="polite">
							<h2 className="font-black tracking-[-0.02em] leading-[1.02] text-[clamp(42px,7vw,96px)]">{current.name}</h2>
							<p className="mt-4 mb-6 max-w-[46ch] text-[17px] sm:text-[19px] leading-snug line-clamp-3">
								{firstSentence(current.description) || KIND_LABELS[current.kind]}
							</p>
						</div>
						<div className="flex flex-wrap gap-3">
							<button type="button" className="btn btn-light" onClick={() => onOpen(current)}>See the project</button>
							{current.url && (
								<a className="btn btn-glass" href={current.url} target="_blank" rel="noopener noreferrer">
									<Icon name={current.kind === "web" ? "open" : "download"} />
									{current.kind === "web" ? "Open website" : "Download"}
								</a>
							)}
						</div>
					</>
				)}
			</div>

			<div
				ref={shelf}
				role="tablist"
				aria-label="Choose a featured project"
				onKeyDown={handleKeys}
				className="page-gutter no-scrollbar relative flex items-end gap-3.5 overflow-x-auto pt-3.5 pb-9 min-h-[218px] max-[820px]:min-h-[170px]"
			>
				{featured.map((project, i) => (
					<button
						key={project.id}
						type="button"
						role="tab"
						aria-selected={i === index}
						aria-label={project.name}
						tabIndex={i === index ? 0 : -1}
						onClick={() => (i === index ? onOpen(project) : select(i))}
						className={`flex-none aspect-square overflow-hidden rounded-[18px] transition-[width,opacity] duration-300 outline-offset-4 ${
							i === index ? "w-[120px] min-[821px]:w-[168px] outline outline-[3px] outline-white" : "w-[88px] min-[821px]:w-[118px] opacity-70 hover:opacity-100"
						}`}
					>
						<ProjectImage project={project} />
					</button>
				))}
			</div>
		</section>
	);
};

export default Header;

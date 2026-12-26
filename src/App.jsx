import { useCallback, useEffect, useState, lazy, Suspense } from "react";

// Keep critical above-the-fold elements static for immediate paint (FCP/LCP)
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import { fetchProjects } from "./utils/projects";

const Projects = lazy(() => import("./components/Projects"));
const About = lazy(() => import("./components/About"));
const Contact = lazy(() => import("./components/Contact"));
const ProjectModal = lazy(() => import("./components/projects/ProjectModal"));

const App = () => {
	const [projects, setProjects] = useState([]);
	const [failed, setFailed] = useState(false);
	const [preview, setPreview] = useState(null); // { project, list }

	const load = useCallback(() => {
		setFailed(false);
		fetchProjects()
			.then(setProjects)
			.catch((error) => {
				console.error("Error fetching projects:", error);
				setFailed(true);
			});
	}, []);

	useEffect(load, [load]);

	useEffect(() => {
		document.body.style.overflow = preview ? "hidden" : "";
	}, [preview]);

	const open = (project, list = projects) => setPreview({ project, list });
	const close = useCallback(() => setPreview(null), []);

	return (
		<div className="tone-bg min-h-screen text-[#f4f5f6] text-[17px] transition-[background-color] duration-700">
			<Navbar />
			<main>
				<Header projects={projects} onOpen={(project) => open(project)} />
				<Suspense fallback={<div className="h-screen" />}>
					<Projects projects={projects} failed={failed} onRetry={load} onOpen={open} />
					<About />
					<Contact />
				</Suspense>
			</main>

			<Suspense fallback={null}>
				{preview && <ProjectModal {...preview} onOpen={(project) => open(project, preview.list)} onClose={close} />}
			</Suspense>
		</div>
	);
};

export default App;

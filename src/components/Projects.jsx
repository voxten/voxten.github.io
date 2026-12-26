import { useState } from "react";
import ProjectCard from "./projects/ProjectCard";
import FilterBar, { FILTERS } from "./projects/FilterBar";

// Picks card sizes so the last row is always full, on both the 4 and the 2 column grid.
// A big card takes 4 cells (3 extra), a wide one takes 2 (1 extra).
const cardSize = (index, count) => {
    const left = count % 4;
    if (left === 1 && index === 0) return "is-big";
    if (left === 2 && index === 0) return "is-big";
    if (left === 2 && index === (count > 6 ? 5 : 1)) return "is-big is-right";
    if (left === 3 && index === 0) return "is-wide";
    if (left === 0 && count > 4 && index === 0) return "is-big";
    if (left === 0 && count > 4 && index === 5) return "is-wide";
    return "";
};

const Projects = ({ projects, failed, onRetry, onOpen }) => {
    const [filter, setFilter] = useState(FILTERS[0]);
    const visible = projects.filter(filter.match);

    return (
        <section id="projects" className="page-gutter py-[clamp(56px,8vw,120px)]">
            <div className="flex flex-wrap items-end justify-between gap-5 mb-8">
                <h2 className="section-title">All projects</h2>
                <FilterBar active={filter} onChange={setFilter} />
            </div>

            {failed ? (
                <div className="py-10">
                    <p className="text-xl font-bold mb-5">The projects could not be loaded.</p>
                    <button type="button" className="btn btn-light" onClick={onRetry}>Try again</button>
                </div>
            ) : (
                <div className="project-grid">
                    {visible.map((project, i) => (
                        <ProjectCard key={project.id} project={project} size={cardSize(i, visible.length)} onOpen={() => onOpen(project, visible)} />
                    ))}
                </div>
            )}
        </section>
    );
};

export default Projects;

import Icon from "../Icons";

// Main image of a project, or a coloured tile when it has none yet
const ProjectImage = ({ project, className = "" }) =>
    project.image ? (
        <img src={project.image} alt="" loading="lazy" className={`w-full h-full object-cover ${className}`} />
    ) : (
        <span
            className={`grid place-items-center w-full h-full ${className}`}
            style={{ background: `linear-gradient(150deg, color-mix(in oklab, ${project.tone} 75%, #fff), ${project.tone} 65%)` }}
        >
            <Icon name={project.kind} className="w-2/5 h-2/5 max-w-[150px] opacity-90" />
        </span>
    );

export default ProjectImage;

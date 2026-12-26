export const FILTERS = [
    { name: "All", match: () => true },
    { name: "2D games", match: (project) => project.kind === "2d" },
    { name: "3D games", match: (project) => project.kind === "3d" },
    { name: "Web and mobile", match: (project) => project.kind === "web" || project.kind === "mobile" },
    { name: "Game jams", match: (project) => project.jam },
];

const FilterBar = ({ active, onChange }) => (
    <div className="no-scrollbar flex gap-1.5 overflow-x-auto max-w-full" role="group" aria-label="Filter projects">
        {FILTERS.map((filter) => (
            <button
                key={filter.name}
                type="button"
                aria-pressed={filter === active}
                onClick={() => onChange(filter)}
                className={`flex-none min-h-[44px] px-[18px] rounded-full font-bold transition-colors ${filter === active ? "bg-[#f4f5f6] text-[#101214]" : "bg-white/[0.09] hover:bg-white/[0.18]"}`}
            >
                {filter.name}
            </button>
        ))}
    </div>
);

export default FilterBar;

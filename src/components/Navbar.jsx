import { navLinks } from "../constants";

const Navbar = () => (
	<header className="page-gutter absolute inset-x-0 top-0 z-20 flex flex-col sm:flex-row sm:items-center justify-between gap-x-5 pt-5">
		<a href="/" className="text-2xl font-black tracking-[-0.03em]">voxten</a>
		<nav aria-label="Main">
			<ul className="flex gap-[clamp(14px,2.4vw,34px)]">
				{navLinks.map((link) => (
					<li key={link.id}>
						<a
							href={`#${link.id}`}
							className="block py-2.5 font-bold text-[15px] sm:text-[17px] hover:underline underline-offset-[6px] decoration-2"
						>
							{link.title}
						</a>
					</li>
				))}
			</ul>
		</nav>
	</header>
);

export default Navbar;

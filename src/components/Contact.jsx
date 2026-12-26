import { useState } from "react";
import emailjs from "@emailjs/browser";
import { github, gitlab, discord } from "../assets";

const EMPTY = { name: "", email: "", message: "" };

const LINKS = [
	{ name: "GitHub", handle: "@voxten", url: "https://github.com/voxten", icon: github, tile: "bg-black invert" },
	{ name: "GitLab", handle: "@voxten", url: "https://gitlab.com/voxten", icon: gitlab },
	{ name: "Discord", handle: "Voxten", url: "https://discord.com/users/461303646198562817", icon: discord },
];

const Contact = () => {
	const [form, setForm] = useState(EMPTY);
	const [loading, setLoading] = useState(false);
	const [status, setStatus] = useState("");

	const handleChange = ({ target: { name, value } }) => setForm({ ...form, [name]: value });

	const handleSubmit = (e) => {
		e.preventDefault();
		setLoading(true);
		setStatus("");

		emailjs
			.send(
				"service_mzex6uj",
				"template_gqmtyfa",
				{
					from_name: form.name,
					to_name: "Voxten",
					from_email: form.email,
					to_email: "voxterman@gmail.com",
					message: form.message,
				},
				"qLtDy2FFyPUBxeLs2"
			)
			.then(
				() => {
					setStatus("Thank you for your message! I will get back to you as soon as possible.");
					setForm(EMPTY);
				},
				(error) => {
					console.error(error);
					setStatus("Your message was not sent. Please try again later.");
				}
			)
			.finally(() => setLoading(false));
	};

	return (
		<section id="contact" className="page-gutter py-[clamp(56px,8vw,120px)] grid min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-[clamp(36px,6vw,100px)]">
			<div>
				<h2 className="section-title">Contact</h2>
				<p className="mt-5 mb-6 max-w-[36ch] text-lg">Want to build something together? Send a message or find me here.</p>
				<ul>
					{LINKS.map((link) => (
						<li key={link.name}>
							<a href={link.url} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-4 py-2.5 text-xl">
								<img src={link.icon} alt="" className={`w-9 h-9 object-contain rounded-[10px] p-1.5 ${link.tile || "bg-white"}`} />
								<span className="font-black group-hover:underline underline-offset-4 decoration-2">{link.name}</span>
								<span className="opacity-80">{link.handle}</span>
							</a>
						</li>
					))}
				</ul>
			</div>

			<form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-[18px] content-start">
				<label className="grid gap-1.5 font-bold">
					Your name
					<input className="field" name="name" autoComplete="name" value={form.name} onChange={handleChange} required />
				</label>
				<label className="grid gap-1.5 font-bold">
					Your email
					<input className="field" type="email" name="email" autoComplete="email" value={form.email} onChange={handleChange} required />
				</label>
				<label className="sm:col-span-2 grid gap-1.5 font-bold">
					Your message
					<textarea className="field resize-y" name="message" rows={6} value={form.message} onChange={handleChange} required />
				</label>
				<div className="sm:col-span-2 flex flex-wrap items-center gap-5">
					<button type="submit" className="btn btn-light disabled:opacity-60" disabled={loading}>{loading ? "Sending..." : "Send message"}</button>
					<p role="status" className="font-bold">{status}</p>
				</div>
			</form>
		</section>
	);
};

export default Contact;

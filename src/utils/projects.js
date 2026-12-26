import { firestore } from "../firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { DEFAULT_TONE, projectLooks } from "../constants/showcase";

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
const HOSTS = { "mega.nz": "MEGA", "drive.google.com": "Google Drive", "expo.dev": "Expo", "itch.io": "itch.io" };
const PLACEHOLDER_TEXT = /^(more info|coming) soon\.?$/i;

const hostOf = (url) => {
    try {
        return new URL(url).hostname.replace(/^www\./, "");
    } catch {
        return "";
    }
};

// Dates are stored either as "November 2024" or as a Firestore timestamp
const readDate = (date) => {
    if (date?.toDate) {
        const d = date.toDate();
        return { label: d.toLocaleDateString("en-US", { month: "long", year: "numeric" }), order: d.getFullYear() * 12 + d.getMonth() };
    }
    const [month = "", year = ""] = String(date || "").toLowerCase().split(" ");
    return { label: date || "", order: (Number(year) || 0) * 12 + Math.max(0, MONTHS.indexOf(month)) };
};

const readKind = (tags) => {
    if (tags.includes("Website")) return "web";
    if (tags.includes("Mobile")) return "mobile";
    return tags.includes("2D Game") ? "2d" : "3d";
};

export const KIND_LABELS = { "2d": "2D game", "3d": "3D game", mobile: "Mobile app", web: "Website" };

export const toProject = (id, data) => {
    const tags = Object.values(data.tags || {}).map((tag) => tag.name);
    const kind = readKind(tags);
    const look = projectLooks[id] || {};
    const description = (data.description || "").trim();
    const url = (kind === "web" ? data.preview_link : data.download_link) || "";

    const versions = Object.values(data.download_links || {})
        .filter((link) => link.url)
        .map((link) => {
            const { label, order } = readDate(link.date);
            const host = hostOf(link.url);
            return { name: link.version || "Build", date: label, order, url: link.url, host: HOSTS[host] || host };
        })
        .sort((a, b) => b.order - a.order);

    const latestUrl = url || versions[0]?.url || "";
    const host = hostOf(latestUrl);

    return {
        id,
        name: data.name,
        kind,
        years: tags.filter((tag) => /^20\d\d$/.test(tag)).sort(),
        solo: tags.includes("Solo Project"),
        finished: tags.includes("Finished"),
        jam: tags.includes("Game Jam"),
        tech: ["Unity", "Next.js"].find((name) => tags.includes(name)) || "",
        image: /no_photo/.test(data.image || "") ? "" : data.image || "",
        description: PLACEHOLDER_TEXT.test(description) ? "" : description,
        url: latestUrl,
        host: HOSTS[host] || host,
        latest: versions.find((version) => version.url === latestUrl) || null,
        versions,
        // Set in the local admin panel; showcase.js counts until the database has its own value
        tone: data.tone || look.tone || DEFAULT_TONE,
        hero: look.hero ?? null,
        heroImage: data.hero_image ?? null, // "" = use the main image
        heroLogo: data.hero_logo ?? Boolean(look.heroLogo),
        featured: data.featured ?? null, // place on the first screen
    };
};

export const formatYears = ({ years }) => (years.length > 1 ? `${years[0]}–${years[years.length - 1]}` : years[0] || "");

export const fetchProjects = async () => {
    const snapshot = await getDocs(query(collection(firestore, "projects"), orderBy("id", "asc")));
    return snapshot.docs.map((doc) => toProject(doc.id, doc.data()));
};

// Screenshots live in a subcollection, so they are fetched once per project, only when needed
const galleries = new Map();

export const fetchGallery = (id) => {
    if (!galleries.has(id)) {
        const request = getDocs(collection(firestore, `projects/${id}/images`))
            .then((snapshot) =>
                snapshot.docs
                    .map((doc) => doc.data())
                    .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || 0) // no order = as they come
                    .map((image) => image.url)
                    .filter(Boolean)
            )
            .catch((error) => {
                galleries.delete(id);
                throw error;
            });
        galleries.set(id, request);
    }
    return galleries.get(id);
};

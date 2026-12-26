// Starting values. Whatever is set in the local admin panel (voxten-admin) is kept in Firestore and wins over this file.
// How each project looks on the page. The key is the Firestore document id.
//   tone     - colour the page takes on when the project is selected
//   hero     - index of the gallery screenshot used as the full screen background (no value = main image)
//   heroLogo - the main image is a centred logo, so keep it clear of the title
// A project that is not listed here still works, with DEFAULT_TONE and its main image.
export const DEFAULT_TONE = "#2b3f58";

export const projectLooks = {
    1: { tone: "#7a1f0c", hero: 0 }, // War Extinctia
    2: { tone: "#2b1f63", hero: 2 }, // Puzzled Time
    3: { tone: "#8a3312" }, // Racing Game
    4: { tone: "#3a2a86", hero: 3 }, // Spirit Among the trees
    5: { tone: "#20262b", hero: 2 }, // FNAF Game
    6: { tone: "#8f2e14", heroLogo: true }, // Marsfall
    7: { tone: "#0f6a63" }, // Orbs and Spirits
    8: { tone: "#48566e" }, // Fast Break
    9: { tone: "#4d4712", hero: 1 }, // The Shovel of the Damned
    10: { tone: "#1f3f8f" }, // Helcro
    11: { tone: "#5b5410" }, // Car Salon
    12: { tone: "#24306e" }, // BingePal
    13: { tone: "#155c2c" }, // CsUnbox
    14: { tone: "#56602a", hero: 0 }, // Wiskers & Magic
};

// Projects on the first screen, in this order
export const featuredIds = ["7", "1", "14", "4", "6", "3", "2", "9", "5", "12"];

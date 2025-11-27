
import type { libraryCategories } from "./home-library";

export type BookCategory = typeof libraryCategories[number]['name'];

export const categoryToModuleMap: Record<BookCategory, string> = {
    "Vedic Corpus": "/shastra",
    "Darśanas": "/knowledge",
    "Medical Sciences": "/ayurveda",
    "Applied Sciences": "/science",
    "Law & Polity": "/research",
    "Literature & Linguistics": "/knowledge",
    "Performance Arts": "/knowledge",
    "Yoga & Tantra": "/psychology",
    "Architecture & Crafts": "/research",
    "Buddhist & Jain Canons": "/knowledge",
};

    
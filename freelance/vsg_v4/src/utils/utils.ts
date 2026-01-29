export const starObj = {
    "3": "★★★☆☆",
    "3.5": "★★★⯨☆",
    "4": "★★★★☆",
    "4.5": "★★★★⯨",
    "5": "★★★★★"
} as const;
type StarKey = keyof typeof starObj;

export function starRating(ratings?: string): string {
    if (!ratings) return "☆☆☆☆☆";

    // exact match first
    if (ratings in starObj) {
        return starObj[ratings as StarKey];
    }

    // normalize to integer string
    const floored = String(Math.floor(Number(ratings)));

    if (floored in starObj) {
        return starObj[floored as StarKey];
    }

    return "☆☆☆☆☆";
};
export function formatString(str: string): string {
    if (!str) return str
    return str
        .toLowerCase()              // Convert to lowercase
        .replace(/\s+/g, '-')        // Replace spaces with hyphens
        .replace(/[^\w\-]+/g, '');   // Remove non-alphanumeric characters
}
export function reverseFormatString(str: string): string {
    if (!str) return str
    return str[0].toUpperCase() + str.slice(1).toLowerCase()
}
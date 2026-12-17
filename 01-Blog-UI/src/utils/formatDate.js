export function formatDate(dateString) {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "";

    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

export function excerpt(text = "", maxLength = 150) {
    if (!text) return "";
    return text.length > maxLength ? text.slice(0, maxLength).trim + "..." : text;
}
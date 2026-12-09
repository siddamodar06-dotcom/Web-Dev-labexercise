

function formatName(name) {
    return name
        .trim()
        .toLowerCase()
        .split(" ")
        .filter(word => word !== "")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}


function createSlug(text) {
    return text
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-");
}


function truncateText(text, limit) {
    if (text.length <= limit) {
        return text;
    }

    return `${text.slice(0, limit)}...`;
}


function maskEmail(email) {
    const parts = email.split("@");

    if (parts.length !== 2 || !parts[0] || !parts[1]) {
        return "Invalid email";
    }

    const username = parts[0];

    if (username.length <= 2) {
        return `${username[0]}***@${parts[1]}`;
    }

    return `${username[0]}${"*".repeat(username.length - 2)}${username[username.length - 1]}@${parts[1]}`;
}




const name = formatName("  sIDHARTH dAMODAR ");
const slug = createSlug("My Portfolio Website");
const shortText = truncateText(
    "JavaScript is an interesting programming language",
    20
);
const email = maskEmail("sidharth@gmail.com");




document.getElementById("name").textContent = name;
document.getElementById("slug").textContent = slug;
document.getElementById("truncate").textContent = shortText;
document.getElementById("email").textContent = email;




console.log("Formatted Name:", name);
console.log("Slug:", slug);
console.log("Truncated Text:", shortText);
console.log("Masked Email:", email);

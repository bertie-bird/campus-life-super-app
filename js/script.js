const tips = [
    "Check for events before heading out!",
    "Bring your student ID everywhere on campus.",
    "View the dining menu when deciding where to eat.",
    "Use campus resources like tutoring and libraries.",
    "Stay organized with a weekly schedule."
];

document.getElementById("tipBtn").addEventListener("click", function() {
    const randomIndex = Math.floor(Math.random() * tips.length);
    document.getElementById("tipText").textContent = tips[randomIndex];
});
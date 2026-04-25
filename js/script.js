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

document.getElementById("apiBtn").addEventListener("click", function() {

    fetch("https://jsonplaceholder.typicode.com/posts/1")
        .then(response => response.json())
        .then(data => {
            document.getElementById("apiText").textContent = data.title;
        });

});
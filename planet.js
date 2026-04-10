function createStars() {
    const container = document.querySelector("body");
    for (let i = 0; i < 1000; i++) {
        const star = document.createElement("div");
        star.className = "star";
        star.style.width = "0.1px";
        star.style.height = "0.1px";
        star.style.top = Math.random() * 100 + "%";
        star.style.left = Math.random() * 100 + "%";
        // random is between 0 and 1 * 100 == between 0 and 100 and % is a unit 
        container.appendChild(star);
    }
}
createStars();
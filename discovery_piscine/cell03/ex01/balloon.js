const balloon = document.getElementById("balloon");

const colors = ["red", "green", "blue"];

let size = 200;
let colorIndex = 0;

// Click: grow balloon and change color
balloon.addEventListener("click", function () {
    size += 10;
    colorIndex = (colorIndex + 1) % colors.length;

    // Explosion
    if (size > 420) {
        size = 200;
    }

    updateBalloon();
});

// Mouse leaves: shrink balloon and reverse color
balloon.addEventListener("mouseleave", function () {
    size = Math.max(200, size - 5);

    colorIndex = (colorIndex - 1 + colors.length) % colors.length;

    updateBalloon();
});

// Update balloon
function updateBalloon() {
    balloon.style.width = size + "px";
    balloon.style.height = size + "px";
    balloon.style.backgroundColor = colors[colorIndex];
}

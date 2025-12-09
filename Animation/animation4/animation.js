const container = document.getElementById("wave");
const bars = 20;            // number of bars
const speed = 0.01;         // wave speed
const height = 40;          // wave amplitude

// Create bars
for (let i = 0; i < bars; i++) {
    const bar = document.createElement("div");
    container.appendChild(bar);
}

function animate() {
    const time = Date.now() * speed;

    [...container.children].forEach((bar, i) => {
        const wave = Math.sin((i * 0.5) + time);
        const scale = (wave + 1) / 2;  // normalize 0–1
        bar.style.transform = `scaleY(${0.2 + scale * 1})`;
    });

    requestAnimationFrame(animate);
}

animate();

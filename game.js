let gameArea = document.getElementById('game-area');
let scoreDisplay = document.getElementById('score');
let score = 0;

function createOrb() {
    let orb = document.createElement("div");
    orb.classList.add("orb");

    // Random horizontal position
    orb.style.left = Math.random() * (window.innerWidth - 60) + "px";

    // When smashed
    orb.onmouseover = function() {
        score++;
        scoreDisplay.textContent = score;

        createExplosion(orb.offsetLeft, orb.offsetTop);

        orb.remove();
    };

    gameArea.appendChild(orb);

    // Remove when it falls out
    setTimeout(() => orb.remove(), 3000);
}

function createExplosion(x, y) {
    const shardCount = 14; // number of glass pieces

    for (let i = 0; i < shardCount; i++) {
        let shard = document.createElement("div");
        shard.classList.add("shard");

        // Random flying direction
        const angle = Math.random() * Math.PI * 2;
        const distance = 60 + Math.random() * 40;

        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;

        shard.style.left = x + 30 + "px"; 
        shard.style.top = y + 30 + "px";

        shard.style.setProperty("--tx", tx + "px");
        shard.style.setProperty("--ty", ty + "px");

        gameArea.appendChild(shard);

        // Remove after animation ends
        setTimeout(() => shard.remove(), 700);
    }
}


// Create new orb every 700ms
setInterval(createOrb, 700);


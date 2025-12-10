console.log("TEST");

const canvas = document.getElementById("myCanvas");
canvas.focus();
const ctx = canvas.getContext("2d");


// Variables pour le delta time
let lastTime = 0;
let deltaTime = 0;
let move = 0;

canvas.addEventListener("keydown", (e) => {
    
    switch (e.key) {
        case "ArrowUp": {
            player.dirY = -1;
            break;
        }
        case "ArrowDown": {
            player.dirY = 1;
            break;
        }
        case "ArrowLeft": {
            player.dirX = -1;
            break;
        }
        case "ArrowRight": {
            player.dirX = 1;
            break;
        }
    }
    
})

canvas.addEventListener("keyup", (e) => {    
    if (e.key === "ArrowUp" && player.dirY === -1) {
        player.dirY = 0;
    } else if (e.key === "ArrowDown" && player.dirY === 1) {
        player.dirY = 0;
    } else if (e.key === "ArrowLeft" && player.dirX === -1) {
        player.dirX = 0;
    } else if (e.key === "ArrowRight" && player.dirX === 1) {
        player.dirX = 0;
    }
    
    
    // switch (e.key) {
    //     case "ArrowUp": {
    //         player.dirY += 1;
    //     }
    //     case "ArrowDown": {
    //         player.dirY -= 1;
    //     }
    //     case "ArrowLeft": {
    //         player.dirX += 1;
    //     }
    //     case "ArrowRight": {
    //         player.dirX -= 1;
    //     }
    // }
})

const player = {
    posX: canvas.width / 2,
    posY: canvas.height / 2,
    dirX: 0,
    dirY: 0,
    speed: 25,
    color: '#0CF25D',
    strokeColor: '#02735E',
    size: 32,
}

function animate(currentTime) {
    // Calcul deltaTime
    deltaTime = currentTime - lastTime;
    lastTime = currentTime;

    // Limiter le DT
    if (deltaTime > 0.1) deltaTime = 0.1;

    update(deltaTime);
    render();
    requestAnimationFrame(animate);
}

function update(dt) {

    player.posX += player.dirX * player.speed * dt
    player.posY += player.dirY * player.speed * dt

}

function render() {
    // Effacer le canvas
    ctx.fillStyle = '#bbb';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Dessiner une grille pour visualiser le mouvement
    // ctx.strokeStyle = 'rgba(233, 69, 96, 1)';
    // ctx.lineWidth = 1;
    // for (let i = 0; i < canvas.width; i += 50) {
    //     ctx.beginPath();
    //     ctx.moveTo(i, 0);
    //     ctx.lineTo(i, canvas.height);
    //     ctx.stroke();
    // }

    // Dessiner le carré

    ctx.fillStyle = player.color;
    ctx.fillRect(player.posX, player.posY, player.size, player.size);
    ctx.strokeStyle = player.strokeColor;
    ctx.strokeRect(player.posX, player.posY, player.size, player.size)

    // for (particle in particles) {
    //     ctx.fillStyle = '#e94560';
    //     let self = particles[particle]; 
    //     ctx.fillRect(self.x, self.y, size, size);
    // }
    
}

requestAnimationFrame(animate);
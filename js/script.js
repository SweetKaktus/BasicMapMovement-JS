console.log("TEST");

const canvas = document.getElementById("myCanvas");
// Permet de cibler l'écran de jeu à l'arrivée sur la page.
canvas.focus();
const ctx = canvas.getContext("2d");


// Variables pour le delta time
let lastTime = 0;
let deltaTime = 0;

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

    // Dessiner le carré
    ctx.fillStyle = player.color;
    ctx.fillRect(player.posX - player.size / 2, player.posY - player.size / 2, player.size, player.size);
    ctx.strokeStyle = player.strokeColor;
    ctx.strokeRect(player.posX - player.size / 2, player.posY - player.size / 2, player.size, player.size)
    
}

requestAnimationFrame(animate);
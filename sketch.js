let particles = [];
let numParticles = 70;

function setup() {
    let container = document.getElementById('canvas-container');
    
    // Pega o tamanho real do container
    let canvas = createCanvas(container.offsetWidth, container.offsetHeight);
    canvas.parent('canvas-container');
    
    for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle());
    }
}

function draw() {
    background(27, 58, 36, 120); 
    
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].display();
        particles[i].checkMouse();
    }
}

function windowResized() {
    let container = document.getElementById('canvas-container');
    // Força o redimensionamento exato sem travar o navegador
    if (container) {
        resizeCanvas(container.offsetWidth, container.offsetHeight);
    }
}

class Particle {
    constructor() {
        this.x = random(width);
        this.y = random(height);
        this.size = random(4, 8);
        this.speedX = random(-0.4, 0.4);
        this.speedY = random(-0.3, -1.2);
        
        let colors = [
            color(46, 204, 113, 200),
            color(39, 174, 96, 200),
            color(241, 196, 15, 180)
        ];
        this.color = random(colors);
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.y < 0) {
            this.y = height;
            this.x = random(width);
        }
        if (this.x < 0 || this.x > width) {
            this.speedX *= -1;
        }
    }

    display() {
        noStroke();
        fill(this.color);
        ellipse(this.x, this.y, this.size);
    }

    checkMouse() {
        let d = dist(mouseX, mouseY, this.x, this.y);
        if (d < 120) {
            let angle = atan2(this.y - mouseY, this.x - mouseX);
            this.x += cos(angle) * 4;
            this.y += sin(angle) * 4;
        }
    }
}

// Escutador de clique para garantir o redirecionamento suave do botão
document.addEventListener("DOMContentLoaded", function () {
    const botao = document.querySelector(".btn-principal");
    if (botao) {
        botao.addEventListener("click", function (e) {
            e.preventDefault();
            const alvo = document.querySelector(this.getAttribute("href"));
            if (alvo) {
                alvo.scrollIntoView({ behavior: "smooth" });
            }
        });
    }
});
const ANNIVERSARY = new Date('2023-12-09T00:00:00');
const audio = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
let playing = false;

function toggleAudio() {
    if(playing) { audio.pause(); musicBtn.classList.remove('playing'); musicBtn.innerHTML='<i class="fas fa-play pl-1"></i>'; }
    else { audio.play(); musicBtn.classList.add('playing'); musicBtn.innerHTML='<i class="fas fa-music"></i>'; }
    playing = !playing;
}

function startExperience() {
    document.getElementById('intro-screen').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('intro-screen').style.display = 'none';
        document.getElementById('scroll-container').style.display = 'block';
        musicBtn.style.display = 'flex';
        spawnSakura(window.innerWidth/2, window.innerHeight/2);
        initScroll();
    }, 800);
    
    audio.volume = 0.5;
    audio.play().then(() => { playing=true; musicBtn.classList.add('playing'); musicBtn.innerHTML='<i class="fas fa-music"></i>'; })
            .catch(() => { musicBtn.innerHTML='<i class="fas fa-play pl-1"></i>'; });

    setInterval(updateTimer, 1000);
    updateTimer();
}

function updateTimer() {
    const diff = new Date() - ANNIVERSARY;
    const y = Math.floor(diff / (1000*60*60*24*365));
    const d = Math.floor((diff / (1000*60*60*24)) % 365);
    const h = Math.floor((diff / (1000*60*60)) % 24);
    const s = Math.floor((diff / 1000) % 60);
    
    const html = (v,l) => `<div class="bg-white/10 p-2 rounded-xl backdrop-blur-sm border border-pink-200/20"><div class="text-2xl font-bold text-[#FFB6E5]">${v}</div><div class="text-[10px] text-pink-100 uppercase tracking-widest">${l}</div></div>`;
    document.getElementById('time-counter').innerHTML = html(y,'Years') + html(d,'Days') + html(h,'Hrs') + html(s,'Secs');
}

function initScroll() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('active'); });
    }, {threshold: 0.1});
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function calculateLove() {
    const btn = document.getElementById('calc-btn');
    const res = document.getElementById('love-result');
    btn.innerHTML = 'Analyzing...';
    setTimeout(() => {
        btn.style.display = 'none';
        res.classList.remove('hidden');
        res.innerHTML = '∞ Forever';
        spawnSakura(window.innerWidth/2, window.innerHeight/2);
    }, 1500);
}

function revealGift() {
    const box = document.getElementById('gift-box');
    box.onclick = null;
    box.querySelector('h2').innerText = "Opened!";
    document.getElementById('gift-content').classList.remove('hidden');
    setTimeout(() => document.getElementById('gift-content').classList.remove('opacity-0'), 100);
    spawnSakura(box.getBoundingClientRect().left, box.getBoundingClientRect().top);
}

function triggerPrank() {
    const box = document.getElementById('prank-box');
    box.classList.add('shake');
    setTimeout(() => {
        box.classList.remove('shake');
        openModal('party-modal');
    }, 500);
}

function openModal(id) {
    const modal = document.getElementById(id);
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        modal.children[0].classList.remove('scale-90', 'scale-95');
        modal.children[0].classList.add('scale-100');
    }, 10);
}
function closeModal(id) {
    const modal = document.getElementById(id);
    modal.classList.add('opacity-0');
    modal.children[0].classList.remove('scale-100');
    modal.children[0].classList.add('scale-95');
    setTimeout(() => modal.classList.add('hidden'), 300);
}
function openPaymentModal() { openModal('payment-modal'); }

function rotateCard(e, card) {
    const inner = card.querySelector('.photo-inner');
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width/2;
    const y = e.clientY - rect.top - rect.height/2;
    inner.style.transform = `rotateY(${x/20}deg) rotateX(${-y/20}deg)`;
}
function resetCard(card) { card.querySelector('.photo-inner').style.transform = 'none'; }

function createHeart(e) {
    if(e.target.closest('button') || e.target.closest('a') || e.target.closest('.surprise-box')) return;
    const h = document.createElement('div');
    h.classList.add('float-heart');
    h.innerText = Math.random() > 0.5 ? '💖' : '🌸';
    h.style.left = e.clientX + 'px'; h.style.top = e.clientY + 'px';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1500);
}

function spawnCakeConfetti(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    spawnSakura(rect.left + rect.width/2, rect.top);
}

/* Sakura & Confetti Engine */
const canvas = document.getElementById('canvas-bg');
const ctx = canvas.getContext('2d');
let canvasWidth, canvasHeight, particles = [];

function resize() { 
    canvasWidth = canvas.width = window.innerWidth; 
    canvasHeight = canvas.height = window.innerHeight; 
}
window.addEventListener('resize', resize); resize();

function spawnSakura(x, y) {
    for(let i=0; i<30; i++) {
        particles.push({
            x: x || Math.random() * canvasWidth,
            y: y || -20,
            vx: (Math.random()-0.5)*5, 
            vy: Math.random()*2 + 1,
            type: Math.random() > 0.3 ? 'petal' : 'confetti',
            color: ['#FFB6E5', '#FFD9F3', '#FF69B4', '#FFF'][Math.floor(Math.random()*4)],
            size: Math.random()*8 + 4,
            sway: Math.random() * 0.1,
            life: 200
        });
    }
}

// Auto spawn falling petals occasionally
setInterval(() => {
    if(document.getElementById('scroll-container').style.display === 'block') {
        if(particles.length < 100) spawnSakura(); 
    }
}, 500);

function animate() {
    ctx.clearRect(0,0,canvasWidth,canvasHeight);
    particles.forEach((p,i) => {
        p.x += p.vx + Math.sin(p.life * p.sway); 
        p.y += p.vy;
        p.life--;

        if(p.type === 'petal') {
            // Draw Petal shape
            ctx.beginPath();
            ctx.fillStyle = p.color;
            ctx.ellipse(p.x, p.y, p.size, p.size/1.5, Math.PI/4, 0, 2*Math.PI);
            ctx.fill();
        } else {
            // Draw Confetti square
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size);
        }

        if(p.life <= 0 || p.y > canvasHeight) particles.splice(i,1);
    });
    requestAnimationFrame(animate);
}
animate();
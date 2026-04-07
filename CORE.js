// --- SISTEMA DE PROTEÇÃO CORE ---
// Bloqueia clique direito, seleção e F12
document.oncontextmenu = () => false;
document.onselectstart = () => false;
document.onkeydown = (e) => {
    if(e.keyCode == 123 || (e.ctrlKey && e.shiftKey && (e.keyCode == 73 || e.keyCode == 74)) || (e.ctrlKey && e.keyCode == 85)) {
        return false;
    }
};

// --- CONTROLE MENU VR ---
function v_tgl() {
    const m = document.getElementById('m-bx-vr');
    const i = document.getElementById('h-ic');
    m.classList.toggle('active');
    i.classList.toggle('act');
}

// Fecha ao clicar no conteúdo
document.getElementById('v-main').addEventListener('mousedown', () => {
    const m = document.getElementById('m-bx-vr');
    const h = document.getElementById('h-ic');
    if(m.classList.contains('active')) {
        m.classList.remove('active');
        h.classList.remove('act');
    }
});

// --- GERADOR DE CONTEÚDO OTIMIZADO ---
function g_gen(id, q) {
    const c = document.getElementById(id);
    if(!c) return;
    const fragment = document.createDocumentFragment();
    for(let i=0; i<q; i++) {
        const d = document.createElement('div');
        d.className = 'card-vr';
        // Usando imagens placeholder com cache genérico para não parecer IA
        d.innerHTML = `<img src="https://picsum.photos/200/300?sig=${id+i}" loading="lazy" alt="vr-game-asset">`;
        
        d.onclick = () => { console.log(`Asset ${id}-${i} requisitado.`); };
        fragment.appendChild(d);
    }
    c.appendChild(fragment);
}

// --- EFEITO PARALLAX VR (MOUSE TRACKING) ---
// Faz os elementos 3D 'olharem' p/ o mouse
const vLg = document.getElementById('v-lg');
const titles = document.querySelectorAll('.t-sc-vr');

document.addEventListener('mousemove', (e) => {
    // Calcula a posição do mouse em relação ao centro da tela (-0.5 a 0.5)
    const ax = (e.clientX / window.innerWidth) - 0.5;
    const ay = (e.clientY / window.innerHeight) - 0.5;

    // Intensidade da rotação (maior = mais sensível)
    const intensity = 20; 

    // Aplica rotação na logo
    if(vLg) {
        vLg.style.transform = `rotateY(${ax * intensity}deg) rotateX(${-ay * intensity}deg)`;
    }

    // Aplica rotação suave nos títulos das seções
    titles.forEach(title => {
        title.style.transform = `rotateY(${ax * (intensity/2)}deg) rotateX(${-ay * (intensity/2)}deg) translateZ(10px)`;
    });
});


// Inicialização do Sistema
window.onload = () => {
    g_gen('s1', 20); // Projetos
    g_gen('s2', 25); // Online
    g_gen('s3', 30); // Populares
    g_gen('s4', 29); // Destaques
    console.log("Vortex Core VR: Online e Protegido.");
};

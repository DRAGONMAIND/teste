                                                                                                                                                                                                                                                                                                                                                    

// BLOQUEIOS DE SEGURANÇA 
document.addEventListener('contextmenu', event => event.preventDefault()); // Desativa clique direito

document.addEventListener('keydown', function(e) {
    //Bloqueia F12
    if (e.key === "F12") { e.preventDefault(); return false; }
    // Bloqueia Ctrl+Shift+I 
    if (e.ctrlKey && e.shiftKey && e.key === "I") { e.preventDefault(); return false; }
    // Bloqueia Ctrl+Shift+J 
    if (e.ctrlKey && e.shiftKey && e.key === "J") { e.preventDefault(); return false; }
    // Bloqueia Ctrl+U 
    if (e.ctrlKey && e.key === "u") { e.preventDefault(); return false; }
    // Bloqueia Ctrl+S
    if (e.ctrlKey && e.key === "s") { e.preventDefault(); return false; }
    // Bloqueia Ctrl+C
    if (e.ctrlKey && e.key === "c") { e.preventDefault(); return false; }
});

// LÓGICA DO LEITOR DE MÚSICA
const _0x1a = document.getElementById('bg-music');
const _0x2b = document.getElementById('play-pause-btn');

function _initAudio() {
    _0x1a.play().then(() => {
        _0x2b.innerText = "PAUSAR MÚSICA";
        document.removeEventListener('click', _initAudio);
    }).catch(err => {
        console.clear(); 
    });
}

document.addEventListener('click', _initAudio);

function _toggle() {
    if (_0x1a.paused) {
        _0x1a.play();
        _0x2b.innerText = "PAUSAR MÚSICA";
    } else {
        _0x1a.pause();
        _0x2b.innerText = "TOCAR MÚSICA";
    }
}

_0x2b.addEventListener('click', _toggle);


setInterval(function() {
    (function(){ return false; }['constructor']('debugger')());
}, 100);

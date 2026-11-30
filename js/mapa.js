(() => {
    const marco = document.getElementById("mapa-ecoruta");
    if (!marco) return;

    // En desarrollo, Vite y el intermediario local sirven el mismo componente.
    if (["localhost", "127.0.0.1"].includes(window.location.hostname)) {
        marco.src = "http://localhost:5173/mapa.html";
    }
    const origenMapa = new URL(marco.src, window.location.href).origin;
    window.addEventListener("message", (evento) => {
        if (evento.source !== marco.contentWindow || evento.origin !== origenMapa) return;
        if (evento.data?.tipo !== "ecoruta:altura-mapa") return;
        const altura = evento.data.altura;
        if (Number.isFinite(altura) && altura > 0 && altura <= 10000) {
            marco.style.height = `${Math.ceil(altura)}px`;
        }
    });
})();

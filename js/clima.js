document.querySelectorAll("iframe[data-clima]").forEach((marco) => {
    if (["localhost", "127.0.0.1"].includes(location.hostname)) marco.src = "http://localhost:5173/clima.html";
    const origen = new URL(marco.src, location.href).origin;
    window.addEventListener("message", (evento) => {
        if (evento.source !== marco.contentWindow || evento.origin !== origen || evento.data?.tipo !== "ecoruta:altura-clima") return;
        const altura = evento.data.altura;
        if (Number.isFinite(altura) && altura > 0 && altura <= 10000) marco.style.height = `${Math.ceil(altura)}px`;
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const contenedorGuardadas = document.getElementById("cartas-guardadas");
    if (!contenedorGuardadas) {
        return;
    }

   
    const cartasGuardadasJSON = localStorage.getItem("Carta guardada") || "[]";
    let cartasGuardadasArray = [];

    try {
        const parsed = JSON.parse(cartasGuardadasJSON);
        cartasGuardadasArray = Array.isArray(parsed) ? parsed : [];
    } catch {
        cartasGuardadasArray = [];
    }

   
    const cartas = [];
    cartasGuardadasArray.forEach(c => {
        cartas.push(new Carta(c.code, c.value, c.suit ?? c.suite, c.image));
    });

    
    function renderizarCartas(arrayCartas) {
        contenedorGuardadas.innerHTML = "";
        arrayCartas.forEach(carta => {
            contenedorGuardadas.appendChild(carta.createHtmlElement());
        });
    }

    renderizarCartas(cartas);

    const btnCodeAsc = document.getElementById("orden-code-asc");
    const btnCodeDesc = document.getElementById("orden-code-desc");
    const btnValueAsc = document.getElementById("orden-value-asc");
    const btnValueDesc = document.getElementById("orden-value-desc");
    const btnInicio = document.getElementById("inicio");

    btnCodeAsc.addEventListener("click", () => {
        cartas.sort((a, b) => a.code.localeCompare(b.code));
        renderizarCartas(cartas);
    });

    btnCodeDesc.addEventListener("click", () => {
        cartas.sort((a, b) => b.code.localeCompare(a.code));
        renderizarCartas(cartas);
    });

    btnValueAsc.addEventListener("click", () => {
        cartas.sort((a, b) => a.value - b.value);
        renderizarCartas(cartas);
    });

    btnValueDesc.addEventListener("click", () => {
        cartas.sort((a, b) => b.value - a.value);
        renderizarCartas(cartas);
    });
    
    btnInicio.addEventListener("click", () => {
        window.location.href = "./index.html";
    });
});


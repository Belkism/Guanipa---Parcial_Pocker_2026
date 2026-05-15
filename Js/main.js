let paginaActual = 1;

async function renderizarCartas(pagina) {
    
        const response = await fetch('https://deckofcardsapi.com/api/deck/new/draw/?count=6');
        
        if (!response.ok) {
            throw new Error('Error al obtener las cartas');
        }

        const data = await response.json();
        const contenedor = document.getElementById('cartas');
        contenedor.innerHTML = '';

        const misCartas = data.cards.map(item => {
            return new Carta(
                item.code,
                item.value,
                item.suit,
                item.image
            );
        });

        misCartas.forEach(carta => {
            const cardElement = carta.createHtmlElement();
            contenedor.appendChild(cardElement);
        });

        if (misCartas.length === 0) {
            contenedor.innerHTML = '<p>No hay más cartas para mostrar.</p>';
        }

        document.getElementById('anterior').disabled = pagina === 1;
        document.getElementById('siguiente').disabled = misCartas.length === 0;
        return misCartas.length;

    }


window.addEventListener("load", () => {
    renderizarCartas(paginaActual);

    document.getElementById('siguiente').addEventListener('click', async () => {
        paginaActual++;
        await renderizarCartas(paginaActual);
    });

    document.getElementById('anterior').addEventListener('click', async () => {
        if (paginaActual > 1) {
            paginaActual--;
            await renderizarCartas(paginaActual);
        }
    });
});
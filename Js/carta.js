class Carta {
    code;
    value;
    suit;
    imagen;
    constructor(code, value, suit, image){
        this.code = code;
        this.value = value;
        this.suit = suit;
        this.image = image
    }
    toJsonString(){
        return JSON.stringify(this);
    }
    static createFromJsonString(json){
        const obj = JSON.parse(json);
        return new Carta(obj.code, obj.value, obj.suit, obj.image);
    }

    static createFromJsonString(json){
        const obj = JSON.parse(json);
        return new Carta(obj.code, obj.value, obj.suit, obj.image);
    }
    createHtmlElement(){
        const div = document.createElement("div");
        div.classList.add("carta-container");
        div.innerHTML = `
            <p>${this.code}</p>
            <img src="${this.image}" alt="${this.code}" style="cursor:pointer">
            <p>suite: $${this.suit}</p>
            <p>value: $${this.value}</p>
            <button class ="btn-guardar">Guardar</button>
        `;
        const imagen = div.querySelector("img");
        imagen.addEventListener("click", () => {
            window.open(this.image, "_blank");
        });

        const botonGuardar = div.querySelector(".btn-guardar");
        botonGuardar.addEventListener("click", () => {
            this.guardarCarta();
        });


        return div;
    }


    
    guardarCarta(){
        const guardadas = localStorage.getItem("Carta guardada") || "[]";
        const guardadasArray = JSON.parse(guardadas);

        const yaExiste = guardadasArray.some(carta => carta.code === this.code);
        if (!yaExiste) {
            guardadasArray.push({
                code: this.code,
                value: this.value,
                suit: this.suit,
                image: this.image
            });
            localStorage.setItem("Carta guardada", JSON.stringify(guardadasArray));
            alert(`Carta ${this.code} guardada`);
        } else {
            alert(`Carta ${this.code} ya estaba guardada`);
        }
    }






}
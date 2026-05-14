const board = document.getElementById("board");
const scoreText = document.getElementById("score");

let score = 0;

const cardsData = [

    /* ABEJORRO */

    {
        type:"image",
        match:"abejorro",
        content:"img/abeja1.png"
    },

    {
        type:"text",
        match:"abejorro",
        content:"Abejorro: gran polinizador y cuerpo peludo."
    },

    /* MELIPONA */

    {
        type:"image",
        match:"melipona",
        content:"img/abeja2.png"
    },

    {
        type:"text",
        match:"melipona",
        content:"Meliponas: abejas sin aguijón que producen miel."
    },

    /* ORQUIDEAS */

    {
        type:"image",
        match:"orquidea",
        content:"img/abeja3.png"
    },

    {
        type:"text",
        match:"orquidea",
        content:"Abeja de orquídeas: colores metálicos."
    },

    /* SUDOR */

    {
        type:"image",
        match:"sudor",
        content:"img/abeja4.png"
    },

    {
        type:"text",
        match:"sudor",
        content:"Abejas del sudor: pequeñas y atraídas por la sal."
    },

    /* CORNUDA */

    {
        type:"image",
        match:"cornuda",
        content:"img/abeja5.png"
    },

    {
        type:"text",
        match:"cornuda",
        content:"Abeja cornuda: ayuda a polinizar flores."
    },

    /* REINA */

    {
        type:"image",
        match:"reina",
        content:"img/reina.png"
    },

    {
        type:"text",
        match:"reina",
        content:"Reina: pone huevos y lidera la colmena."
    },

    /* ZANGANO */

    {
        type:"image",
        match:"zangano",
        content:"img/zangano.png"
    },

    {
        type:"text",
        match:"zangano",
        content:"Zángano: fecunda a la abeja reina."
    },

    /* OBRERA */

    {
        type:"image",
        match:"obrera",
        content:"img/obrera.png"
    },

    {
        type:"text",
        match:"obrera",
        content:"Obrera: recolecta néctar y protege la colmena."
    }

];

/* MEZCLAR */

cardsData.sort(() => Math.random() - 0.5);

let flippedCards = [];

let lockBoard = false;

/* CREAR TARJETAS */

cardsData.forEach(data => {

    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `

        <div class="card-inner">

            <div class="face front">
                🐝
            </div>

            <div class="face back">

                ${
                    data.type === "image"

                    ?

                    `<img src="${data.content}" alt="">`

                    :

                    `<div class="info">${data.content}</div>`
                }

            </div>

        </div>
    `;

    card.dataset.match = data.match;

    card.addEventListener("click", () => {

        flipCard(card);
    });

    board.appendChild(card);
});

/* GIRAR */

function flipCard(card){

    if(lockBoard) return;

    if(card.classList.contains("flipped")) return;

    card.classList.add("flipped");

    flippedCards.push(card);

    if(flippedCards.length === 2){

        checkMatch();
    }
}

/* VALIDAR */

function checkMatch(){

    lockBoard = true;

    const [card1, card2] = flippedCards;

    const isMatch =
    card1.dataset.match === card2.dataset.match;

    if(isMatch){

        card1.classList.add("match");
        card2.classList.add("match");

        score++;

        scoreText.textContent =
        `Parejas: ${score}/8`;

        flippedCards = [];

        lockBoard = false;

        if(score === 8){

            setTimeout(() => {

                alert("🐝 ¡Excelente! Has encontrado todas las parejas.");

            }, 400);
        }

    }else{

        setTimeout(() => {

            card1.classList.remove("flipped");
            card2.classList.remove("flipped");

            flippedCards = [];

            lockBoard = false;

        }, 800);
    }
}
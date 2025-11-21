const quotes = [
    {text: "Ganhar não é tudo, mas querer ganhar é.", author: "Vince Lombardi"},
    {text: "Sempre parece impossível até que seja feito.", author: "Nelson Mandela"},
    {text: "Transforme suas feridas em sabedoria!", author: "Oprah Winfrey"},
    {text: "Eles sempre dizem que o tempo muda as coisas, mas na verdade você mesmo tem que mudar.", author: "Andy Warhol"},
    {text: "Quem olha para fora sonha, quem olha para dentro desperta.", author: "Carl Jung"},
    {text: "É bem melhor pensar sem falar do que falar sem pensar.", author: "Jô Soares"},
    {text: "O caminho da sabedoria é não ter medo de errar.", author: "Paulo Coelho"},
    {text: "Quando algo é importante o suficiente, você realiza, mesmo que as chances não estejam a seu favor.", author: "Elon Musk"},
];

// 2. conexão com o DOM (HTML)
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const quoteCount = document.getElementById("quote-count");
const newQuoteBtn = document.getElementById("new-quote-btn");

// 3. funções de logica

// Cria uma variavel global (acessivel para todas as funções) que controla
// o indice da ultima citaçao exibida
let lastIndex = -1; 

// Cria uma variavel global que armazena o numero de citaçoes geradas
let quoteCounter = 0;

function updateDOM(quoteObject) {
    // Pega o texto do objeto e o insere no elemento <p id="quote-text">
    quoteText.textContent = quoteObject.text;

    // Pega o autor do objeto e p insere no elemento <p id="quote-author">
    // Concatenamos a string "- " na frente para o formato correto
    quoteAuthor.textContent = `- ${quoteObject.author}`;

    // Pega o contador de citaçoes geradas e o nsere no elemento <p id="quote-count">
    // Conectamos a string "citação  Geradas: " na frente para o formato correto
    quoteCount.textContent = `Citações Geradas: ${quoteCounter}`; 

    // Registra a citação na console do navegador
    console.log(`${quoteObject.text} - ${quoteObject.author}`);
}


function generateQuote() {
    let randomIndex;

    // "Math.random()" gera um numero aleatorio inteiro entre 0 e 1.
    // "Math.random()" * quotes.length" mutiplica o numero aleatorio pelo
    // tamanho do vetor de citaçoes.
    // "Math.floor" arredonda o numero para o redondo mais proximo para baixo
    // (ex: 7.9 vira 7), garantindo que seja um indice valido dentro do vetor.
    // Ex: Math.floor(0.75 * 8) = 6

    // O loop 'white' garente que o codigo dentro dele so pare
    // quando a condiçao for FALSA (ou seja, quando for um indice diferente)
    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === lastIndex); // Repetir se o novo indice for igual ao anterior

    // Atualização da variavel de estado
    // agora que temos a indice diferente do anaterior, ele se torna o ultimo indice utilizado:
    lastIndex = randomIndex;

    // Incrementa o contador global que controla o numero de citações geradas
    quoteCounter++;

    const randomQuote = quotes[randomIndex];

    updateDOM(randomQuote);
}

// 4. coneção do eventos

// Associa a função generateQuote() ao clicar no botao
newQuoteBtn.addEventListener("click", generateQuote);

// Chama a função uma vez para exibir a primeira citação ao carregar a pagina
generateQuote();
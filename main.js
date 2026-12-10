const SwipeGameCard = document.querySelector('#SwipeGameCard');
const SwipeGameBody = document.querySelector('#SwipeGameBody');
const SwipeGameResults = document.querySelector('#SwipeGameResults');

const biasesAndStereotypes = [
  { example: "Mensen met een accent worden minder competent geacht.", type: "vooroordeel" },
  { example: "Vrouwen zijn emotioneler dan mannen.", type: "stereotype" },
  { example: "Iemand die op een CV een buitenlandse naam heeft, krijgt minder snel een uitnodiging voor een gesprek.", type: "vooroordeel" },
  { example: "Aziatische studenten zijn goed in wiskunde.", type: "stereotype" },
  { example: "Oudere werknemers kunnen niet goed omgaan met nieuwe technologie.", type: "stereotype" },
  { example: "Mensen die aan de rand van de stad wonen, zijn minder betrouwbaar.", type: "vooroordeel" },
  { example: "Mannen kunnen niet goed luisteren.", type: "stereotype" },
  { example: "Iemand met een tatoeage wordt sneller als crimineel gezien.", type: "vooroordeel" },
  { example: "Blonde vrouwen zijn minder intelligent.", type: "stereotype" },
  { example: "Mensen met overgewicht hebben geen zelfdiscipline.", type: "vooroordeel" },
  { example: "Nederlanders zijn altijd direct en zakelijk.", type: "stereotype" },
  { example: "Mensen met een handicap zijn altijd afhankelijk van anderen.", type: "vooroordeel" },
  { example: "Zwarte mensen zijn van nature beter in sport.", type: "stereotype" },
  { example: "Mensen die vegetariër zijn, zijn overdreven idealistisch.", type: "vooroordeel" },
  { example: "Italianen zijn altijd luidruchtig en chaotisch.", type: "stereotype" },
  { example: "Iemand met een hijab wordt minder snel als professional gezien.", type: "vooroordeel" },
  { example: "Engineers zijn sociaal onhandig.", type: "stereotype" },
  { example: "Mensen die in een uitkering zitten, willen niet werken.", type: "vooroordeel" },
  { example: "Verpleegkundigen zijn altijd vrouw.", type: "stereotype" },
  { example: "Mensen uit Oost-Europa komen alleen naar het Westen om te profiteren.", type: "vooroordeel" },
  { example: "Jonge mensen zijn lui en gehecht aan hun telefoon.", type: "stereotype" },
  { example: "Iemand die later is afgestudeerd, is minder slim.", type: "vooroordeel" },
  { example: "Vrouwen kunnen niet goed autorijden.", type: "stereotype" },
  { example: "Mensen met een lage opleiding zijn minder waard in de samenleving.", type: "vooroordeel" },
  { example: "Politici zijn allemaal corrupt.", type: "stereotype" },
  { example: "Mensen met een donkere huidskleur zijn gevaarlijker.", type: "vooroordeel" },
  { example: "Homoseksuele mannen zijn kapper of modeontwerper.", type: "stereotype" },
  { example: "Mensen die weinig geld hebben, zijn minder hygiënisch.", type: "vooroordeel" },
  { example: "Schotten zijn zuinig.", type: "stereotype" },
  { example: "Mensen met een psychische aandoening zijn gevaarlijk en onvoorspelbaar.", type: "vooroordeel" }
];

// boolean array of awnsers correct or false
const gameResults = []

let gameRunTime;
let currentX;
let offsetPx;

const setCardGame = () => {
    const option = biasesAndStereotypes[Math.floor(Math.random() * biasesAndStereotypes.length)]

    SwipeGameBody.textContent = option.example

const score = gameResults.reduce((acc, value) => {
    if (value) {
        acc.correct++;
    } else {
        acc.incorrect++;
    }
    return acc;
}, { correct: 0, incorrect: 0, acc: gameResults.length });

    // temporary display in console
    console.log(score)

    SwipeGameResults.innerHTML = Object.entries(score).map(([key, value]) => `
        <tr>
            <th>${key}</th>
            <td>${value}</td>
        </tr>
        `).join('')
}

const checkAwnser = (cardQuestion, awnser) => {
    const question = biasesAndStereotypes.find(q => q.example == cardQuestion);

    return question.type == awnser
}

const releaseCard = () => {
    clearInterval(gameRunTime);
    document.removeEventListener('mouseup', releaseCard);

    if (Math.abs(offsetPx) > 300) {
        const isCorrect = checkAwnser(SwipeGameBody.textContent, offsetPx > 0 ? "vooroordeel" : "stereotype")
        gameResults.push(isCorrect)

        if (isCorrect) {
            confetti();
        }

        setCardGame();
    }

    SwipeGameCard.style.transform = `translateX(0px)`;
};

const dragCard = (e) => {
    document.addEventListener('mouseup', releaseCard);

    const startX = e.clientX;
    gameRunTime = setInterval(() => {
        offsetPx = currentX - startX;
        SwipeGameCard.style.transform = `translateX(${offsetPx}px) translateY(${Math.abs(offsetPx) / 7}px) rotate(${offsetPx / 50}deg)`;
    }, 10);
}

SwipeGameCard.addEventListener('mousedown', (e) => dragCard(e));

document.addEventListener('mousemove', (e) => {
    currentX = e.clientX;
});

setCardGame();
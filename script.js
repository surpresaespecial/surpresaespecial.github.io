const questions = [
    {
        q: "Onde foi nosso primeiro encontro?",
        options: ["Praça", "Cinema", "Restaurante", "Parque"],
        correct: 1 // Índice da resposta certa (0, 1, 2...)
    },
    {
        q: "Qual dessas coisas é mais provável acontecer em um encontro nosso?",
        options: ["Uma criança incomodar a gente", "Um velho encher nosso saco", "Uma família de bebâdos ficar puxando assunto na fila de uma carreta", "Todas as anteriores, e um pouco pior 🥰"],
        correct: 3
    },
    {
        q: "Qual o melhor filme já produzido na face da terra?",
        options: ["Velozes e Furiosos", "Invocação do Mal 4", "Lorax 😎", "Titanic"],
        correct: 2
    },
    {   q: "Qual é nosso compromisso da madrugada ?",
        options: ["Maratonar minisséries suspeitas", "Chutar crianças", "Usar bomba 🤫", "Dormir"],
        correct: 0
    },
    {
        // A ÚLTIMA PERGUNTA (PLOT TWIST)
        q: "O que eu mais amo em você?",
        options: ["Seu sorriso", "Sua inteligência", "Seu carinho", "TUDO ISSO E MAIS!"],
        correct: 4, // O índice que dispara o final
        isFinal: true // Marcação especial
    }
];
let counter = 0;
let currentStep = 0;
const quizBox = document.getElementById('quiz-box');
const surpriseBox = document.getElementById('surprise-box');
const optionsContainer = document.getElementById('options-container');
const questionText = document.getElementById('question-text');
const progressBar = document.getElementById('progress-bar');
const statusMsg = document.getElementById('status-msg');

function loadQuestion() {
    const data = questions[currentStep];
    questionText.innerText = data.q;
    optionsContainer.innerHTML = '';
    statusMsg.innerText = '';
    
    // Atualiza barra de progresso
    const progress = ((currentStep) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;

    data.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index, btn, data);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selected, btn, data) {
    // Lógica para a PERGUNTA FINAL
    if (data.isFinal) {
        // Se acertou a opção "Gatilho" (ex: TUDO ISSO)
        if (selected === data.correct) {
            btn.classList.add('correct');
            launchConfetti();
            setTimeout(showSurprise, 1000);
        } else {
            // Se clicou nas outras opções "fofas", apenas desabilita visualmente sem erro grave
            btn.style.background = "#d1ccc0"; 
            btn.style.color = "#fff";
            btn.disabled = true;
            counter++;
            statusMsg.innerText = "Quase isso... tente de novo!";
            console.log(counter);
            if (counter >=4 ) {
                statusMsg.innerText = "A resposta certa era a última mesmo! ❤️";
                launchConfetti();
                setTimeout(showSurprise, 1500);
            }
        }
        return;
    }

    // Lógica para PERGUNTAS NORMAIS
    if (selected === data.correct) {
        btn.classList.add('correct');
        statusMsg.innerText = "Acertou! 😍";
        disableAllButtons();
        setTimeout(() => {
            currentStep++;
            if (currentStep < questions.length) {
                loadQuestion();
            } else {
                showSurprise();
            }
        }, 1200);
    } else {
        btn.classList.add('wrong');
        btn.disabled = true; // Bloqueia a errada
        statusMsg.innerText = "Quase isso... tente de novo!";
    }
}

function disableAllButtons() {
    const btns = document.querySelectorAll('#options-container button');
    btns.forEach(b => b.disabled = true);
}

function showSurprise() {
    quizBox.style.display = 'none';
    progressBar.parentElement.style.display = 'none';
    surpriseBox.classList.remove('hidden');
    launchConfetti(); // Chuva de confetes
}

// Efeito de Confetes (usa a biblioteca importada no HTML)
function launchConfetti() {
    var duration = 3 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
}

// Iniciar
loadQuestion();
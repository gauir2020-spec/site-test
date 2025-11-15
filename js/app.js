// ========================================
// BANCO DE PERGUNTAS - 20 QUESTÕES
// ========================================

const perguntas = [
    {
        pergunta: "Qual é o nome desta organela que produz energia?",
        imagem: "images/mitocondria.png", // ADICIONE SUA IMAGEM AQUI
        alternativas: [
            "NÚCLEO",
            "CITOPLASMA",
            "RIBOSSOMO",
            "MITOCÔNDRIA"
        ],
        respostaCorreta: 3
    },
    {
        pergunta: "O que a MEMBRANA CELULAR faz?",
        imagem: "images/plasma-membrane.png", // ADICIONE SUA IMAGEM AQUI
        alternativas: [
            "Produz energia",
            "Controla o que entra e sai",
            "Armazena DNA",
            "Faz fotossíntese"
        ],
        respostaCorreta: 1
    },
    {
        pergunta: "Onde fica guardado o DNA da célula?",
        imagem: "images/nucleo.png",
        alternativas: [
            "NÚCLEO",
            "MITOCÔNDRIA",
            "CITOPLASMA",
            "RIBOSSOMO"
        ],
        respostaCorreta: 0
    },
    {
        pergunta: "Qual organela produz PROTEÍNAS?",
        imagem: "images/ribossomo.png",
        alternativas: [
            "Vacúolo",
            "Lisossomo",
            "Ribossomo",
            "Complexo de Golgi"
        ],
        respostaCorreta: 2
    },
    {
        pergunta: "Como chamamos a 'USINA DE ENERGIA' da célula?",
        imagem: "images/mitocondria.png",
        alternativas: [
            "Núcleo",
            "Mitocôndria",
            "Membrana",
            "Citoplasma"
        ],
        respostaCorreta: 1
    },
    {
        pergunta: "Qual organela DIGERE restos dentro da célula?",
        imagem: "images/lisossomo.png",
        alternativas: [
            "Ribossomo",
            "Lisossomo",
            "Centríolo",
            "Cloroplasto"
        ],
        respostaCorreta: 1
    },
    {
        pergunta: "O que o COMPLEXO DE GOLGI faz?",
        imagem: "images/complexo de golgi.png",
        alternativas: [
            "Produz energia",
            "Empacota proteínas",
            "Armazena água",
            "Faz fotossíntese"
        ],
        respostaCorreta: 1
    },
    {
        pergunta: "O que é o CITOPLASMA?",
        imagem: "images/citoplasma.png",
        alternativas: [
            "O líquido dentro da célula",
            "A membrana externa",
            "O núcleo",
            "Uma organela"
        ],
        respostaCorreta: 0
    },
    {
        pergunta: "Qual estrutura as células VEGETAIS têm e as animais NÃO?",
        imagem: "images/Parede celular.png",
        alternativas: [
            "Núcleo",
            "Mitocôndria",
            "Parede celular",
            "Membrana celular"
        ],
        respostaCorreta: 2
    },
    {
        pergunta: "Onde acontece a FOTOSSÍNTESE nas plantas?",
        imagem: "images/cloroplasto.png",
        alternativas: [
            "Mitocôndria",
            "Cloroplasto",
            "Núcleo",
            "Vacúolo"
        ],
        respostaCorreta: 1
    },
    {
        pergunta: "O que os VACÚOLOS armazenam?",
        imagem: "images/vacúolos.png",
        alternativas: [
            "DNA",
            "Proteínas",
            "Água e nutrientes",
            "Energia"
        ],
        respostaCorreta: 2
    },
    {
        pergunta: "Qual organela transporta substâncias na célula?",
        imagem: "images/retículo endoplasmático.png",
        alternativas: [
            "Retículo endoplasmático",
            "Núcleo",
            "Lisossomo",
            "Centríolo"
        ],
        respostaCorreta: 0
    },
    {
        pergunta: "Os CENTRÍOLOS ajudam na:",
        imagem: "images/centriolos.png",
        alternativas: [
            "Digestão",
            "Divisão celular",
            "Fotossíntese",
            "Respiração"
        ],
        respostaCorreta: 1
    },
    {
        pergunta: "Onde ocorre a RESPIRAÇÃO CELULAR?",
        imagem: "images/mitocôndrias.png",
        alternativas: [
            "Núcleo",
            "Mitocôndrias",
            "Ribossomos",
            "Lisossomos"
        ],
        respostaCorreta: 1
    },
    {
        pergunta: "O que acontece se a membrana celular quebrar?",
        imagem: "images/membrana celular quebrar.png",
        alternativas: [
            "Nada acontece",
            "A célula pode morrer",
            "A célula fica mais forte",
            "A célula cresce"
        ],
        respostaCorreta: 1
    },
    {
        pergunta: "Qual estrutura CONTROLA todas as atividades da célula?",
        imagem: "images/núcleo.png",
        alternativas: [
            "Mitocôndria",
            "Citoplasma",
            "Núcleo",
            "Membrana"
        ],
        respostaCorreta: 2
    },
    {
        pergunta: "O retículo pode ser LISO ou:",
        imagem: "images/reticulo liso e rugoso.png",
        alternativas: [
            "Rugoso",
            "Macio",
            "Duro",
            "Grande"
        ],
        respostaCorreta: 0
    },
    {
        pergunta: "O que dá COR VERDE às plantas?",
        imagem: "images/cloroplastos.png",
        alternativas: [
            "Mitocôndria",
            "Cloroplasto",
            "Vacúolo",
            "Núcleo"
        ],
        respostaCorreta: 1
    },
    {
        pergunta: "Qual a função PRINCIPAL do núcleo?",
        imagem: "images/núcleo.png",
        alternativas: [
            "Produzir energia",
            "Armazenar informação genética",
            "Digerir alimentos",
            "Fazer fotossíntese"
        ],
        respostaCorreta: 1
    },
    {
        pergunta: "Por que as MITOCÔNDRIAS são importantes?",
        imagem: "images/mitocondria.png",
        alternativas: [
            "Protegem o DNA",
            "Armazenam água",
            "Produzem energia",
            "Fazem a célula crescer"
        ],
        respostaCorreta: 2
    }
];

// ========================================
// VARIÁVEIS GLOBAIS
// ========================================

let nomeUsuario = '';
let questaoAtual = 0;
let pontuacao = 0;
let respostaJaMarcada = false;

// ========================================
// ELEMENTOS DO DOM
// ========================================

// Telas
const telaInicial = document.getElementById('tela-inicial');
const telaQuiz = document.getElementById('tela-quiz');
const telaResultado = document.getElementById('tela-resultado');

// Tela Inicial
const inputNome = document.getElementById('nome-usuario');
const btnIniciar = document.getElementById('btn-iniciar');

// Tela Quiz
const nomeDisplay = document.getElementById('nome-display');
const questaoAtualDisplay = document.getElementById('questao-atual');
const totalQuestoesDisplay = document.getElementById('total-questoes');
const pontosDisplay = document.getElementById('pontos-display');
const barraProgresso = document.getElementById('barra-progresso');
const textoPergunta = document.getElementById('texto-pergunta');
const containerImagem = document.getElementById('container-imagem');
const areaAlternativas = document.getElementById('area-alternativas');
const btnProxima = document.getElementById('btn-proxima');

// Tela Resultado
const nomeFinal = document.getElementById('nome-final');
const pontosFinal = document.getElementById('pontos-final');
const pontosTotal = document.getElementById('pontos-total');
const percentualFinal = document.getElementById('percentual-final');
const listaRanking = document.getElementById('lista-ranking');
const btnReiniciar = document.getElementById('btn-reiniciar');
const btnLimparRanking = document.getElementById('btn-limpar-ranking');

// ========================================
// EVENT LISTENERS
// ========================================

btnIniciar.addEventListener('click', iniciarQuiz);

inputNome.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        iniciarQuiz();
    }
});

btnProxima.addEventListener('click', proximaPergunta);
btnReiniciar.addEventListener('click', voltarAoMenu);
btnLimparRanking.addEventListener('click', limparRanking);

// ========================================
// FUNÇÕES PRINCIPAIS
// ========================================

/**
 * Inicia o quiz
 */
function iniciarQuiz() {
    const nome = inputNome.value.trim();
    
    if (nome === '') {
        alert('🎮 Digite seu nome para começar a jogar!');
        inputNome.focus();
        return;
    }
    
    nomeUsuario = nome;
    questaoAtual = 0;
    pontuacao = 0;
    respostaJaMarcada = false;
    
    nomeDisplay.textContent = nomeUsuario;
    totalQuestoesDisplay.textContent = perguntas.length;
    pontosDisplay.textContent = pontuacao;
    
    mudarTela(telaInicial, telaQuiz);
    carregarPergunta();
}

/**
 * Carrega a pergunta atual
 */
function carregarPergunta() {
    const pergunta = perguntas[questaoAtual];
    
    // Atualiza número da questão
    questaoAtualDisplay.textContent = questaoAtual + 1;
    
    // Atualiza barra de progresso
    const progresso = ((questaoAtual + 1) / perguntas.length) * 100;
    barraProgresso.style.width = progresso + '%';
    
    // Atualiza texto da pergunta
    textoPergunta.textContent = pergunta.pergunta;
    
    // Carrega imagem se existir
    containerImagem.innerHTML = '';
    if (pergunta.imagem) {
        const img = document.createElement('img');
        img.src = pergunta.imagem;
        img.alt = 'Imagem da organela';
        img.className = 'imagem-pergunta';
        containerImagem.appendChild(img);
    }
    
    // Carrega alternativas com letras A, B, C, D
    const letras = ['A', 'B', 'C', 'D'];
    areaAlternativas.innerHTML = '';
    
    pergunta.alternativas.forEach((alternativa, index) => {
        const card = document.createElement('div');
        card.className = 'card-alternativa';
        card.dataset.index = index;
        
        card.innerHTML = `
            <span class="letra-alternativa">${letras[index]}</span>
            <span class="texto-alternativa">${alternativa}</span>
        `;
        
        card.addEventListener('click', selecionarResposta);
        areaAlternativas.appendChild(card);
    });
    
    btnProxima.style.display = 'none';
    respostaJaMarcada = false;
}

/**
 * Processa a seleção de resposta
 */
function selecionarResposta(e) {
    if (respostaJaMarcada) return;
    
    const cardClicado = e.currentTarget;
    const indexSelecionado = parseInt(cardClicado.dataset.index);
    const pergunta = perguntas[questaoAtual];
    
    respostaJaMarcada = true;
    
    // Desabilita todos os cards
    const todosCards = document.querySelectorAll('.card-alternativa');
    todosCards.forEach(card => {
        card.classList.add('desabilitada');
    });
    
    // Verifica se acertou
    if (indexSelecionado === pergunta.respostaCorreta) {
        cardClicado.classList.add('correta');
        pontuacao++;
        pontosDisplay.textContent = pontuacao;
    } else {
        cardClicado.classList.add('errada');
        // Mostra a resposta correta
        todosCards[pergunta.respostaCorreta].classList.add('correta');
    }
    
    btnProxima.style.display = 'block';
}

/**
 * Avança para próxima pergunta
 */
function proximaPergunta() {
    questaoAtual++;
    
    if (questaoAtual < perguntas.length) {
        carregarPergunta();
    } else {
        finalizarQuiz();
    }
}

/**
 * Finaliza o quiz
 */
function finalizarQuiz() {
    nomeFinal.textContent = nomeUsuario;
    pontosFinal.textContent = pontuacao;
    pontosTotal.textContent = perguntas.length;
    
    const percentual = Math.round((pontuacao / perguntas.length) * 100);
    
    let mensagem = '';
    if (percentual === 100) mensagem = '🏆 PERFEITO! Você é um expert em células!';
    else if (percentual >= 80) mensagem = '🌟 INCRÍVEL! Você mandou muito bem!';
    else if (percentual >= 60) mensagem = '👏 BOM TRABALHO! Continue estudando!';
    else if (percentual >= 40) mensagem = '📚 CONTINUE PRATICANDO! Você vai melhorar!';
    else mensagem = '💪 NÃO DESISTA! Tente novamente!';
    
    percentualFinal.textContent = mensagem;
    
    salvarNoRanking(nomeUsuario, pontuacao);
    exibirRanking();
    
    mudarTela(telaQuiz, telaResultado);
}

/**
 * Salva pontuação no ranking (localStorage)
 */
function salvarNoRanking(nome, pontos) {
    let ranking = JSON.parse(localStorage.getItem('rankingQuizCelular')) || [];
    
    ranking.push({
        nome: nome,
        pontos: pontos,
        data: new Date().toISOString()
    });
    
    // Ordena por pontuação (maior para menor)
    ranking.sort((a, b) => b.pontos - a.pontos);
    
    // Limita a 10 melhores
    ranking = ranking.slice(0, 10);
    
    localStorage.setItem('rankingQuizCelular', JSON.stringify(ranking));
}

/**
 * Exibe o ranking
 */
function exibirRanking() {
    const ranking = JSON.parse(localStorage.getItem('rankingQuizCelular')) || [];
    
    listaRanking.innerHTML = '';
    
    if (ranking.length === 0) {
        listaRanking.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">Nenhum jogador ainda! Seja o primeiro! 🎮</p>';
        return;
    }
    
    ranking.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'item-ranking';
        
        let medalha = '';
        if (index === 0) medalha = '🥇';
        else if (index === 1) medalha = '🥈';
        else if (index === 2) medalha = '🥉';
        else medalha = `${index + 1}º`;
        
        div.innerHTML = `
            <span class="posicao-ranking">${medalha}</span>
            <span class="nome-ranking">${item.nome}</span>
            <span class="pontos-ranking">${item.pontos} pts</span>
        `;
        
        listaRanking.appendChild(div);
    });
}

/**
 * Limpa o ranking
 */
function limparRanking() {
    if (confirm('🗑️ Tem certeza que quer limpar o ranking?')) {
        localStorage.removeItem('rankingQuizCelular');
        exibirRanking();
    }
}

/**
 * Volta ao menu
 */
function voltarAoMenu() {
    inputNome.value = '';
    mudarTela(telaResultado, telaInicial);
    inputNome.focus();
}

/**
 * Troca de tela com animação
 */
function mudarTela(telaAtual, novaTela) {
    telaAtual.classList.remove('ativa');
    novaTela.classList.add('ativa');
}

// ========================================
// INICIALIZAÇÃO
// ========================================

window.addEventListener('load', () => {
    inputNome.focus();
});
// Funções para abrir e fechar modais
function openModal(tipo) {
    document.getElementById(`modal-${tipo}`).style.display = 'block';
}

function closeModal(tipo) {
    document.getElementById(`modal-${tipo}`).style.display = 'none';
}

// Fechar modal clicando fora dele
window.onclick = function(event) {
    const modals = document.getElementsByClassName('modal');
    for (let i = 0; i < modals.length; i++) {
        if (event.target == modals[i]) {
            modals[i].style.display = 'none';
        }
    }
}

// Função para limpar formulários e resultados
function limparForm(tipo) {
    document.getElementById(`form-${tipo}`).reset();
    document.getElementById(`resultado-${tipo}`).style.display = 'none';
}

// Cálculo da calculadora de transporte
function calcularTransporte() {
    const kmCarro = parseFloat(document.getElementById('carro').value) || 0;
    const kmOnibus = parseFloat(document.getElementById('onibus').value) || 0;
    const kmMetro = parseFloat(document.getElementById('metro').value) || 0;
    
    // Fatores de emissão (kg CO2 por km)
    const fatorCarro = 0.21;
    const fatorOnibus = 0.05;
    const fatorMetro = 0.03;
    
    // Cálculo das emissões
    const emissaoCarro = kmCarro * fatorCarro * 4; // semanal para mensal
    const emissaoOnibus = kmOnibus * fatorOnibus * 4;
    const emissaoMetro = kmMetro * fatorMetro * 4;
    
    const emissaoTotal = emissaoCarro + emissaoOnibus + emissaoMetro;
    
    // Exibir resultado
    document.getElementById('emissao-total').textContent = 
        `Suas emissões mensais são de ${emissaoTotal.toFixed(2)} kg de CO2.`;
    
    // Comparação
    const mediaBrasileira = 150; // kg CO2/mês para transporte
    const comparacao = emissaoTotal > mediaBrasileira ? 
        `Isso está ${((emissaoTotal/mediaBrasileira - 1) * 100).toFixed(0)}% acima da média brasileira.` :
        `Isso está ${((1 - emissaoTotal/mediaBrasileira) * 100).toFixed(0)}% abaixo da média brasileira.`;
    
    document.getElementById('comparacao-transporte').textContent = comparacao;
    
    // Dicas personalizadas
    const dicasList = document.getElementById('dicas-transporte');
    dicasList.innerHTML = '';
    
    if (kmCarro > 50) {
        dicasList.innerHTML += '<li>Considere usar transporte público para trajetos longos</li>';
    }
    
    if ((parseFloat(document.getElementById('bicicleta').value) || 0) < 10 && kmCarro > 20) {
        dicasList.innerHTML += '<li>Use bicicleta para trajetos curtos</li>';
    }
    
    if (emissaoTotal > mediaBrasileira) {
        dicasList.innerHTML += '<li>Experimente trabalhar de casa alguns dias da semana, se possível</li>';
    }
    
    dicasList.innerHTML += '<li>Combine deslocamentos para evitar viagens desnecessárias</li>';
    dicasList.innerHTML += '<li>Considere a possibilidade de usar caronas solidárias</li>';
    
    document.getElementById('resultado-transporte').style.display = 'block';
}

// Cálculo da calculadora de energia
function calcularEnergia() {
    const kwh = parseFloat(document.getElementById('eletricidade').value) || 0;
    const gas = parseFloat(document.getElementById('gas').value) || 0;
    const lampadas = parseFloat(document.getElementById('lampadas').value) || 0;
    const lampadasLed = parseFloat(document.getElementById('lampadas-led').value) || 0;
    
    // Fatores de emissão
    const fatorKwh = 0.1; // kg CO2 por kWh
    const fatorGas = 60; // kg CO2 por botijão
    
    // Cálculo das emissões
    const emissaoEletricidade = kwh * fatorKwh;
    const emissaoGas = gas * fatorGas;
    
    const emissaoTotal = emissaoEletricidade + emissaoGas;
    
    // Exibir resultado
    document.getElementById('consumo-energia').textContent = 
        `Suas emissões mensais são de ${emissaoTotal.toFixed(2)} kg de CO2.`;
    
    // Comparação
    const mediaBrasileira = 100; // kg CO2/mês para energia
    const comparacao = emissaoTotal > mediaBrasileira ? 
        `Isso está ${((emissaoTotal/mediaBrasileira - 1) * 100).toFixed(0)}% acima da média brasileira.` :
        `Isso está ${((1 - emissaoTotal/mediaBrasileira) * 100).toFixed(0)}% abaixo da média brasileira.`;
    
    document.getElementById('comparacao-energia').textContent = comparacao;
    
    // Dicas personalizadas
    const dicasList = document.getElementById('dicas-energia');
    dicasList.innerHTML = '';
    
    if (kwh > 200) {
        dicasList.innerHTML += '<li>Desligue aparelhos eletrônicos quando não estiver usando</li>';
    }
    
    if (lampadas > 0 && lampadasLed < lampadas) {
        dicasList.innerHTML += `<li>Substitua ${lampadas - lampadasLed} lâmpadas comuns por LED</li>`;
    }
    
    if (emissaoTotal > mediaBrasileira) {
        dicasList.innerHTML += '<li>Considere a instalação de painéis solares</li>';
    }
    
    dicasList.innerHTML += '<li>Use o ar condicionado com moderação</li>';
    dicasList.innerHTML += '<li>Prefira eletrodomésticos com eficiência energética A</li>';
    
    document.getElementById('resultado-energia').style.display = 'block';
}

// Cálculo da calculadora de água
function calcularAgua() {
    const tempoBanho = parseFloat(document.getElementById('banho').value) || 0;
    const banhosDia = parseFloat(document.getElementById('banhos').value) || 0;
    const tempoLavatorio = parseFloat(document.getElementById('lavatorio').value) || 0;
    const ciclosMaquina = parseFloat(document.getElementById('maquina').value) || 0;
    const ciclosLouca = parseFloat(document.getElementById('louca').value) || 0;
    
    // Fatores de consumo (litros)
    const consumoBanho = 6; // litros por minuto
    const consumoLavatorio = 3; // litros por minuto
    const consumoMaquina = 60; // litros por ciclo
    const consumoLouca = 20; // litros por ciclo
    
    // Cálculo do consumo diário
    const consumoBanhoTotal = tempoBanho * consumoBanho * banhosDia;
    const consumoLavatorioTotal = tempoLavatorio * consumoLavatorio;
    
    // Cálculo do consumo mensal (30 dias)
    const consumoDiario = consumoBanhoTotal + consumoLavatorioTotal;
    const consumoMensal = consumoDiario * 30 + (ciclosMaquina * consumoMaquina * 4) + (ciclosLouca * consumoLouca * 4);
    
    // Exibir resultado
    document.getElementById('consumo-agua').textContent = 
        `Seu consumo mensal é de aproximadamente ${consumoMensal.toFixed(0)} litros.`;
    
    // Comparação
    const mediaBrasileira = 15000; // litros/mês para uma família
    const comparacao = consumoMensal > mediaBrasileira ? 
        `Isso está ${((consumoMensal/mediaBrasileira - 1) * 100).toFixed(0)}% acima da média brasileira.` :
        `Isso está ${((1 - consumoMensal/mediaBrasileira) * 100).toFixed(0)}% abaixo da média brasileira.`;
    
    document.getElementById('comparacao-agua').textContent = comparacao;
    
    // Dicas personalizadas
    const dicasList = document.getElementById('dicas-agua');
    dicasList.innerHTML = '';
    
    if (tempoBanho > 10) {
        dicasList.innerHTML += '<li>Reduza o tempo do banho para no máximo 5 minutos</li>';
    }
    
    if (banhosDia > 2) {
        dicasList.innerHTML += '<li>Considere tomar menos banhos por dia</li>';
    }
    
    if (consumoMensal > mediaBrasileira) {
        dicasList.innerHTML += '<li>Conserte vazamentos e torneiras que pingam</li>';
    }
    
    dicasList.innerHTML += '<li>Feche a torneira ao escovar os dentes ou ensaboar a louça</li>';
    dicasList.innerHTML += '<li>Reutilize água da chuva para regar plantas</li>';
    
    document.getElementById('resultado-agua').style.display = 'block';
}

// Cálculo da calculadora de resíduos
function calcularResiduos() {
    const lixoSeco = parseFloat(document.getElementById('lixo_seco').value) || 0;
    const lixoOrganico = parseFloat(document.getElementById('lixo_organico').value) || 0;
    
    const pesoLixoSeco = 1.5; // kg por saco
    const pesoLixoOrganico = 2.0; // kg por saco
    
    const totalSemanal = (lixoSeco * pesoLixoSeco) + (lixoOrganico * pesoLixoOrganico);
    
    document.getElementById('producao-lixo').textContent = 
        `Sua produção de lixo é de aproximadamente ${totalSemanal.toFixed(1)} kg por semana.`;
    
    const mediaBrasileira = 10; // kg/semana por pessoa
    const comparacao = totalSemanal > mediaBrasileira ? 
        `Isso está ${((totalSemanal/mediaBrasileira - 1) * 100).toFixed(0)}% acima da média.` :
        `Isso está ${((1 - totalSemanal/mediaBrasileira) * 100).toFixed(0)}% abaixo da média.`;
    document.getElementById('comparacao-residuos').textContent = comparacao;
    
    const dicasList = document.getElementById('dicas-residuos');
    dicasList.innerHTML = '';
    dicasList.innerHTML += '<li>Composte seu lixo orgânico para reduzir o volume.</li>';
    dicasList.innerHTML += '<li>Priorize a compra de produtos a granel para evitar embalagens.</li>';
    dicasList.innerHTML += '<li>Leve sacolas reutilizáveis para as compras.</li>';
    
    document.getElementById('resultado-residuos').style.display = 'block';
}

// Cálculo da calculadora de alimentação
function calcularAlimentacao() {
    const carneVermelha = parseFloat(document.getElementById('carne_vermelha').value) || 0;
    const carneBranca = parseFloat(document.getElementById('carne_branca').value) || 0;
    const vegetariano = parseFloat(document.getElementById('vegetariano').value) || 0;
    
    const fatorCarneVermelha = 40; // kg CO2e por refeição
    const fatorCarneBranca = 10; // kg CO2e por refeição
    const fatorVegetariano = 2; // kg CO2e por refeição
    
    const impactoTotal = (carneVermelha * fatorCarneVermelha) + (carneBranca * fatorCarneBranca) + (vegetariano * fatorVegetariano);
    
    document.getElementById('impacto-alimentacao').textContent = 
        `Seu impacto semanal é de aproximadamente ${impactoTotal.toFixed(1)} kg de CO2e.`;
        
    const mediaBrasileira = 200; // kg CO2e/semana
    const comparacao = impactoTotal > mediaBrasileira ? 
        `Isso está ${((impactoTotal/mediaBrasileira - 1) * 100).toFixed(0)}% acima da média.` :
        `Isso está ${((1 - impactoTotal/mediaBrasileira) * 100).toFixed(0)}% abaixo da média.`;
    document.getElementById('comparacao-alimentacao').textContent = comparacao;

    const dicasList = document.getElementById('dicas-alimentacao');
    dicasList.innerHTML = '';
    dicasList.innerHTML += '<li>Reduza o consumo de carne vermelha.</li>';
    dicasList.innerHTML += '<li>Experimente receitas vegetarianas e veganas.</li>';
    dicasList.innerHTML += '<li>Compre de produtores locais para reduzir a pegada de carbono do transporte.</li>';

    document.getElementById('resultado-alimentacao').style.display = 'block';
}

// Cálculo da calculadora de consumo
function calcularConsumo() {
    const roupasNovas = parseFloat(document.getElementById('roupas_novas').value) || 0;
    const descartaveis = document.getElementById('produtos_descartaveis').value;
    
    let pontuacaoConsumo = 0;
    
    if (roupasNovas <= 5) {
        pontuacaoConsumo += 3;
    } else if (roupasNovas <= 15) {
        pontuacaoConsumo += 2;
    } else {
        pontuacaoConsumo += 1;
    }
    
    if (descartaveis === 'raramente') {
        pontuacaoConsumo += 3;
    } else if (descartaveis === 'as_vezes') {
        pontuacaoConsumo += 2;
    } else {
        pontuacaoConsumo += 1;
    }

    let analiseTexto;
    const dicasList = document.getElementById('dicas-consumo');
    dicasList.innerHTML = '';

    if (pontuacaoConsumo >= 5) {
        analiseTexto = "Seu consumo é bastante consciente! Ótimo trabalho!";
        dicasList.innerHTML += '<li>Continue priorizando a qualidade e a reutilização.</li>';
    } else if (pontuacaoConsumo >= 3) {
        analiseTexto = "Você está no caminho certo, mas pode melhorar.";
        dicasList.innerHTML += '<li>Pense duas vezes antes de comprar algo que não precisa.</li>';
        dicasList.innerHTML += '<li>Busque alternativas reutilizáveis para produtos descartáveis.</li>';
    } else {
        analiseTexto = "Seu consumo ainda tem um grande impacto ambiental.";
        dicasList.innerHTML += '<li>Pratique a regra dos 3 R\'s: Reduzir, Reutilizar e Reciclar.</li>';
        dicasList.innerHTML += '<li>Evite a moda rápida (fast-fashion) e prefira brechós.</li>';
    }
    
    document.getElementById('analise-consumo').textContent = analiseTexto;
    document.getElementById('resultado-consumo').style.display = 'block';
}

// Lógica para os Quizzes
function avaliarQuiz(tipo) {
    const form = document.getElementById(`form-quiz-${tipo}`);
    const resultadoDiv = document.getElementById(`resultado-quiz-${tipo}`);
    const pontuacaoP = document.getElementById(`pontuacao-quiz-${tipo}`);
    const analiseP = document.getElementById(`analise-quiz-${tipo}`);
    const dicasList = document.getElementById(`dicas-quiz-${tipo}`);
    let pontuacao = 0;
    dicasList.innerHTML = '';
    
    if (tipo === 'habitos') {
        const resposta1 = form.elements['pergunta1'].value;
        const resposta2 = form.elements['pergunta2'].value;
        const resposta3 = form.elements['pergunta3'].value;
        const resposta4 = form.elements['pergunta4'].value;
        
        if (resposta1 === 'bicicleta_pe') { pontuacao += 3; } else if (resposta1 === 'transporte_publico') { pontuacao += 2; dicasList.innerHTML += '<li>Para trajetos curtos, tente usar a bicicleta ou ir a pé.</li>'; } else { pontuacao += 1; dicasList.innerHTML += '<li>Considere usar mais transporte público ou caronas solidárias.</li>'; }
        if (resposta2 === 'sempre') { pontuacao += 3; } else if (resposta2 === 'as_vezes') { pontuacao += 2; dicasList.innerHTML += '<li>Crie o hábito de separar todo o seu lixo reciclável.</li>'; } else { pontuacao += 1; dicasList.innerHTML += '<li>Aprenda sobre coleta seletiva na sua cidade e comece a reciclar.</li>'; }
        if (resposta3 === 'sim') { pontuacao += 3; } else { pontuacao += 1; dicasList.innerHTML += '<li>Feche a torneira enquanto escova os dentes e ensaboa a louça.</li>'; }
        if (resposta4 === 'sim') { pontuacao += 3; } else { pontuacao += 1; dicasList.innerHTML += '<li>Substitua suas lâmpadas antigas por LED para economizar energia.</li>'; }
    
        let analiseTexto;
        if (pontuacao >= 10) { analiseTexto = "Parabéns! Você tem ótimos hábitos sustentáveis. Continue assim!"; } 
        else if (pontuacao >= 7) { analiseTexto = "Você está no caminho certo! Pequenos ajustes podem fazer uma grande diferença."; } 
        else { analiseTexto = "Há muito espaço para melhorar. Comece com as dicas abaixo para um impacto positivo."; }
        
        pontuacaoP.textContent = `Sua pontuação final é: ${pontuacao}/12.`;
        analiseP.textContent = analiseTexto;

    } else if (tipo === 'consumo') {
        const resposta1 = form.elements['pergunta1_consumo'].value;
        const resposta2 = form.elements['pergunta2_consumo'].value;
        const resposta3 = form.elements['pergunta3_consumo'].value;

        if (resposta1 === 'sempre') { pontuacao += 3; } else if (resposta1 === 'as_vezes') { pontuacao += 2; } else { pontuacao += 1; dicasList.innerHTML += '<li>Pesquise por embalagens mais sustentáveis antes de comprar.</li>'; }
        if (resposta2 === 'sim') { pontuacao += 3; } else { pontuacao += 1; dicasList.innerHTML += '<li>Experimente comprar roupas de segunda mão em brechós.</li>'; }
        if (resposta3 === 'sim') { pontuacao += 3; } else { pontuacao += 1; dicasList.innerHTML += '<li>Sempre leve sua própria sacola para evitar as de plástico.</li>'; }
        
        let analiseTexto;
        if (pontuacao >= 7) { analiseTexto = "Seu consumo é bastante consciente! Ótimo trabalho!"; } 
        else if (pontuacao >= 5) { analiseTexto = "Você está no caminho certo. Pequenas mudanças podem ajudar bastante."; } 
        else { analiseTexto = "Seu consumo ainda tem um grande impacto. As dicas abaixo vão ajudar."; }

        pontuacaoP.textContent = `Sua pontuação final é: ${pontuacao}/9.`;
        analiseP.textContent = analiseTexto;
    }
    
    resultadoDiv.style.display = 'block';
}

function limparQuiz(tipo) {
    document.getElementById(`form-quiz-${tipo}`).reset();
    document.getElementById(`resultado-quiz-${tipo}`).style.display = 'none';
}

// Lógica para adicionar depoimentos (front-end estático)
document.addEventListener('DOMContentLoaded', () => {
    const formDepoimento = document.getElementById('form-depoimento');
    const depoimentosList = document.getElementById('depoimentos-list');
    
    formDepoimento.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nome = document.getElementById('nome').value;
        const depoimentoTexto = document.getElementById('depoimento-texto').value;
        
        if (nome && depoimentoTexto) {
            const novoDepoimento = document.createElement('div');
            novoDepoimento.classList.add('depoimento-card');
            
            novoDepoimento.innerHTML = `
                <p>"${depoimentoTexto}"</p>
                <p class="author">- ${nome}</p>
            `;
            
            depoimentosList.prepend(novoDepoimento);
            
            formDepoimento.reset();
        }
    });

    // Lógica para o fórum (apenas front-end estático)
    const formForum = document.getElementById('form-forum');
    const forumPosts = document.getElementById('forum-posts');

    formForum.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nome = document.getElementById('forum-nome').value;
        const titulo = document.getElementById('forum-titulo').value;
        const texto = document.getElementById('forum-texto').value;

        if (nome && titulo && texto) {
            const novoPost = document.createElement('div');
            novoPost.classList.add('post');
            
            const data = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });

            novoPost.innerHTML = `
                <h4>${titulo}</h4>
                <p class="post-meta">Postado por: ${nome} | ${data}</p>
                <p>${texto}</p>
                <div class="post-actions">
                    <button class="btn btn-reply" onclick="toggleReplyBox(this)">Responder</button>
                </div>
                <div class="reply-box" style="display:none;">
                    <textarea placeholder="Digite sua resposta..." rows="2"></textarea>
                    <button class="btn btn-small">Enviar</button>
                </div>
            `;
            
            forumPosts.prepend(novoPost);

            formForum.reset();
        }
    });
});

// Nova função para o Fórum
function toggleReplyBox(button) {
    const post = button.closest('.post');
    const replyBox = post.querySelector('.reply-box');
    
    if (replyBox.style.display === 'none') {
        replyBox.style.display = 'block';
    } else {
        replyBox.style.display = 'none';
    }
}
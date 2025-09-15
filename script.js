// Gerando número aleatório de 1 a 100 e definindo número de tentativas
let numeroSecreto = Math.floor(Math.random() * 100) + 1; // criando variável "numeroSecreto = "Math.floor()" arredonda o número para baixo, dentro dos parênteses a condição/Argumento "Math.random()" que cria um número aleatório entre 0 e 1, *100 para transformar de 0 a 99.999, + 1 para ficarem apenas numeros de 1 a 100
let tentativas = 10; // definindo a variável "tentativas" e definindo seu valor 10

// Acessando elementos do html pelo id
const inputPalpite = document.getElementById(`palpite`);
const botaoChutar = document.getElementById(`botaoChutar`);
const mensagem = document.getElementById(`mensagem`);
const tentativasRestantes = document.getElementById(`tentativasRestantes`);
const botaoReiniciar = document.getElementById(`botaoReiniciar`);

// Fazendo com que o usuário dê seu palpite ao apertar a tecla "Enter"
inputPalpite.addEventListener(`keydown`, function(event){  // "inputPalpite.addEventListener(`keydown`, ...)" identidfica quando uma tecla for clicada e cria uma função de evento
    if (event.key === `Enter`){ // "event.key ===`Enter`" verifica se a tecla clicada foi o enter.
        botaoChutar.click(); // Simula o "click" no botão "Chutar"
    }
});

// Definindo o texto que aparece em "Tentativas Restantes"
tentativasRestantes.textContent = `Tentativas Restantes: ${tentativas}`;

// Criando função que define o que acontece ao clicar no botão "Chutar"
botaoChutar.addEventListener(`click`, () => {
    const palpite = parseInt(inputPalpite.value); // constante "palpite" que "parseInt()" transforma o texto em número inteiro, definindo a condição "inputPalpite.value()" que pega o valor digitado dentro do input "palpite"

    if (isNaN(palpite) || palpite < 1 || palpite > 100){ // Se for um número inválido "isNaN" , ou "||" for menor que um ou maior que 100
        alert(`Digite um número inteiro de 1 a 100.`); // Exibir o alerta
        return;
    }

    tentativas--; // Tira 1 da variável -> diminui o número de tentativas a cada vez que o usuário clica no botão

   const historicoPalpites = parseInt(document.getElementById("palpite").value);

   // Adicionando palpites no ecrã
   const lista = document.getElementById("listaPalpites");
   const item = document.createElement("li");
   item.textContent = `❌ ${palpite}`;
   lista.appendChild(item) 

    if (palpite === numeroSecreto){ // Se o palpite for igual ao número secreto
        document.getElementById("container").classList.add("pulsando");
        // Remover a classe depois da animação terminar
        setTimeout(() => {
            document.getElementById("container").classList.remove("pulsando");
        }, 1800); //0.6s x 3 ciclos

        mensagem.textContent = `🎉 Parabéns! Você Acertou!!`; // Mensagem na tela
        botaoChutar.disabled = true; // Desabilita o botão "Chutar"
        inputPalpite.disabled = true; // Desabilita o espaço para chute
        botaoReiniciar.style.display = `inline`; // Habilita o botao "Reiniciar"
    }
    else if (tentativas === 0){ // Se o número de tentativas for igual a zero
        mensagem.textContent = `Que pena, não restam mais tentativas. 😢 \n O Número Secreto era ${numeroSecreto}.`;
        botaoChutar.disabled = true; // Desabilita o botão "Chutar"
        inputPalpite.disabled = true; // Desabilita o espaço para chute
        botaoReiniciar.style.display = `inline`; // Habilita o botão "Reiniciar"
    }
    else if (palpite < numeroSecreto){ // Se o palpite for maior que o número secreto
        mensagem.textContent = `🔼 O Número Secreto é MAIOR.`;
    }
    else{
        mensagem.textContent = `🔽 O Número Secreto é menor.`;
    }

    tentativasRestantes.textContent = `Tentativas Restantes: ${tentativas}`; // Muda o texto que aparece na tela
    inputPalpite.value = ``; // ".value = ``" define um valor para o campo, no caso, vazio (limpa)
    inputPalpite.focus(); // ".focus()" coloca o cursor automaticamente dentro do campo desejado, no caso, "inputPalpite"
});

botaoReiniciar.addEventListener(`click`, () => {
    // Gerar novo número secreto
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativas = 10;

    //Resetar Interface
    mensagem.textContent = ``;
    tentativasRestantes.textContent = `Tentativas Restantes: ${tentativas}`;
    inputPalpite.value = ``;
    document.getElementById("listaPalpites").innerHTML = "";
    inputPalpite.disabled = false;
    botaoChutar.disabled = false;
    botaoReiniciar.style.display = `none`;
    inputPalpite.focus()
});


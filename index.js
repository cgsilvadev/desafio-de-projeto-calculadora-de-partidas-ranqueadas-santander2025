// Objeto player.
const player = {
    wins: 20,
    losses: 0
}

// Atribui às variáveis os valores das propriedades do objeto player.
const {wins, losses} = player

// Invoca a função que retorna o saldo de vitórias e derrotas.
const records = computeRecords(wins, losses)

// Invoca a função que retorna o nível do jogador.
const playerLevel = checkPlayerLevel(records)

// Calcula o saldo de vitorias e derrotas.
function computeRecords(wins, losses){
    return wins - losses;
}

// Verifica o nível do jogador passando o saldo de vitorias e derrotas como parâmetro.
function checkPlayerLevel(records){
    if(records < 10){
        return "Ferro";
    } else if(records >= 10 && records < 20) {
        return "Bronze";
    } else if(records >= 20 && records < 50){
        return "Prata";
    } else if(records >= 50 && records < 80){
        return "Ouro";
    } else if(records >= 80 && records < 90){
        return "Diamante";
    } else if(records >= 90 && records <= 100){
        return "Lendário";
    } else if (records >= 101){
        return "Imortal"
    }
}
// Exibe o saldo de vitórias e nível do herói.
console.log(`O jogador tem saldo de ${records} e está no nível ${playerLevel}`)
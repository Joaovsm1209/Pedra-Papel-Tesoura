let r = "Pedra";
let p = "Papel";
let s = "Tesoura";

let arr = [r, p, s];

let computer = arr[Math.floor(Math.random() * 3)];
let user = prompt("Escolha: Pedra, Papel ou Tesoura");

function play(user, computer) {
  if (!user) return "Opção inválida.";
  user = user[0].toUpperCase() + user.slice(1).toLowerCase();

  if (user === computer) {
    return "Empate!";
  } else if (user === r && computer === s) {
    return "Você ganhou!";
  } else if (user === p && computer === r) {
    return "Você ganhou!";
  } else if (user === s && computer === p) {
    return "Você ganhou!";
  } else if (user === r || user === p || user === s) {
    return "Computador ganhou!";
  }

  return "Opção inválida.";
}

alert(`Computador escolheu: ${computer}\n${play(user, computer)}`);

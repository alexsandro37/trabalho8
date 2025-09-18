const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
console.log("Cardápio5 :");
console.log(" Pizza4");
console.log("Hambúrguer3");
console.log("Salada2");
console.log("Refrigerante1");
rl.question("Escolha uma opção (digite o número): ", function(opcao) {
  let comida = "";
  if (opcao === "1") {
    comida = "Pizza";
  } else if (opcao === "2") {
    comida = "Hambúrguer";
  } else if (opcao === "3") {
    comida = "Salada";
  } else if (opcao === "4") {
    comida = "Refrigerante";
  } else {

    console.log(" inválida.");
    rl.close();
    return;
  }
  console.log("Você escolheu: " + comida);
  rl.close();
});

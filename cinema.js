let preco = 20.0;
let valorFinal;
let nome = prompt("Digite seu nome:");
let idade = parseInt(prompt("Digite sua idade:"));
if (idade < 10) {
  valorFinal = 0; 
} else if (idade >=70 )  {
  valorFinal = preco * 0.7;
} else {
  let estudante = prompt("Você é estudante? (sim/não)");
  if (estudante.toLowerCase() === "sim") {
    valorFinal = preco / 2; 
  } else {
    valorFinal = preco; 
  }
}
alert(`Cliente: ${nome}\nIdade: ${idade}\valor igresso: R$ ${valorFinal.toFixed(2)}`);

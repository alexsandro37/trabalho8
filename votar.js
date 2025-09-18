
const entrada = prompt("Digite sua idade:");
const idade = Number(entrada);
if (!Number.isFinite(idade) || isNaN(idade) || idade < 0) {
  alert("Idade inválida. Digite um número inteiro não-negativo.");
} else {
  const anos = Math.floor(idade);
  if (anos < 15) {
    alert("Não pode votar.");
  } else if ((anos >= 15 && anos <= 17) || (anos > 70)) {
    alert("Voto opcional.");
  } else { 
    alert("Voto obrigatório.");
  }
}

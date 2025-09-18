
let alunos = [
    {
      nome: "vt do partido dos trabalhadores",
      nota1: 3.5,
      nota2: 9.3
    },
    {
      nome: "davi nobrega",
      nota1: 7.0,
      nota2: 10.2
    },
    {
      nome: "calao da borracharia",
      nota1: 9.0,
      nota2: 8.7
    }
  ];
  for (let aluno of alunos) {
    let media = (aluno.nota1 + aluno.nota2) / 2;
    let situacao = media >= 7 ? "Aprovado" : "Reprovado";
    console.log(
      `Aluno: ${aluno.nome} | Nota 1: ${aluno.nota1} | Nota 2: ${aluno.nota2} | Média: ${media.toFixed(2)} | Situação: ${situacao}`
    );
  }
  
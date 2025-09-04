
const alunos = [
  { nome: "Ana", nota: 8 },
  { nome: "Bruno", nota: 5 },
  { nome: "Carlos", nota: 6 },
  { nome: "Diana", nota: 9 },
  { nome: "Eduardo", nota: 4 }
];

function aprovados(lista) {
  return lista.filter(aluno => aluno.nota >= 6);
}

const resultado = aprovados(alunos);
console.log(resultado);

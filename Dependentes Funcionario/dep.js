let nome, salario, dependentes;
let NovoSalario;
nome = prompt("Qual o nome do Funcionario?");
salario = Number(prompt("Qual o salario do Funcionario?"));
dependentes = Number(prompt("Quantos dependentes o Funcionario tem?"));
if (dependentes == 0) {
    NovoSalario = salario + (salario * 5 / 100);
} else if (dependentes >= 1 && dependentes >= 2 && dependentes <= 3){
    NovoSalario = salario + (salario * 10 / 100);
} else if (dependentes >= 4 && dependentes >= 5 && dependentes <= 6) {
 NovoSalario = salario + (salario * 15 / 100);
}
console.log("O nome do Funcionario é: " + nome);
console.log("O novo salario do Funcionario é: " + NovoSalario, "R$");

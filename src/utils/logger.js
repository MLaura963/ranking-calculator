import chalk from "chalk";

export function exibirResultado(saldo, nivel) {
    console.log(
        chalk.green(
            `O Herói tem de saldo de ${saldo} está no nível de ${nivel}`
        )
    );
}
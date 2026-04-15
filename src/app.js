import promptSync from "prompt-sync";
import { calcularRank } from "./services/rankService.js";
import { exibirResultado } from "./utils/logger.js";

const prompt = promptSync();

function iniciarApp() {
    let continuar = true;

    while (continuar) {
        let vitorias = Number(prompt("Digite o número de vitórias: "));
        let derrotas = Number(prompt("Digite o número de derrotas: "));

        const resultado = calcularRank(vitorias, derrotas);

        exibirResultado(resultado.saldoVitorias, resultado.nivel);

        let resposta = prompt("Deseja continuar? (s/n): ").toLowerCase();

        if (resposta !== "s") {
            continuar = false;
        }
    }
}

iniciarApp();
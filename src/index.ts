import * as readline from "readline";
import { Aeronave } from "./Aeronave";
import { TipoPeca, StatusPeca, TipoAeronave} from "./enums";

// Interface para input do usuário
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const aeronaves: Aeronave[] = [];

function mainMenu() {
  console.log("\n=== Sistema Aerocode CLI ===");
  console.log("1. Cadastrar aeronave");
  console.log("2. Listar aeronaves");
  console.log("0. Sair");

  rl.question("Escolha uma opção: ", (op) => {
    switch (op) {
      case "1":
        cadastrarAeronave();
        break;
      case "2":
        listarAeronaves();
        break;
      case "0":
        rl.close();
        break;
      default:
        console.log("Opção inválida!");
        mainMenu();
    }
  });
}

function cadastrarAeronave() {
  rl.question("Código da aeronave: ", (codigo) => {
    rl.question("Modelo: ", (modelo) => {
      rl.question("Tipo (COMERCIAL/MILITAR): ", (tipo) => {
        rl.question("Capacidade: ", (capStr) => {
          rl.question("Alcance: ", (alcStr) => {
            const capacidade = parseInt(capStr);
            const alcance = parseInt(alcStr);
            const aeronave = new Aeronave(
              codigo,
              modelo,
              tipo.toUpperCase() === "MILITAR" ? TipoAeronave.MILITAR : TipoAeronave.COMERCIAL,
              capacidade,
              alcance
            );
            aeronaves.push(aeronave);
            console.log("Aeronave cadastrada com sucesso!");
            mainMenu();
          });
        });
      });
    });
  });
}

function listarAeronaves() {
  console.log("\n=== Aeronaves Cadastradas ===");
  aeronaves.forEach((a, i) => {
    console.log(`${i + 1}. ${a.codigo} - ${a.modelo} (${a.tipo})`);
  });
  mainMenu();
}

// Inicia o CLI
mainMenu();

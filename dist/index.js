"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline"));
const Aeronave_1 = require("./Aeronave");
const enums_1 = require("./enums");
// Interface para input do usuário
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
const aeronaves = [];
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
                        const aeronave = new Aeronave_1.Aeronave(codigo, modelo, tipo.toUpperCase() === "MILITAR" ? enums_1.TipoAeronave.MILITAR : enums_1.TipoAeronave.COMERCIAL, capacidade, alcance);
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

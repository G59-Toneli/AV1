"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Etapa = void 0;
const enums_1 = require("./enums");
class Etapa {
    constructor(nome, prazo, status = enums_1.StatusEtapa.PENDENTE) {
        this.nome = nome;
        this.prazo = prazo;
        this.status = status;
        this.funcionarios = [];
    }
    iniciarEtapa() {
        if (this.status === enums_1.StatusEtapa.PENDENTE) {
            this.status = enums_1.StatusEtapa.ANDAMENTO;
        }
    }
    concluirEtapa() {
        if (this.status === enums_1.StatusEtapa.ANDAMENTO) {
            this.status = enums_1.StatusEtapa.CONCLUIDA;
        }
    }
    associarFuncionario(funcionario) {
        if (!this.funcionarios.includes(funcionario)) {
            this.funcionarios.push(funcionario);
        }
    }
    listarFuncionarios() {
        return this.funcionarios;
    }
}
exports.Etapa = Etapa;

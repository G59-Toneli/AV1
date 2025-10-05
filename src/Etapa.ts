import { Funcionario } from './Funcionario';
import { StatusEtapa } from './enums';

export class Etapa {
  private funcionarios: Funcionario[] = [];

  constructor(
    public nome: string,
    public prazo: string,
    public status: StatusEtapa = StatusEtapa.PENDENTE
  ) {}

  iniciarEtapa() {
    if (this.status === StatusEtapa.PENDENTE) {
      this.status = StatusEtapa.ANDAMENTO;
    }
  }

  concluirEtapa() {
    if (this.status === StatusEtapa.ANDAMENTO) {
      this.status = StatusEtapa.CONCLUIDA;
    }
  }

  associarFuncionario(funcionario: Funcionario) {
    if (!this.funcionarios.includes(funcionario)) {
      this.funcionarios.push(funcionario);
    }
  }

  listarFuncionarios(): Funcionario[] {
    return this.funcionarios;
  }
}

import { Peca } from './Peca';
import { Etapa } from './Etapa';
import { Teste } from './Teste';
import { TipoAeronave } from './enums';

export class Aeronave {
  public pecas: Peca[] = [];
  public etapas: Etapa[] = [];
  public testes: Teste[] = [];

  constructor(
    public codigo: string,
    public modelo: string,
    public tipo: TipoAeronave,
    public capacidade: number,
    public alcance: number
  ) {}

  adicionarPeca(peca: Peca) {
    this.pecas.push(peca);
  }

  adicionarEtapa(etapa: Etapa) {
    this.etapas.push(etapa);
  }

  adicionarTeste(teste: Teste) {
    this.testes.push(teste);
  }

  detalhes(): string {
    return `
Código: ${this.codigo}
Modelo: ${this.modelo}
Tipo: ${this.tipo}
Capacidade: ${this.capacidade}
Alcance: ${this.alcance}
Peças: ${this.pecas.map(p => p.nome).join(", ")}
Etapas: ${this.etapas.map(e => e.nome + " - " + e.status).join(", ")}
Testes: ${this.testes.map(t => t.tipo + " - " + t.resultado).join(", ")}
`;
  }
}

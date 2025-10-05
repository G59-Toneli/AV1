import { Aeronave } from "./Aeronave";

import * as fs from "fs";

export class Relatorio {
  static gerar(aeronave: Aeronave, cliente: string, dataEntrega: string) {
    const conteudo = `
Relatório da Aeronave
Cliente: ${cliente}
Data de Entrega: ${dataEntrega}
${aeronave.detalhes()}
`;

    fs.writeFileSync(`${aeronave.codigo}_relatorio.txt`, conteudo, "utf-8");
  }
}

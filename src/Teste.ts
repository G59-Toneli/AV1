import { TipoTeste } from './enums';
import { ResultadoTeste } from './enums';

export class Teste {
  constructor(public tipo: TipoTeste, public resultado: ResultadoTeste) {}
}

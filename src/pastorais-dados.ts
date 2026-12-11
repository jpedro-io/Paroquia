/* Dados de pastorias - armazenamento local em JSON (sem banco de dados) */
import fs from 'fs';
import path from 'path';

const PASTORAIS_JSON = path.join(process.cwd(), 'src/data/pastorais.json');

function pastoraisLer(): any[] {
  try {
    const conteudo = fs.readFileSync(PASTORAIS_JSON, 'utf-8');
    return JSON.parse(conteudo);
  } catch (e) {
    return [];
  }
}

function pastoraisListarAtivas(): any[] {
  return pastoraisLer().filter(p => p.ativo !== false);
}

function pastoralBuscarPorId(id: number): any | null {
  const pastorais = pastoraisLer();
  return pastorais.find(p => p.id === id) ?? null;
}

function pastoraisContar(): number {
  return pastoraisLer().length;
}

export { pastoraisListarAtivas, pastoralBuscarPorId, pastoraisContar };

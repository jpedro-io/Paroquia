/* Dados da agenda - armazenamento local em JSON */
import fs from 'fs';
import path from 'path';

const AGENDA_JSON = path.join(process.cwd(), 'src/data/agenda.json');
const NOMES_DIAS = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
];

function agendaLer(): any[] {
  try {
    const conteudo = fs.readFileSync(AGENDA_JSON, 'utf-8');
    return JSON.parse(conteudo);
  } catch (e) {
    return [];
  }
}

function agendaEscrever(dados: any[]): void {
  fs.writeFileSync(AGENDA_JSON, JSON.stringify(dados, null, 2), 'utf-8');
}

/** Data de hoje (YYYY-MM-DD) em Divisa Alegre (America/Sao_Paulo) — independente do fuso do servidor */
function hojeISOAtual(): string {
  const partes = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
  return partes.replace(/\//g, '-'); // "en-CA" já usa hífen; isto é só garantia
}

/** Soma dias a uma data ISO usando aritmética UTC (sem deslocamentos de fuso) */
function somarDiasISO(iso: string, dias: number): string {
  const [ano, mes, dia] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(ano, mes - 1, dia));
  dt.setUTCDate(dt.getUTCDate() + dias);
  return dt.toISOString().split('T')[0];
}

/** Dia da semana (0=Domingo) de uma data ISO, em UTC */
function diaSemanaISO(iso: string): number {
  const [ano, mes, dia] = iso.split('-').map(Number);
  return new Date(Date.UTC(ano, mes - 1, dia)).getUTCDay();
}

/**
 * Retorna a data (ISO) de domingo da semana atual (início da semana), em America/Sao_Paulo
 */
function domingoDaSemanaAtual(): string {
  const hoje = hojeISOAtual();
  return somarDiasISO(hoje, -diaSemanaISO(hoje));
}

function semanaAtual(): any[] {
  const agendaPadrao = agendaLer();
  const domingo = domingoDaSemanaAtual();
  const dias: any[] = [];

  for (let i = 0; i < 7; i++) {
    const dataISO = somarDiasISO(domingo, i);

    const eventoDoDia = agendaPadrao.find((e: any) => e.dia_semana === i);
    const eventos = eventoDoDia ? [...eventoDoDia.eventos] : [];

    dias.push({
      dia_semana: i,
      nome: NOMES_DIAS[i],
      numero: dataISO.slice(8, 10),
      data: dataISO, // YYYY-MM-DD
      eventos,
    });
  }

  return dias;
}

function agendaParaGestao(): any[] {
  const agendaPadrao = agendaLer();
  return NOMES_DIAS.map((nome, diaSemana) => {
    const dia = agendaPadrao.find((item: any) => item.dia_semana === diaSemana);
    return {
      dia_semana: diaSemana,
      nome,
      eventos: dia?.eventos ? [...dia.eventos] : [],
    };
  });
}

export { agendaLer, agendaEscrever, semanaAtual, agendaParaGestao, hojeISOAtual };

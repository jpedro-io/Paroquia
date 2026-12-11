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

/**
 * Retorna a data de domingo da semana atual (início da semana)
 */
function domingoDaSemanaAtual(): Date {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const diaSemana = hoje.getDay(); // 0=Domingo, 1=Segunda, ...
  const domingo = new Date(hoje);
  domingo.setDate(hoje.getDate() - diaSemana);
  return domingo;
}

/**
 * Retorna os 7 dias da semana atual com data e eventos da agenda padrão
 */
function semanaAtual(): any[] {
  const agendaPadrao = agendaLer();
  const domingo = domingoDaSemanaAtual();
  const dias: any[] = [];

  for (let i = 0; i < 7; i++) {
    const data = new Date(domingo);
    data.setDate(domingo.getDate() + i);

    const eventoDoDia = agendaPadrao.find((e: any) => e.dia_semana === i);
    const eventos = eventoDoDia ? [...eventoDoDia.eventos] : [];

    dias.push({
      dia_semana: i,
      nome: NOMES_DIAS[i],
      numero: String(data.getDate()).padStart(2, '0'),
      data: data.toISOString().split('T')[0], // YYYY-MM-DD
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

export { agendaLer, agendaEscrever, semanaAtual, agendaParaGestao };

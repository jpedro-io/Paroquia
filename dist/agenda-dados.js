"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.agendaLer = agendaLer;
exports.agendaEscrever = agendaEscrever;
exports.semanaAtual = semanaAtual;
exports.agendaParaGestao = agendaParaGestao;
/* Dados da agenda - armazenamento local em JSON */
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const AGENDA_JSON = path_1.default.join(process.cwd(), 'src/data/agenda.json');
const NOMES_DIAS = [
    'Domingo',
    'Segunda-feira',
    'Terça-feira',
    'Quarta-feira',
    'Quinta-feira',
    'Sexta-feira',
    'Sábado',
];
function agendaLer() {
    try {
        const conteudo = fs_1.default.readFileSync(AGENDA_JSON, 'utf-8');
        return JSON.parse(conteudo);
    }
    catch (e) {
        return [];
    }
}
function agendaEscrever(dados) {
    fs_1.default.writeFileSync(AGENDA_JSON, JSON.stringify(dados, null, 2), 'utf-8');
}
/**
 * Retorna a data de domingo da semana atual (início da semana)
 */
function domingoDaSemanaAtual() {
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
function semanaAtual() {
    const agendaPadrao = agendaLer();
    const domingo = domingoDaSemanaAtual();
    const dias = [];
    for (let i = 0; i < 7; i++) {
        const data = new Date(domingo);
        data.setDate(domingo.getDate() + i);
        const eventoDoDia = agendaPadrao.find((e) => e.dia_semana === i);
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
function agendaParaGestao() {
    const agendaPadrao = agendaLer();
    return NOMES_DIAS.map((nome, diaSemana) => {
        const dia = agendaPadrao.find((item) => item.dia_semana === diaSemana);
        return {
            dia_semana: diaSemana,
            nome,
            eventos: dia?.eventos ? [...dia.eventos] : [],
        };
    });
}
//# sourceMappingURL=agenda-dados.js.map
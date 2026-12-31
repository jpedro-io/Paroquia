"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.agendaLer = agendaLer;
exports.agendaEscrever = agendaEscrever;
exports.semanaAtual = semanaAtual;
exports.agendaParaGestao = agendaParaGestao;
exports.hojeISOAtual = hojeISOAtual;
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
/** Data de hoje (YYYY-MM-DD) em Divisa Alegre (America/Sao_Paulo) — independente do fuso do servidor */
function hojeISOAtual() {
    const partes = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Sao_Paulo',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    }).format(new Date());
    return partes.replace(/\//g, '-'); // "en-CA" já usa hífen; isto é só garantia
}
/** Soma dias a uma data ISO usando aritmética UTC (sem deslocamentos de fuso) */
function somarDiasISO(iso, dias) {
    const [ano, mes, dia] = iso.split('-').map(Number);
    const dt = new Date(Date.UTC(ano, mes - 1, dia));
    dt.setUTCDate(dt.getUTCDate() + dias);
    return dt.toISOString().split('T')[0];
}
/** Dia da semana (0=Domingo) de uma data ISO, em UTC */
function diaSemanaISO(iso) {
    const [ano, mes, dia] = iso.split('-').map(Number);
    return new Date(Date.UTC(ano, mes - 1, dia)).getUTCDay();
}
/**
 * Retorna a data (ISO) de domingo da semana atual (início da semana), em America/Sao_Paulo
 */
function domingoDaSemanaAtual() {
    const hoje = hojeISOAtual();
    return somarDiasISO(hoje, -diaSemanaISO(hoje));
}
function semanaAtual() {
    const agendaPadrao = agendaLer();
    const domingo = domingoDaSemanaAtual();
    const dias = [];
    for (let i = 0; i < 7; i++) {
        const dataISO = somarDiasISO(domingo, i);
        const eventoDoDia = agendaPadrao.find((e) => e.dia_semana === i);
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
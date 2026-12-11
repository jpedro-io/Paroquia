import express from 'express';
import { Autenticacao } from '../../auth';
import { csrfToken } from '../../security';

const router = express.Router();

router.get('/', (req, res) => {
  if (Autenticacao.estaLogado(req)) {
    return res.redirect('/gestao');
  }

  res.render('gestao-login', {
    titulo: 'Login - Gestão Paroquial',
    descricao: 'Acesso à área de gestão da paróquia.',
    classeBody: 'pagina-gestao',
    erro: null,
    csrfToken: csrfToken(req.session),
  });
});

router.post('/', async (req, res) => {
  const email = req.body.email?.trim() ?? '';
  const senha = req.body.senha ?? '';
  let erro = '';

  if (!email || !senha) {
    erro = 'Preencha e-mail e senha.';
  } else if (await Autenticacao.estaBloqueado(email)) {
    erro = 'Conta bloqueada por muitas tentativas. Tente novamente em 15 minutos.';
  } else {
    const usuario = await Autenticacao.buscarPorEmail(email);
    if (usuario && await Autenticacao.verificarSenha(senha, usuario.senha_hash)) {
      if (!usuario.ativo) {
        erro = 'Usuário inativo. Entre em contato com o administrador.';
      } else {
        await Autenticacao.limparTentativas(email);
        await Autenticacao.logar(req, usuario.id, usuario.nome, usuario.papel);
        return res.redirect('/gestao');
      }
    } else {
      if (usuario) {
        await Autenticacao.registrarTentativaFalha(email);
      }
      erro = 'E-mail ou senha incorretos.';
    }
  }

  res.render('gestao-login', {
    titulo: 'Login - Gestão Paroquial',
    descricao: 'Acesso à área de gestão da paróquia.',
    classeBody: 'pagina-gestao',
    erro,
    csrfToken: csrfToken(req.session),
  });
});

export default router;

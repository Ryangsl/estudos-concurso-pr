(function () {
  'use strict';
  var C = window.CURSO;
  var P = window.PROVAS || { provas: [], materias: [], minimo: 60, fafipa: '#' };
  var KEY = 'agente-adm-curitiba-2026-v1';
  var TABS = [['plano', 'Plano'], ['aula', 'Aula do dia'], ['exercicio', 'Exercício'], ['quiz', 'Quiz'], ['glossario', 'Glossário'], ['provas', 'Provas e simulados'], ['progresso', 'Progresso']];
  var LETRAS = ['A', 'B', 'C', 'D', 'E'];

  /* ---------- Estado e persistência ---------- */
  function blank() { return { v: 1, updatedAt: 0, checks: {}, ex: {}, attempts: [], sim: [], study: {}, ui: { day: null } }; }
  var state = blank();
  try { var raw = localStorage.getItem(KEY); if (raw) state = Object.assign(blank(), JSON.parse(raw)); } catch (e) { /* sem storage */ }
  var remoteRef = null, remoteTimer = null;

  function saveLocal() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignora */ } }
  function persist() {
    state.updatedAt = Date.now();
    saveLocal();
    if (remoteRef) {
      clearTimeout(remoteTimer);
      remoteTimer = setTimeout(function () { try { Promise.resolve(remoteRef.set(state)).catch(function () {}); } catch (e) {} }, 1500);
    }
  }
  function initRemote() {
    try {
      if (!window.claude || !window.claude.use) return;
      Promise.all([window.claude.use('user'), window.claude.use('db')]).then(function (r) {
        var user = r[0], db = r[1];
        if (!user || !db) return null;
        return Promise.resolve(user.id()).then(function (id) {
          var ref = db.collection('data/users/' + id).doc('progress');
          return Promise.resolve(ref.get()).then(function (snap) {
            var remote = null;
            if (snap && snap.exists !== false) remote = typeof snap.data === 'function' ? snap.data() : snap;
            if (remote && typeof remote === 'object' && remote.updatedAt > state.updatedAt) {
              state = Object.assign(blank(), remote); saveLocal(); renderAll();
            } else if (!remote || remote.updatedAt < state.updatedAt) {
              try { Promise.resolve(ref.set(state)).catch(function () {}); } catch (e) {}
            }
            remoteRef = ref;
          });
        });
      }).catch(function () {});
    } catch (e) { /* sem db: segue só com o armazenamento local */ }
  }

  /* ---------- Utilitários ---------- */
  function $(s, root) { return (root || document).querySelector(s); }
  function getDay(n) { for (var i = 0; i < C.dias.length; i++) if (C.dias[i].n === n) return C.dias[i]; return null; }
  function dateOf(n) { var p = C.inicio.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2] + n - 1); }
  function fmtDate(n) {
    var dt = dateOf(n), w = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'][dt.getDay()];
    return w + ' ' + String(dt.getDate()).padStart(2, '0') + '/' + String(dt.getMonth() + 1).padStart(2, '0');
  }
  function todayN() {
    var t = new Date(), a = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    return Math.round((a - dateOf(1)) / 86400000) + 1;
  }
  function isToday(n) { return todayN() === n; }
  function isLate(n) { var d = getDay(n); return todayN() > n && d && d.liberado && !dayStats(d).complete; }
  /* dia a estudar agora: primeiro dia pronto e incompleto; se tudo estiver completo, o último pronto */
  function nextDay() {
    var last = 1;
    for (var i = 0; i < C.dias.length; i++) {
      var d = C.dias[i]; if (!d.liberado) continue; last = d.n;
      if (!dayStats(d).complete) return d.n;
    }
    return last;
  }
  function maxUnlocked() { return nextDay(); }
  function viewDay() { var d = getDay(state.ui && state.ui.day); return d ? d.n : nextDay(); }
  function activeDay() { var d = getDay(viewDay()); return d && d.liberado ? d.n : nextDay(); }
  function fmtPts(n) { return n.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }
  function mmss(s) { var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r; }
  function norm(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function daysToExam() {
    var t = new Date(), a = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    var p = C.prova.data.split('-').map(Number), b = new Date(p[0], p[1] - 1, p[2]);
    return Math.max(0, Math.round((b - a) / 86400000));
  }

  function dayStats(d) {
    if (!d.liberado) return { blocks: 0, blocksTotal: 0, ex: 0, exTotal: 0, quizBest: null, attempts: 0, pct: 0, complete: false };
    var bl = d.blocos.filter(function (b) { return state.checks[b.id]; }).length;
    var ex = d.exercicios.filter(function (e) { return state.ex[e.id] && state.ex[e.id].done; }).length;
    var at = state.attempts.filter(function (a) { return a.dia === d.n; });
    var best = at.length ? Math.max.apply(null, at.map(function (a) { return a.ok / a.total; })) : null;
    var p = (bl / d.blocos.length + ex / d.exercicios.length + (at.length ? 1 : 0)) / 3;
    return { blocks: bl, blocksTotal: d.blocos.length, ex: ex, exTotal: d.exercicios.length, quizBest: best, attempts: at.length, pct: Math.round(p * 100), complete: bl === d.blocos.length && ex === d.exercicios.length && at.length > 0 };
  }
  function overall() {
    var sum = 0; C.dias.forEach(function (d) { sum += dayStats(d).pct; });
    return Math.round(sum / C.dias.length);
  }

  /* ---------- Cabeçalho e cronômetro ---------- */
  var timer = { running: false, handle: null, tick: 0 };
  function renderHeader() {
    $('#dias').textContent = daysToExam();
    $('#overall').textContent = overall();
    var n = activeDay();
    $('#sess-lbl').textContent = 'Sessão do Dia ' + n;
    $('#sess-t').textContent = mmss(state.study[n] || 0);
    $('#sess-btn').textContent = timer.running ? 'Pausar' : 'Iniciar';
  }
  function toggleTimer() {
    if (timer.running) { timer.running = false; clearInterval(timer.handle); persist(); }
    else {
      timer.running = true; timer.tick = 0;
      timer.handle = setInterval(function () {
        var n = activeDay(); state.study[n] = (state.study[n] || 0) + 1;
        $('#sess-t').textContent = mmss(state.study[n]);
        if (++timer.tick % 10 === 0) { state.updatedAt = Date.now(); saveLocal(); }
      }, 1000);
    }
    renderHeader();
  }

  /* ---------- Aba: Plano ---------- */
  function stampFor(d) {
    var s = dayStats(d);
    if (!d.liberado) return '<span class="stamp mut">Em preparação</span>';
    if (s.complete) return '<span class="stamp ok">Concluído</span>';
    if (isLate(d.n)) return '<span class="stamp late">Atrasado</span>';
    if (isToday(d.n)) return '<span class="stamp">Hoje</span>';
    return '<span class="stamp mut">Liberado</span>';
  }
  function splitBar(t) {
    return '<div class="split" role="img" aria-label="Aula ' + t.aula + ' minutos, exercício ' + t.exercicio + ', quiz ' + t.quiz + '">' +
      '<span class="s1" style="flex:' + t.aula + '">Aula ' + t.aula + '</span>' +
      '<span class="s2" style="flex:' + t.exercicio + '">Ex. ' + t.exercicio + '</span>' +
      '<span class="s3" style="flex:' + t.quiz + '">Quiz ' + t.quiz + '</span></div>';
  }
  function nextStepHtml() {
    var d = getDay(nextDay()), s = dayStats(d);
    if (!d.liberado) {
      return '<section class="card next"><div><h2>Dia ' + d.n + ' em preparação</h2><p>O conteúdo deste dia ainda está sendo escrito. Volte em instantes.</p></div></section>';
    }
    if (s.complete) {
      var pend = C.dias.filter(function (x) { return !x.liberado; }).length;
      return '<section class="card next"><div><h2>' + (pend ? 'Dias liberados concluídos.' : 'Curso concluído.') + '</h2><p>' + (pend ? pend + ' dia(s) ainda em preparação.' : 'Os ' + C.dias.length + ' dias foram estudados. Até a prova, refaça os quizzes e os simulados por matéria até passar de 60% em todos.') + '</p></div><a class="btn" href="#provas">Ir aos simulados</a></section>';
    }
    var falta = [], go = 'aula', lab = 'Continuar a aula';
    if (s.blocks < s.blocksTotal) { var rb = s.blocksTotal - s.blocks; falta.push(rb + (rb === 1 ? ' bloco da aula' : ' blocos da aula')); }
    if (s.ex < s.exTotal) { var re = s.exTotal - s.ex; falta.push(re + (re === 1 ? ' exercício' : ' exercícios')); }
    if (!s.attempts) falta.push('o quiz');
    if (s.blocks === s.blocksTotal) { go = s.ex < s.exTotal ? 'exercicio' : 'quiz'; lab = s.ex < s.exTotal ? 'Ir aos exercícios' : 'Fazer o quiz'; }
    if (!s.blocks && !s.ex && !s.attempts) lab = 'Começar o Dia ' + d.n;
    return '<section class="card next"><div><h2>Dia ' + d.n + ': ' + esc(d.titulo) + '</h2><p>' + fmtDate(d.n) + (isToday(d.n) ? ' (hoje)' : (isLate(d.n) ? ' (atrasado, sem problema: siga daqui)' : '')) + '. Faltam ' + (falta.length > 1 ? falta.slice(0, -1).join(', ') + ' e ' + falta[falta.length - 1] : falta[0]) + '. São 60 minutos no total: ' + d.tempo.aula + ' de aula, ' + d.tempo.exercicio + ' de exercício e ' + d.tempo.quiz + ' de quiz.</p></div><a class="btn primary" href="#' + go + '">' + lab + '</a></section>';
  }
  function diaCard(d) {
    var s = dayStats(d), h = '<article class="card dia ' + (d.liberado ? '' : 'locked') + '">';
    h += '<div class="dia-top"><span class="mono">DIA ' + d.n + ' · ' + fmtDate(d.n).toUpperCase() + '</span>' + stampFor(d) + '</div>';
    h += '<h3>' + esc(d.titulo) + '</h3><p class="resumo">' + esc(d.resumo) + '</p>';
    h += '<p class="resumo mono" style="font-size:12px">Edital: ' + esc(d.itens || '') + '</p>' + splitBar(d.tempo) + '<div class="foot">';
    if (d.liberado) {
      h += '<div class="bar ' + (s.complete ? 'ok' : '') + '"><i style="width:' + s.pct + '%"></i></div><p style="margin-top:8px">' + s.pct + '% concluído · ' + d.blocos.length + ' blocos · 60 min</p>';
      h += '<a class="btn ' + (s.complete ? '' : 'primary') + '" href="#aula" data-act="pick-day" data-day="' + d.n + '">Abrir o Dia ' + d.n + '</a>';
    } else {
      h += '<p>Conteúdo em preparação.</p>';
    }
    return h + '</div></article>';
  }
  function anatomiaHtml() {
    var tq = 0, tp = 0;
    var rows = C.areas.map(function (a) {
      tq += a.q; tp += a.pts;
      return '<div class="anat-row"><span class="nm">' + a.nome + '</span><div class="track" role="img" aria-label="' + a.nome + ': ' + fmtPts(a.pts) + ' pontos"><i style="width:' + (a.pts / 50 * 100) + '%"></i></div><span class="num">' + a.q + ' questões · ' + String(a.pts).replace('.', ',') + ' pts · Dia' + (a.dias.length > 1 ? 's ' : ' ') + a.dias.join(', ') + '</span></div>';
    }).join('');
    var p = C.prova;
    return '<section class="card"><div class="sec-h"><h2>Anatomia da prova</h2><p>Item 10 do edital. Os Conhecimentos Específicos valem metade da nota.</p></div><div class="anat">' + rows + '</div>' +
      '<div class="regras"><div><b>' + tq + '</b>questões objetivas</div><div><b>' + p.alternativas + '</b>alternativas, 1 correta</div><div><b>' + p.horas + ' h</b>de prova</div><div><b>' + p.minimo + ' de ' + tp + '</b>pontos para aprovação (' + Math.round(p.minimo / p.ptsQuestao) + ' acertos)</div></div></section>';
  }
  function mapaHtml() {
    var rows = C.mapa.map(function (m) { return '<tr><td class="cod">' + m.cod + '</td><td>' + esc(m.assunto) + '</td><td class="n">Dia ' + m.dia + '</td><td class="n">' + m.min + ' min</td></tr>'; }).join('');
    return '<section class="card"><details class="mapa"><summary>Mapa do edital por dia</summary><p class="muted" style="margin-top:8px">Todos os itens do Anexo II do cargo de Agente Administrativo estão distribuídos nos ' + C.dias.length + ' dias. Nada ficou de fora.</p><div class="tbl-wrap"><table><thead><tr><th>Item do edital</th><th>Assunto</th><th>Dia</th><th>Aula</th></tr></thead><tbody>' + rows + '</tbody></table></div></details></section>';
  }
  function renderPlano() {
    return nextStepHtml() + '<section><div class="sec-h"><h2 style="font-size:22px">Plano de ' + C.dias.length + ' dias, 1 hora por dia</h2><p>' + fmtDate(1) + ' a ' + fmtDate(C.dias.length) + ': aula em checklist, exercício prático e quiz. De ' + fmtDate(C.dias.length + 1) + ' até a prova (13/12) ficam livres para revisão, quizzes e simulados por matéria.</p></div><div class="grid2">' + C.dias.map(diaCard).join('') + '</div></section>' + anatomiaHtml() + mapaHtml();
  }

  /* ---------- Aba: Aula do dia ---------- */
  function pillsHtml(n) {
    return '<div class="pills" role="group" aria-label="Escolha o dia">' + C.dias.map(function (d) {
      return '<button type="button" class="pill ' + (d.liberado ? '' : 'lock') + '" title="' + fmtDate(d.n) + '" data-act="pick-day" data-day="' + d.n + '" aria-pressed="' + (d.n === n) + '">Dia ' + d.n + (d.liberado ? '' : ' (em breve)') + '</button>';
    }).join('') + '</div>';
  }
  function travadoHtml(d, what) {
    return '<section class="card travado"><span class="stamp mut">Em preparação</span><h2>O Dia ' + d.n + ' ainda está sendo escrito</h2><p>' + esc(d.titulo) + ' (' + fmtDate(d.n) + '). Edital: ' + esc(d.itens || '') + '. Volte em instantes para ' + what + '.</p></section>';
  }
  function blocoHtml(b) {
    var done = !!state.checks[b.id];
    return '<section class="card bloco ' + (done ? 'done' : '') + '" id="' + b.id + '"><header class="bloco-h">' +
      '<label class="chk"><input type="checkbox" data-block="' + b.id + '" ' + (done ? 'checked' : '') + '><span class="box" aria-hidden="true"></span><span class="sr">Concluí o bloco ' + esc(b.titulo) + '</span></label>' +
      '<div class="bloco-t"><span class="mono cod">ITEM ' + b.cod + ' · ' + b.min + ' MIN</span><h3>' + esc(b.titulo) + '</h3></div><span class="stamp mini">Lido</span></header>' +
      '<div class="bloco-b"><ul class="pontos">' + b.pontos.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>' +
      '<div class="cai"><h4>Cai na prova</h4><ul>' + b.cai.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div>' +
      '<p class="macete mono"><b>Macete</b>' + esc(b.macete) + '</p></div></section>';
  }
  function renderAula() {
    var n = viewDay(), d = getDay(n);
    var h = pillsHtml(n);
    if (!d.liberado) return h + travadoHtml(d, 'a aula, o exercício e o quiz');
    var s = dayStats(d);
    h += '<section class="card aula-h"><div><div class="mono muted" style="font-size:12px;letter-spacing:.08em">DIA ' + d.n + ' · ' + fmtDate(d.n).toUpperCase() + ' · ' + esc(d.area.toUpperCase()) + '</div><h2 class="big">' + esc(d.titulo) + '</h2><p>' + esc(d.resumo) + ' Marque cada bloco quando terminar de estudar.</p></div>' +
      '<div class="prog-box"><div class="lab"><span>Blocos lidos</span><span id="aula-n">' + s.blocks + ' de ' + s.blocksTotal + '</span></div><div class="bar" id="aula-bar"><i style="width:' + (s.blocks / s.blocksTotal * 100) + '%"></i></div>' + splitBar(d.tempo) + '</div></section>';
    h += d.blocos.map(blocoHtml).join('');
    h += '<div class="actions"><a class="btn primary" href="#exercicio">Ir ao exercício prático</a><a class="btn" href="#quiz">Fazer o quiz do dia</a></div>';
    return h;
  }
  function updateAulaProgress() {
    var d = getDay(viewDay()); if (!d || !d.liberado) return;
    var s = dayStats(d), n = $('#aula-n'), b = $('#aula-bar i');
    if (n) n.textContent = s.blocks + ' de ' + s.blocksTotal;
    if (b) b.style.width = (s.blocks / s.blocksTotal * 100) + '%';
    renderHeader();
  }

  /* ---------- Aba: Exercício ---------- */
  function exCard(ex) {
    var st = state.ex[ex.id] || { a: {}, done: false };
    var acertos = 0;
    var lis = ex.itens.map(function (it, i) {
      var sel = st.a[i], fb = '';
      if (st.done) {
        var ok = sel === it.c; if (ok) acertos++;
        fb = '<div class="fb ' + (ok ? 'ok' : 'bad') + '"><b>' + (ok ? 'Correto' : (sel === undefined || sel === '' ? 'Sem resposta' : 'Errado')) + '</b>' + (ok ? '' : 'Resposta: ' + esc(ex.opcoes[it.c]) + '. ') + esc(it.e) + '</div>';
      }
      var opts = '<option value="">Escolha…</option>' + ex.opcoes.map(function (o, k) { return '<option value="' + k + '"' + (String(sel) === String(k) ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('');
      return '<li><div><p>' + esc(it.t) + '</p><label class="sr" for="' + ex.id + '-' + i + '">Resposta do item ' + (i + 1) + '</label><select id="' + ex.id + '-' + i + '" data-exsel="' + ex.id + '" data-i="' + i + '" ' + (st.done ? 'disabled' : '') + '>' + opts + '</select>' + fb + '</div></li>';
    }).join('');
    var foot = st.done
      ? '<span class="chip ' + (acertos === ex.itens.length ? 'ok' : 'warn') + '">' + acertos + ' de ' + ex.itens.length + ' corretos</span><button class="btn sm" type="button" data-act="ex-redo" data-id="' + ex.id + '">Refazer</button>'
      : '<button class="btn primary sm" type="button" data-act="ex-check" data-id="' + ex.id + '">Corrigir</button><span class="muted" style="font-size:13px">Itens sem resposta contam como erro.</span>';
    return '<article class="card ex" id="card-' + ex.id + '"><div class="sec-h" style="margin-bottom:0"><h3>' + esc(ex.titulo) + '</h3>' + (st.done ? '<span class="stamp ok">Corrigido</span>' : '') + '</div><p class="instr">' + esc(ex.instr) + '</p><ol>' + lis + '</ol><footer>' + foot + '</footer></article>';
  }
  function exSummary(d) {
    var done = 0, ok = 0, tot = 0;
    d.exercicios.forEach(function (ex) {
      var st = state.ex[ex.id]; tot += ex.itens.length;
      if (st && st.done) { done++; ex.itens.forEach(function (it, i) { if (st.a[i] === it.c) ok++; }); }
    });
    return { done: done, total: d.exercicios.length, ok: ok, itens: tot };
  }
  function renderExercicio() {
    var n = viewDay(), d = getDay(n), h = pillsHtml(n);
    if (!d.liberado) return h + travadoHtml(d, 'os exercícios');
    var s = exSummary(d);
    h += '<section class="card"><div class="sec-h" style="margin-bottom:0"><div><h2>Exercício prático do Dia ' + d.n + '</h2><p>Classifique, identifique e decida como na prova. Tempo sugerido: ' + d.tempo.exercicio + ' minutos.</p></div><span class="chip" id="ex-sum">' + s.done + ' de ' + s.total + ' corrigidos · ' + s.ok + ' acertos</span></div></section>';
    return h + d.exercicios.map(exCard).join('');
  }

  /* ---------- Aba: Quiz ---------- */
  var Q = null;
  function quizOf(n) { return getDay(n).quiz; }
  function histHtml(n) {
    var at = state.attempts.filter(function (a) { return a.dia === n; }).slice(-5).reverse();
    if (!at.length) return '<p class="vazio">Nenhuma tentativa ainda neste dia.</p>';
    return '<div class="hist">' + at.map(function (a) {
      var p = Math.round(a.ok / a.total * 100), dt = new Date(a.at);
      return '<div class="r"><span class="mono muted">' + dt.toLocaleDateString('pt-BR') + ' ' + dt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) + '</span><span class="mono">' + a.ok + '/' + a.total + '</span><div class="bar ' + (p >= C.prova.minimo ? 'ok' : '') + '"><i style="width:' + p + '%"></i></div></div>';
    }).join('') + '</div>';
  }
  function placarHtml(qs) {
    var ok = 0, err = 0, resp = 0;
    Q.picks.forEach(function (p, i) { if (p !== undefined) { resp++; if (p === qs[i].c) ok++; else err++; } });
    var rest = qs.length - resp;
    return '<section class="placar" aria-label="Placar"><div class="cell ok"><div class="lbl">Acertos</div><div class="val">' + ok + '</div></div><div class="cell bad"><div class="lbl">Erros</div><div class="val">' + err + '</div></div><div class="cell"><div class="lbl">Restantes</div><div class="val">' + rest + '</div></div><div class="cell"><div class="lbl">Pontos</div><div class="val">' + fmtPts(ok * C.prova.ptsQuestao) + '<small class="muted" style="font-size:13px;font-family:var(--f-body);font-weight:400"> / ' + fmtPts(qs.length * C.prova.ptsQuestao) + '</small></div></div></section>';
  }
  function renderQuiz() {
    var n = Q ? Q.dia : viewDay(), d = getDay(n), qs, h = '';
    if (!Q) h += pillsHtml(n);
    if (!d.liberado) return h + travadoHtml(d, 'o quiz');
    qs = quizOf(n);
    if (!Q) {
      var s = dayStats(d);
      return h + '<section class="card"><div class="sec-h"><h2>Quiz do Dia ' + n + '</h2><span class="chip">' + qs.length + ' questões · ' + C.prova.alternativas + ' alternativas</span></div>' +
        '<p style="max-width:64ch">Mesmo formato da prova: cinco alternativas e uma correta. Cada questão vale ' + fmtPts(C.prova.ptsQuestao) + ' pontos e a meta é ' + C.prova.minimo + '% (na prova, ' + C.prova.minimo + ' de 100 pontos). Você vê a explicação logo após responder. Tempo sugerido: ' + d.tempo.quiz + ' minutos.</p>' +
        '<div class="actions"><button class="btn primary" type="button" data-act="q-start">' + (s.attempts ? 'Refazer o quiz' : 'Começar o quiz') + '</button></div></section>' +
        '<section class="card"><div class="sec-h"><h2 style="font-size:18px">Últimas tentativas</h2>' + (s.quizBest !== null ? '<span class="chip ' + (s.quizBest * 100 >= C.prova.minimo ? 'ok' : 'warn') + '">Melhor: ' + Math.round(s.quizBest * 100) + '%</span>' : '') + '</div>' + histHtml(n) + '</section>';
    }
    if (Q.phase === 'done') return h + resultadoHtml(qs, n);
    var q = qs[Q.i], ans = Q.picks[Q.i], answered = ans !== undefined;
    h += placarHtml(qs);
    h += '<section class="card"><div class="q-head"><span>QUESTÃO ' + (Q.i + 1) + ' DE ' + qs.length + '</span><span>DIA ' + n + '</span></div><p class="q-text">' + esc(q.p) + '</p><div class="opts" role="group" aria-label="Alternativas">';
    q.o.forEach(function (o, k) {
      var cls = '';
      if (answered) { if (k === q.c) cls = 'ok'; else if (k === ans) cls = 'bad'; }
      h += '<button type="button" class="opt ' + cls + '" data-act="q-pick" data-k="' + k + '" ' + (answered ? 'disabled' : '') + '><span class="l">' + LETRAS[k] + '</span><span>' + esc(o) + '</span></button>';
    });
    h += '</div>';
    if (answered) {
      h += '<div class="expl"><b>' + (ans === q.c ? 'Correto' : 'Errado, a certa é ' + LETRAS[q.c]) + '</b>' + esc(q.e) + '</div>';
      h += '<div class="actions"><button class="btn primary" type="button" data-act="q-next">' + (Q.i < qs.length - 1 ? 'Próxima questão' : 'Ver resultado') + '</button></div>';
    }
    return h + '</section>';
  }
  function resultadoHtml(qs, n) {
    var ok = 0, miss = [];
    Q.picks.forEach(function (p, i) { if (p === qs[i].c) ok++; else miss.push(i); });
    var p = Math.round(ok / qs.length * 100), pass = p >= C.prova.minimo;
    var h = placarHtml(qs);
    h += '<section class="card"><div class="resultado"><div class="nota">' + ok + '/' + qs.length + '</div><div><span class="chip ' + (pass ? 'ok' : 'warn') + '">' + p + '% · ' + (pass ? 'acima' : 'abaixo') + ' da meta de ' + C.prova.minimo + '%</span><p style="margin-top:10px;max-width:60ch">' +
      (pass ? 'Bom resultado. Revise as questões erradas abaixo para fechar as lacunas.' : 'Releia os blocos ligados às questões erradas e refaça o quiz. A prova exige 60% de acertos.') + '</p><div class="actions"><button class="btn primary" type="button" data-act="q-restart">Refazer o quiz</button><a class="btn" href="#progresso" data-act="q-leave">Ver progresso</a></div></div></div></section>';
    if (miss.length) {
      h += '<section class="card"><div class="sec-h"><h2 style="font-size:18px">Para revisar</h2><p>' + miss.length + ' questão(ões) errada(s)</p></div><div class="erros">' + miss.map(function (i) {
        var q = qs[i];
        return '<div class="erro"><p><b>Q' + (i + 1) + '.</b> ' + esc(q.p) + '</p><p>Resposta certa: ' + LETRAS[q.c] + ') ' + esc(q.o[q.c]) + ' ' + esc(q.e) + '</p></div>';
      }).join('') + '</div></section>';
    }
    return h;
  }
  function finishQuiz() {
    var qs = quizOf(Q.dia), ok = 0;
    Q.picks.forEach(function (p, i) { if (p === qs[i].c) ok++; });
    state.attempts.push({ dia: Q.dia, ok: ok, total: qs.length, at: Date.now() });
    if (state.attempts.length > 40) state.attempts = state.attempts.slice(-40);
    Q.phase = 'done'; persist();
  }

  /* ---------- Aba: Glossário ---------- */
  var G = { q: '', a: 'Todas' };
  function glossTerms() {
    var q = norm(G.q.trim());
    return C.glossario.filter(function (g) {
      var d = getDay(g.dia); if (!d || !d.liberado) return false;
      if (G.a !== 'Todas' && g.a !== G.a) return false;
      return !q || norm(g.t).indexOf(q) >= 0 || norm(g.d).indexOf(q) >= 0;
    }).sort(function (a, b) { return a.t.localeCompare(b.t, 'pt-BR'); });
  }
  function hl(text) {
    var q = G.q.trim(); if (!q) return esc(text);
    var i = norm(text).indexOf(norm(q)); if (i < 0) return esc(text);
    return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
  }
  function glossListHtml() {
    var list = glossTerms();
    if (!list.length) return '<p class="vazio">Nenhum termo encontrado. Tente outra palavra.</p>';
    return '<div class="gl">' + list.map(function (g) { return '<article><h3>' + hl(g.t) + '<span>Dia ' + g.dia + '</span></h3><p>' + hl(g.d) + '</p></article>'; }).join('') + '</div>';
  }
  function renderGlossario() {
    var areas = ['Todas'];
    C.glossario.forEach(function (g) { var d = getDay(g.dia); if (d && d.liberado && areas.indexOf(g.a) < 0) areas.push(g.a); });
    return '<section class="card"><div class="sec-h"><h2>Glossário</h2><p id="gl-count"></p></div><div class="busca"><label class="sr" for="gl-q">Buscar termo</label><input id="gl-q" type="search" placeholder="Buscar termo ou definição" value="' + esc(G.q) + '" autocomplete="off"><div class="chips" role="group" aria-label="Filtrar por área">' +
      areas.map(function (a) { return '<button type="button" data-act="gl-area" data-a="' + esc(a) + '" aria-pressed="' + (G.a === a) + '">' + esc(a) + '</button>'; }).join('') + '</div></div></section><div id="gl-list">' + glossListHtml() + '</div>';
  }
  function updateGlossCount() { var c = $('#gl-count'); if (c) c.textContent = glossTerms().length + ' termos disponíveis'; }

  /* ---------- Aba: Progresso ---------- */
  function ringHtml(p) {
    var r = 58, c = 2 * Math.PI * r, off = c * (1 - p / 100);
    return '<div class="ring"><svg width="140" height="140" viewBox="0 0 140 140" role="img" aria-label="' + p + '% do curso"><circle cx="70" cy="70" r="' + r + '" fill="none" stroke="var(--line)" stroke-width="12"/><circle cx="70" cy="70" r="' + r + '" fill="none" stroke="var(--accent)" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg><div class="c"><b>' + p + '%</b><span>do curso</span></div></div>';
  }
  function diaProgCard(d) {
    var s = dayStats(d), min = Math.floor((state.study[d.n] || 0) / 60);
    if (!d.liberado) return '<article class="card dia locked"><div class="dia-top"><span class="mono">DIA ' + d.n + '</span>' + stampFor(d) + '</div><h3>' + esc(d.titulo) + '</h3><p class="resumo">Em preparação.</p></article>';
    var quizTxt = s.quizBest === null ? 'sem tentativa' : Math.round(s.quizBest * 100) + '%';
    return '<article class="card dia"><div class="dia-top"><span class="mono">DIA ' + d.n + '</span>' + stampFor(d) + '</div><h3>' + esc(d.titulo) + '</h3><div class="kv">' +
      '<div class="row"><span>Aula</span><div class="bar"><i style="width:' + (s.blocks / s.blocksTotal * 100) + '%"></i></div><span class="v">' + s.blocks + '/' + s.blocksTotal + '</span></div>' +
      '<div class="row"><span>Exercícios</span><div class="bar"><i style="width:' + (s.ex / s.exTotal * 100) + '%"></i></div><span class="v">' + s.ex + '/' + s.exTotal + '</span></div>' +
      '<div class="row"><span>Melhor quiz</span><div class="bar ' + (s.quizBest !== null && s.quizBest * 100 >= C.prova.minimo ? 'ok' : '') + '"><i style="width:' + (s.quizBest === null ? 0 : s.quizBest * 100) + '%"></i></div><span class="v">' + quizTxt + '</span></div>' +
      '<div class="row"><span>Tempo</span><div></div><span class="v">' + min + ' min</span></div></div></article>';
  }
  function chartHtml() {
    var at = state.attempts.slice(-10);
    if (!at.length) return '<p class="vazio">Faça um quiz para ver seu desempenho aqui.</p>';
    var cols = at.map(function (a) {
      var p = Math.round(a.ok / a.total * 100);
      return '<div class="col ' + (p < C.prova.minimo ? 'low' : '') + '" title="Dia ' + a.dia + ': ' + a.ok + ' de ' + a.total + '"><span>' + p + '%</span><i style="height:' + (p * 1.1) + 'px"></i></div>';
    }).join('');
    return '<div class="chart" role="img" aria-label="Desempenho nos últimos quizzes">' + cols + '<div class="meta" style="bottom:' + (C.prova.minimo * 1.1) + 'px"><em>meta ' + C.prova.minimo + '%</em></div></div><p class="muted" style="font-size:13px;margin-top:8px">Últimas ' + at.length + ' tentativas, da mais antiga para a mais recente. Barras em âmbar ficaram abaixo da meta.</p>';
  }
  function renderProgresso() {
    var p = overall(), tot = 0, glo = C.glossario.filter(function (g) { var d = getDay(g.dia); return d && d.liberado; }).length;
    C.dias.forEach(function (d) { tot += Math.floor((state.study[d.n] || 0) / 60); });
    var ms = '';
    C.dias.forEach(function (d) {
      var s = dayStats(d);
      ms += '<li><span class="chip ' + (s.complete ? 'ok' : 'mut') + '">' + (s.complete ? 'feito' : (d.liberado ? 'em curso' : 'em preparação')) + '</span>Dia ' + d.n + ' (' + fmtDate(d.n) + ') completo</li>';
    });
    return '<section class="card prog-top">' + ringHtml(p) + '<div><h2>Seu progresso</h2><p class="muted" style="margin-top:6px;max-width:58ch">Cada dia tem o mesmo peso: blocos de aula, exercícios corrigidos e ao menos uma tentativa de quiz.</p><div class="actions" style="margin-top:12px"><span class="chip">' + tot + ' min estudados</span><span class="chip">' + state.attempts.length + ' quizzes feitos</span><span class="chip">' + glo + ' termos no glossário</span></div></div></section>' +
      '<div class="grid3">' + C.dias.map(diaProgCard).join('') + '</div>' +
      '<section class="grid2"><div class="card"><div class="sec-h"><h2 style="font-size:18px">Desempenho nos quizzes</h2></div>' + chartHtml() + '</div><div class="card"><div class="sec-h"><h2 style="font-size:18px">Marcos</h2></div><ul class="mile">' + ms + '</ul></div></section>';
  }

  /* ---------- Aba: Provas e simulados por matéria ---------- */
  var S = null; // sessão: { m: id da matéria, i, picks, phase }
  function matOf(id) { for (var i = 0; i < (P.materias || []).length; i++) if (P.materias[i].id === id) return P.materias[i]; return null; }
  function simPct(ok, total) { return Math.round(ok / total * 100); }
  function simPlacar(qs) {
    var ok = 0, err = 0;
    S.picks.forEach(function (p, i) { if (p === qs[i].c) ok++; else err++; });
    var rest = qs.length - ok - err, resp = ok + err;
    return '<section class="placar" aria-label="Placar do simulado"><div class="cell ok"><div class="lbl">Acertos</div><div class="val">' + ok + '</div></div><div class="cell bad"><div class="lbl">Erros</div><div class="val">' + err + '</div></div><div class="cell"><div class="lbl">Restantes</div><div class="val">' + rest + '</div></div><div class="cell"><div class="lbl">Aproveitamento</div><div class="val">' + (resp ? simPct(ok, resp) : 0) + '<small class="muted" style="font-size:13px;font-family:var(--f-body);font-weight:400">%</small></div></div></section>';
  }
  function provaCard(p) {
    return '<article class="card prova"><div class="dia-top"><span class="mono">' + esc(p.banca) + ' · ' + p.ano + '</span><span class="chip mut">' + p.questoes + ' questões</span></div>' +
      '<h3>' + esc(p.titulo) + '</h3><p class="resumo">' + esc(p.nivel) + '</p><p class="resumo">' + esc(p.estrutura) + '</p><p class="resumo">' + esc(p.foco) + '</p>' +
      '<div class="links"><a class="btn primary sm" href="' + esc(p.pdf) + '" target="_blank" rel="noopener">Abrir a prova (PDF)</a>' +
      '<a class="btn sm" href="' + esc(p.ytBusca) + '" target="_blank" rel="noopener">Buscar resolução no YouTube</a>' +
      '<a class="btn sm" href="' + esc(p.edital) + '" target="_blank" rel="noopener">Edital</a></div></article>';
  }
  function simRuns(id) { return (state.sim || []).filter(function (a) { return a.m === id; }); }
  function srcCount(m) {
    var c = { Douradina: 0, 'Prado Ferreira': 0, 'Ivaiporã': 0 };
    m.questoes.forEach(function (q) { Object.keys(c).forEach(function (k) { if (q.src.indexOf(k) >= 0) c[k]++; }); });
    return Object.keys(c).filter(function (k) { return c[k]; }).map(function (k) { return k + ' ' + c[k]; }).join(' · ');
  }
  function materiaCard(m) {
    var runs = simRuns(m.id), best = runs.length ? Math.max.apply(null, runs.map(function (a) { return a.ok / a.total; })) : null;
    return '<article class="card prova"><div class="dia-top"><span class="mono">SIMULADO</span><span class="chip mut">' + m.questoes.length + ' questões</span></div><h3>' + esc(m.nome) + '</h3>' +
      '<p class="resumo">Assuntos de questões das provas: ' + esc(srcCount(m)) + '.</p>' +
      '<div class="links"><button class="btn primary sm" type="button" data-act="sim-start" data-m="' + m.id + '">' + (runs.length ? 'Refazer' : 'Começar') + '</button>' +
      (best !== null ? '<span class="chip ' + (best * 100 >= P.minimo ? 'ok' : 'warn') + '">Melhor: ' + Math.round(best * 100) + '% · ' + runs.length + 'x</span>' : '<span class="chip mut">sem tentativas</span>') + '</div></article>';
  }
  function simHist() {
    var at = (state.sim || []).filter(function (a) { return a.m; }).slice(-8).reverse();
    if (!at.length) return '<p class="vazio">Nenhuma tentativa ainda.</p>';
    return '<ul class="hist">' + at.map(function (a) {
      var p = simPct(a.ok, a.total), d = new Date(a.at), m = matOf(a.m);
      return '<li><span class="chip ' + (p >= P.minimo ? 'ok' : 'warn') + '">' + p + '%</span> ' + esc(m ? m.nome : a.m) + ' · ' + a.ok + ' de ' + a.total + ' · ' + d.toLocaleDateString('pt-BR') + '</li>';
    }).join('') + '</ul>';
  }
  function simResultado(m) {
    var qs = m.questoes, ok = 0, miss = [];
    S.picks.forEach(function (p, i) { if (p === qs[i].c) ok++; else miss.push(i); });
    var p = simPct(ok, qs.length), pass = p >= P.minimo;
    var h = simPlacar(qs);
    h += '<section class="card"><div class="resultado"><div class="nota">' + ok + '/' + qs.length + '</div><div><span class="chip ' + (pass ? 'ok' : 'warn') + '">' + p + '% · ' + (pass ? 'acima' : 'abaixo') + ' da meta de ' + P.minimo + '%</span>' +
      '<p style="margin-top:10px;max-width:60ch">' + (pass ? 'Bom resultado em ' + esc(m.nome) + '. Revise os erros abaixo e siga para outra matéria.' : 'Revise os erros abaixo, releia o conteúdo ligado a eles e refaça este simulado.') + '</p><div class="actions"><button class="btn primary" type="button" data-act="sim-restart">Refazer este simulado</button><button class="btn" type="button" data-act="sim-quit">Voltar às matérias</button></div></div></div></section>';
    if (miss.length) {
      h += '<section class="card"><div class="sec-h"><h2 style="font-size:18px">Para revisar</h2><p>' + miss.length + ' questão(ões) errada(s)</p></div><div class="erros">' + miss.map(function (i) {
        var q = qs[i];
        return '<div class="erro"><p><b>Q' + (i + 1) + '.</b> ' + esc(q.p) + '</p><p>Resposta certa: ' + LETRAS[q.c] + ') ' + esc(q.o[q.c]) + ' ' + esc(q.e) + ' <span class="muted">(assunto de ' + esc(q.src) + ')</span></p></div>';
      }).join('') + '</div></section>';
    }
    return h;
  }
  function renderProvas() {
    var m = S ? matOf(S.m) : null;
    if (S && m) {
      var qs = m.questoes;
      if (S.phase === 'done') return simResultado(m);
      var q = qs[S.i], ans = S.picks[S.i], answered = ans !== undefined;
      var h = simPlacar(qs);
      h += '<section class="card"><div class="q-head"><span>QUESTÃO ' + (S.i + 1) + ' DE ' + qs.length + '</span><span>' + esc(m.nome).toUpperCase() + '</span></div><p class="q-text">' + esc(q.p) + '</p><div class="opts" role="group" aria-label="Alternativas">';
      q.o.forEach(function (o, k) {
        var cls = '';
        if (answered) { if (k === q.c) cls = 'ok'; else if (k === ans) cls = 'bad'; }
        h += '<button type="button" class="opt ' + cls + '" data-act="sim-pick" data-k="' + k + '" ' + (answered ? 'disabled' : '') + '><span class="l">' + LETRAS[k] + '</span><span>' + esc(o) + '</span></button>';
      });
      h += '</div>';
      if (answered) {
        h += '<div class="expl"><b>' + (ans === q.c ? 'Correto' : 'Errado, a certa é ' + LETRAS[q.c]) + '</b>' + esc(q.e) + ' <span class="muted">Assunto de ' + esc(q.src) + '.</span></div>';
        h += '<div class="actions"><button class="btn primary" type="button" data-act="sim-next">' + (S.i < qs.length - 1 ? 'Próxima questão' : 'Ver resultado') + '</button></div>';
      }
      return h + '</section>';
    }
    var total = (P.materias || []).reduce(function (t, x) { return t + x.questoes.length; }, 0);
    return '<section class="card"><div class="sec-h"><h2>Provas anteriores da FAFIPA (nível médio)</h2><span class="chip">' + P.provas.length + ' provas</span></div>' +
      '<p style="max-width:70ch">Três provas reais da banca do seu concurso, todas de cargos administrativos de nível médio. Cada cartão leva ao caderno em PDF, ao edital e a uma busca no YouTube pela resolução. O PDF traz a marcação de gabarito preliminar; para o definitivo, consulte o <a href="' + esc(P.fafipa) + '" target="_blank" rel="noopener">site da FAFIPA</a>.</p>' +
      '<p class="muted" style="font-size:13px;max-width:70ch;margin-top:8px">Os vídeos são links de busca, porque não consegui confirmar um vídeo específico resolvendo cada uma destas provas. Os cadernos ficam hospedados fora deste painel (QConcursos).</p></section>' +
      '<div class="grid3">' + P.provas.map(provaCard).join('') + '</div>' +
      '<section class="card"><div class="sec-h"><h2>Simulados por matéria</h2><span class="chip">' + total + ' questões · ' + C.prova.alternativas + ' alternativas</span></div>' +
      '<p style="max-width:70ch">Cada simulado reúne os assuntos cobrados pela FAFIPA naquela matéria nas três provas. As questões são originais (outro cenário e outros números) e cada uma indica a prova e a questão cujo assunto ela segue. Nenhuma matéria tem 30 questões completas nas provas (Específicos tem 55, que dividi em dois simulados), então cada simulado traz todas as que existem. A meta é ' + P.minimo + '%. Não altera o progresso dos Dias 1 a 3.</p>' +
      '<p class="muted" style="font-size:13px;max-width:70ch;margin-top:8px">Ficaram de fora as questões sobre leis orgânicas e estatutos de Douradina, Prado Ferreira e Ivaiporã, e sobre a história local de cada cidade, porque não valem para Curitiba.</p></section>' +
      '<div class="grid3">' + P.materias.map(materiaCard).join('') + '</div>' +
      '<section class="card"><div class="sec-h"><h2 style="font-size:18px">Últimas tentativas</h2></div>' + simHist() + '</section>';
  }
  function finishSim() {
    var m = matOf(S.m), qs = m.questoes, ok = 0;
    S.picks.forEach(function (p, i) { if (p === qs[i].c) ok++; });
    state.sim = (state.sim || []).concat([{ m: m.id, ok: ok, total: qs.length, at: Date.now() }]).slice(-40);
    S.phase = 'done'; persist();
  }

  /* ---------- Roteamento e render ---------- */
  function currentTab() { var h = location.hash.replace('#', ''); return TABS.some(function (t) { return t[0] === h; }) ? h : 'plano'; }
  function renderTabs() {
    var cur = currentTab();
    $('#tabs').innerHTML = TABS.map(function (t) { return '<a href="#' + t[0] + '"' + (t[0] === cur ? ' aria-current="page"' : '') + '>' + t[1] + '</a>'; }).join('');
  }
  function renderAll() {
    renderTabs(); renderHeader();
    var tab = currentTab(), v = $('#view'), html;
    if (tab === 'aula') html = renderAula();
    else if (tab === 'exercicio') html = renderExercicio();
    else if (tab === 'quiz') html = renderQuiz();
    else if (tab === 'glossario') html = renderGlossario();
    else if (tab === 'provas') html = renderProvas();
    else if (tab === 'progresso') html = renderProgresso();
    else html = renderPlano();
    v.innerHTML = html;
    if (tab === 'glossario') updateGlossCount();
  }
  window.addEventListener('hashchange', function () { if (currentTab() !== 'quiz') Q = null; if (currentTab() !== 'provas') S = null; renderAll(); window.scrollTo(0, 0); });

  /* ---------- Eventos ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el) return;
    var act = el.getAttribute('data-act');
    if (act === 'tm-toggle') return toggleTimer();
    if (act === 'pick-day') {
      state.ui.day = Number(el.getAttribute('data-day')); persist();
      if (el.tagName === 'A') return; // o hash troca de aba e renderiza
      return renderAll();
    }
    if (act === 'ex-check') {
      var id = el.getAttribute('data-id'), st = state.ex[id] || { a: {}, done: false };
      st.done = true; state.ex[id] = st; persist();
      var ex = getDay(viewDay()).exercicios.filter(function (x) { return x.id === id; })[0];
      $('#card-' + id).outerHTML = exCard(ex); updateExSummary(); renderHeader(); return;
    }
    if (act === 'ex-redo') {
      var id2 = el.getAttribute('data-id'); state.ex[id2] = { a: {}, done: false }; persist();
      var ex2 = getDay(viewDay()).exercicios.filter(function (x) { return x.id === id2; })[0];
      $('#card-' + id2).outerHTML = exCard(ex2); updateExSummary(); renderHeader(); return;
    }
    if (act === 'q-start' || act === 'q-restart') { Q = { dia: act === 'q-start' ? viewDay() : Q.dia, i: 0, picks: [], phase: 'q' }; renderAll(); return; }
    if (act === 'q-pick') { if (Q.picks[Q.i] !== undefined) return; Q.picks[Q.i] = Number(el.getAttribute('data-k')); renderAll(); return; }
    if (act === 'q-next') {
      var qs = quizOf(Q.dia);
      if (Q.i < qs.length - 1) Q.i++; else finishQuiz();
      renderAll(); window.scrollTo(0, 0); return;
    }
    if (act === 'sim-start' || act === 'sim-restart') { S = { m: act === 'sim-start' ? el.getAttribute('data-m') : S.m, i: 0, picks: [], phase: 'q' }; renderAll(); window.scrollTo(0, 0); return; }
    if (act === 'sim-pick') { if (!S || S.picks[S.i] !== undefined) return; S.picks[S.i] = Number(el.getAttribute('data-k')); renderAll(); return; }
    if (act === 'sim-next') {
      if (S.i < matOf(S.m).questoes.length - 1) S.i++; else finishSim();
      renderAll(); window.scrollTo(0, 0); return;
    }
    if (act === 'sim-quit') { S = null; renderAll(); window.scrollTo(0, 0); return; }
    if (act === 'gl-area') { G.a = el.getAttribute('data-a'); renderAll(); return; }
  });
  function updateExSummary() {
    var d = getDay(viewDay()), s = exSummary(d), c = $('#ex-sum');
    if (c) c.textContent = s.done + ' de ' + s.total + ' corrigidos · ' + s.ok + ' acertos';
  }
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.matches('[data-block]')) {
      state.checks[t.getAttribute('data-block')] = t.checked; persist();
      var card = t.closest('.bloco'); if (card) card.classList.toggle('done', t.checked);
      updateAulaProgress(); return;
    }
    if (t.matches('[data-exsel]')) {
      var id = t.getAttribute('data-exsel'), i = t.getAttribute('data-i'), st = state.ex[id] || { a: {}, done: false };
      if (t.value === '') delete st.a[i]; else st.a[i] = Number(t.value);
      state.ex[id] = st; persist();
    }
  });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'gl-q') { G.q = e.target.value; $('#gl-list').innerHTML = glossListHtml(); updateGlossCount(); }
  });
  /* chaves numéricas de st.a vêm como string após o JSON; compare sempre via Number */
  Object.keys(state.ex).forEach(function (id) {
    var st = state.ex[id]; if (!st || !st.a) return;
    Object.keys(st.a).forEach(function (k) { st.a[k] = Number(st.a[k]); });
  });

  renderAll();
  initRemote();
})();

// Lo que ve quien recibe un signo o un reto de Visualia. Nada sale de aquí: lo que va detrás de la almohadilla (el
// nombre, los signos) el navegador no se lo manda a nadie, y esta página no carga nada de otros sitios.
// El formato del enlace es el de `Letter`, en ios-nativo/CourseKit (Duel.swift). Lo que trae no se cree: se comprueba.
'use strict';
const STORE = 'https://apps.apple.com/app/id6828894955';
const T = {
  es: { from: n => `${n} te manda un signo`, sent: 'Te mandan un signo', what: 'Míralo. ¿Qué dice?', yes: '¡Eso es!', no: 'Casi', so: w => `Así se dice «${w}».`, is: w => `Es «${w}».`,
    slow: 'Despacio', get: 'Descargar Visualia, gratis', have: 'Ya la tengo: abrir en Visualia', after: 'Aprende más signos y contesta con otro.', signs: 'Alguien signa',
    dares: n => `${n} te reta`, dared: 'Te retan', five: n => `Son cinco signos y ha acertado ${n}. Se pueden sacar mirando bien.`, ok: 'Acepto', step: (a, b) => `Signo ${a} de ${b}`, next: 'Seguir',
    you: 'Tú', rival: 'Tu rival', won: '¡Has ganado!', tie: 'Empate', lost: 'Por poco', back: 'Con Visualia se lo dices, y pides la revancha.', reply: n => `${n} te ha contestado`, replied: 'Te han contestado', open: 'Ábrelo en Visualia para la revancha.', again: 'Si la descargas ahora, vuelve a tocar el enlace del mensaje.' },
  en: { from: n => `${n} sent you a sign`, sent: 'You’ve been sent a sign', what: 'Watch it. What does it say?', yes: 'That’s it!', no: 'Almost', so: w => `That is how you say “${w}”.`, is: w => `It is “${w}”.`,
    slow: 'Slow', get: 'Get Visualia, free', have: 'I have it: open in Visualia', after: 'Learn more signs and send one back.', signs: 'Someone signing',
    dares: n => `${n} dares you`, dared: 'You’ve been dared', five: n => `Five signs, and they got ${n}. You can work them out if you look closely.`, ok: 'I’m in', step: (a, b) => `Sign ${a} of ${b}`, next: 'Next',
    you: 'You', rival: 'Your rival', won: 'You won!', tie: 'It’s a tie', lost: 'So close', back: 'With Visualia you can tell them, and ask for a rematch.', reply: n => `${n} has answered`, replied: 'You have an answer', open: 'Open it in Visualia for a rematch.', again: 'If you download it now, tap the link in the message again.' },
  pt: { from: n => `${n} mandou um sinal para você`, sent: 'Mandaram um sinal para você', what: 'Veja. O que ele diz?', yes: 'É isso!', no: 'Quase', so: w => `É assim que se diz «${w}».`, is: w => `É «${w}».`,
    slow: 'Devagar', get: 'Baixar o Visualia, grátis', have: 'Já tenho: abrir no Visualia', after: 'Aprenda mais sinais e responda com outro.', signs: 'Alguém sinaliza',
    dares: n => `${n} desafia você`, dared: 'Você foi desafiado', five: n => `São cinco sinais, e a marca é ${n}. Dá para descobrir olhando bem.`, ok: 'Aceito', step: (a, b) => `Sinal ${a} de ${b}`, next: 'Continuar',
    you: 'Você', rival: 'Seu rival', won: 'Você ganhou!', tie: 'Empate', lost: 'Por pouco', back: 'Com o Visualia você conta o resultado e pede a revanche.', reply: n => `${n} respondeu`, replied: 'Você tem uma resposta', open: 'Abra no Visualia para a revanche.', again: 'Se você baixar agora, toque de novo no link da mensagem.' },
  fr: { from: n => `${n} t’envoie un signe`, sent: 'On t’envoie un signe', what: 'Regarde. Que dit-il ?', yes: 'C’est ça !', no: 'Presque', so: w => `C’est comme ça qu’on dit « ${w} ».`, is: w => `C’est « ${w} ».`,
    slow: 'Au ralenti', get: 'Télécharger Visualia, gratuit', have: 'Je l’ai déjà : ouvrir dans Visualia', after: 'Apprends d’autres signes et réponds avec un autre.', signs: 'Quelqu’un signe',
    dares: n => `${n} te lance un défi`, dared: 'On te lance un défi', five: n => `Cinq signes, et un score de ${n}. On peut les trouver en regardant bien.`, ok: 'J’accepte', step: (a, b) => `Signe ${a} sur ${b}`, next: 'Continuer',
    you: 'Toi', rival: 'Ton rival', won: 'Gagné !', tie: 'Égalité', lost: 'De peu', back: 'Avec Visualia, tu donnes ton score et tu demandes la revanche.', reply: n => `${n} t’a répondu`, replied: 'Tu as une réponse', open: 'Ouvre-la dans Visualia pour la revanche.', again: 'Si tu la télécharges maintenant, touche à nouveau le lien du message.' },
  de: { from: n => `${n} schickt dir eine Gebärde`, sent: 'Du hast eine Gebärde bekommen', what: 'Schau hin. Was bedeutet sie?', yes: 'Genau!', no: 'Fast', so: w => `So sagt man „${w}“.`, is: w => `Es ist „${w}“.`,
    slow: 'Langsam', get: 'Visualia laden, kostenlos', have: 'Hab ich schon: in Visualia öffnen', after: 'Lerne mehr Gebärden und schick eine zurück.', signs: 'Jemand gebärdet',
    dares: n => `${n} fordert dich heraus`, dared: 'Du wirst herausgefordert', five: n => `Fünf Gebärden, ${n} waren richtig. Wer genau hinschaut, kommt drauf.`, ok: 'Ich bin dabei', step: (a, b) => `Gebärde ${a} von ${b}`, next: 'Weiter',
    you: 'Du', rival: 'Gegenüber', won: 'Gewonnen!', tie: 'Unentschieden', lost: 'Ganz knapp', back: 'Mit Visualia schickst du dein Ergebnis und forderst Revanche.', reply: n => `${n} hat geantwortet`, replied: 'Du hast eine Antwort', open: 'Öffne sie in Visualia für die Revanche.', again: 'Wenn du sie jetzt lädst, tippe danach noch einmal auf den Link.' },
  it: { from: n => `${n} ti manda un segno`, sent: 'Ti mandano un segno', what: 'Guardalo. Cosa dice?', yes: 'Proprio così!', no: 'Quasi', so: w => `Si dice così «${w}».`, is: w => `È «${w}».`,
    slow: 'Piano', get: 'Scarica Visualia, gratis', have: 'Ce l’ho già: apri in Visualia', after: 'Impara altri segni e rispondi con un altro.', signs: 'Qualcuno segna',
    dares: n => `${n} ti sfida`, dared: 'Ti sfidano', five: n => `Sono cinque segni e ne ha indovinati ${n}. Guardando bene si capiscono.`, ok: 'Accetto', step: (a, b) => `Segno ${a} di ${b}`, next: 'Avanti',
    you: 'Tu', rival: 'Chi ti sfida', won: 'Hai vinto!', tie: 'Pareggio', lost: 'Per poco', back: 'Con Visualia glielo dici e chiedi la rivincita.', reply: n => `${n} ti ha risposto`, replied: 'Ti hanno risposto', open: 'Aprila in Visualia per la rivincita.', again: 'Se la scarichi adesso, tocca di nuovo il link del messaggio.' },
};
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const clean = n => { try { n = decodeURIComponent(n || ''); } catch { return ''; } return n.replace(/[^\p{L}\p{M} '’-]/gu, '').trim().slice(0, 16).trim(); };
/** Lo que trae el enlace, o nada si no es de los nuestros. */
const read = () => {
  const p = location.hash.slice(1).split('.');
  if (location.hash.length > 400 || p.length < 5 || p[0] !== '1' || !/^[a-z0-9]{14}$/.test(p[2])) return null;
  return { name: clean(p[1]), kind: p[3], course: p[4], signs: (p[5] || '').split('_'), against: /^[0-5]$/.test(p[6] || '') ? +p[6] : null };
};
const [, kind, open] = location.pathname.match(/(signo|reto)\/([\w-]+?)(?:\.html)?\/?$/) || [];
const letter = read(), wall = document.querySelector('.wall'), main = document.querySelector('main');
const app = `visualia://${kind}/${open}${location.hash}`;
let t, video;

function stage(id, color, label) {
  wall.style.setProperty('--wall', color);
  wall.querySelectorAll('video,.who,.slow').forEach(e => e.remove());
  video = el('video');
  Object.assign(video, { src: `../cartas/v/${id}.mp4`, poster: `../cartas/v/${id}.jpg`, muted: true, loop: true, playsInline: true, autoplay: true });
  video.setAttribute('playsinline', ''); video.setAttribute('muted', ''); video.setAttribute('aria-label', label);
  // Quien ha pedido menos movimiento, lo pone en marcha cuando quiera.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { video.autoplay = false; video.controls = true; }
  // El vídeo cambia un pelo los colores: el fondo coge el suyo, para que no se note dónde acaba.
  const mine = video;
  mine.addEventListener('loadeddata', () => { try { const c = document.createElement('canvas').getContext('2d'); c.drawImage(mine, 4, 4, 2, 2, 0, 0, 1, 1);
    const [r, g, b, a] = c.getImageData(0, 0, 1, 1).data; if (a && mine === video) wall.style.setProperty('--wall', `rgb(${r} ${g} ${b})`); } catch {} });
  const slow = el('button', 'slow', t.slow);
  slow.type = 'button'; slow.setAttribute('aria-pressed', 'false');
  slow.onclick = () => { const on = slow.getAttribute('aria-pressed') !== 'true'; slow.setAttribute('aria-pressed', on); video.playbackRate = on ? .45 : 1; video.play(); };
  wall.append(video, slow);
  video.play?.().catch(() => { video.controls = true; });
}
function person(who, color) {
  wall.style.setProperty('--wall', color);
  wall.querySelectorAll('video,.who,.slow').forEach(e => e.remove());
  const img = el('img', 'who'); img.src = `../cartas/${who}.png`; img.alt = ''; wall.append(img);
}
/** Los cuatro botones; al tocar uno se ve cuál era. */
function ask(q, done) {
  const box = el('div', 'ask');
  for (const id of q.order) {
    const b = el('button', '', q.words[id]); b.type = 'button';
    b.onclick = () => { if (box.dataset.done) return; box.dataset.done = 1;
      [...box.children].forEach((o, i) => { const one = q.order[i]; o.classList.add(one === q.id ? 'right' : one === id ? 'wrong' : 'out'); o.disabled = true; });
      done(id === q.id); };
    box.append(b);
  }
  return box;
}
const ends = note => {
  const get = el('a', 'go', t.get); get.href = STORE;
  const have = el('a', 'have', t.have); have.href = app;
  return [get, have, el('p', 'note', note), el('p', 'note', t.again)];
};
const heading = text => { const h = el('h1', '', text); h.tabIndex = -1; return h; };
const say = text => { const p = el('p', 'say', text); p.setAttribute('role', 'status'); return p; };

function sign(q) {
  stage(q.id, q.wall, t.signs);
  const name = letter?.kind === 's' ? letter.name : '', h = heading(name ? t.from(name) : t.sent), p = say(t.what);
  main.replaceChildren(h, p, ask(q, right => {
    const w = q.words[q.id].toLocaleLowerCase(document.documentElement.lang);
    h.textContent = right ? t.yes : t.no; p.textContent = right ? t.so(w) : t.is(w);
    main.append(...ends(t.after));
  }));
}

function duel(all) {
  const mark = /^[0-5]$/.test(open) ? +open : 4, course = all[letter?.course] ? letter.course : { es: 'lse', en: 'asl', pt: 'libras', fr: 'lsf', de: 'dgs', it: 'lis' }[document.documentElement.lang];
  const pool = all[course].duel, name = letter?.name || '';
  const asked = (letter?.signs || []).map(s => pool.find(q => q.id === s || q.id === `${course}-${s}`)).filter((q, i, a) => q && a.indexOf(q) === i);
  const five = asked.length === 5 ? asked : pool.slice(0, 5);
  if (letter?.kind === 'a' && letter.against !== null) return scores(letter.against, mark, name, name ? t.reply(name) : t.replied, t.open);
  person('reta', '#c2410c');
  const go = el('button', 'go', t.ok); go.type = 'button'; go.onclick = () => round(0, []);
  main.replaceChildren(heading(name ? t.dares(name) : t.dared), say(t.five(mark)), go);
  function round(i, got) {
    const q = five[i]; stage(q.id, q.wall, t.signs);
    const steps = el('div', 'steps'); five.forEach((_, k) => steps.append(el('i', got[k] === undefined ? '' : got[k] ? 'yes' : 'no')));
    const h = heading(t.step(i + 1, 5)), p = say(t.what);
    main.replaceChildren(steps, h, p, ask(q, right => {
      got = [...got, right]; steps.children[i].className = right ? 'yes' : 'no';
      const w = q.words[q.id].toLocaleLowerCase(document.documentElement.lang);
      h.textContent = right ? t.yes : t.no; p.textContent = right ? t.so(w) : t.is(w);
      const next = el('button', 'go', t.next); next.type = 'button';
      next.onclick = () => i < 4 ? round(i + 1, got) : scores(got.filter(Boolean).length, mark, name);
      main.append(next); next.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }));
    scrollTo(0, 0); h.focus({ preventScroll: true });
  }
}
function scores(mine, theirs, name, title, note) {
  person(mine > theirs ? 'gana' : mine < theirs ? 'pierde' : 'empata', mine >= theirs ? '#2563d9' : '#3a4d6b');
  const box = el('div', 'score');
  for (const [n, who, less] of [[theirs, name || t.rival, theirs < mine], [mine, t.you, mine < theirs]]) { const d = el('div', less ? 'less' : ''); d.append(el('b', '', n), el('span', '', who)); box.append(d); }
  const h = heading(title || (mine > theirs ? t.won : mine < theirs ? t.lost : t.tie)); h.style.textAlign = 'center';
  main.replaceChildren(h, box, ...ends(note || t.back)); scrollTo(0, 0); h.focus({ preventScroll: true });
}

// El idioma: el de la lengua que se manda y, si el enlace no la dice, el del navegador.
const LANG = { lse: 'es', lsm: 'es', asl: 'en', bsl: 'en', libras: 'pt', lsf: 'fr', dgs: 'de', lis: 'it' };
const lang = window.CARTA?.language || LANG[letter?.course] || (navigator.languages || []).map(l => l.slice(0, 2)).find(l => T[l]) || 'en';
document.documentElement.lang = lang; t = T[lang];
window.CARTA ? sign(CARTA) : duel(RETOS);

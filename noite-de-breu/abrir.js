// Abre o jogo com o código que vem no link. Sem o código não há nada para ver aqui.
(async () => {
  const G = 'noite-de-breu-codigo', av = document.getElementById('av'), fim = t => { av.textContent = t; };
  let k = location.hash.slice(1), novo = !!k; if (!k) try { k = localStorage.getItem(G) || ''; } catch (e) {}
  if (!/^[\w-]{22}$/.test(k)) return fim('Este jogo só abre com o link completo. Peça-o a quem o convidou.');
  let d; try { const r = await fetch('jogo.bin', { cache: 'no-cache' }); if (!r.ok) throw 0; d = new Uint8Array(await r.arrayBuffer()); } catch (e) { return fim('Sem ligação. Tente outra vez daqui a pouco.'); }
  try {
    const key = await crypto.subtle.importKey('raw', Uint8Array.from(atob(k.replace(/-/g, '+').replace(/_/g, '/') + '=='), c => c.charCodeAt(0)), 'AES-GCM', false, ['decrypt']);
    const z = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(0, 12) }, key, d.slice(12));
    d = JSON.parse(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
  } catch (e) { if (!novo) try { localStorage.removeItem(G); } catch (x) {} return fim('Este link não está certo ou já não é válido. Peça um novo.'); }
  try { localStorage.setItem(G, k); } catch (e) {}
  const s = document.createElement('style'); s.textContent = d.css; document.head.append(s); document.body.innerHTML = d.html;
  for (const j of d.js) await new Promise((ok, mal) => { const e = document.createElement('script'), u = URL.createObjectURL(new Blob([j], { type: 'text/javascript' })); e.onload = () => { URL.revokeObjectURL(u); ok(); }; e.onerror = mal; e.src = u; document.body.append(e); });
})();

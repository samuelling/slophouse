// Monte Carlo of each build's rules: how much does the player's choice of swap matter?
// Policies: "random" = any legal swap, uniformly; "greedy" = the swap whose immediate match scores most.
const N = 8;
function sim(cfg, policy) {
  const K = cfg.kinds; const rnd = () => Math.floor(Math.random() * K);
  let g = [];
  const matches = () => { // returns {cells:Set, lines:int}
    const m = new Set(); let lines = 0;
    for (let r = 0; r < N; r++) { let run = 1; for (let c = 1; c <= N; c++) { if (c < N && g[r][c] === g[r][c-1]) run++; else { if (run >= 3) { lines++; for (let k = c-run; k < c; k++) m.add(r*N+k); } run = 1; } } }
    for (let c = 0; c < N; c++) { let run = 1; for (let r = 1; r <= N; r++) { if (r < N && g[r][c] === g[r-1][c]) run++; else { if (run >= 3) { lines++; for (let k = r-run; k < r; k++) m.add(k*N+c); } run = 1; } } }
    return {cells: m, lines};
  };
  const legal = () => { const out = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) for (const [dr, dc] of [[0,1],[1,0]]) {
      const r2 = r+dr, c2 = c+dc; if (r2 >= N || c2 >= N) continue;
      let t = g[r][c]; g[r][c] = g[r2][c2]; g[r2][c2] = t;
      const m = matches(); if (m.cells.size) out.push({r, c, r2, c2, v: cfg.perGem ? m.cells.size : m.lines});
      t = g[r][c]; g[r][c] = g[r2][c2]; g[r2][c2] = t;
    } return out; };
  const fresh = () => { do { g = []; for (let r = 0; r < N; r++) { g.push([]); for (let c = 0; c < N; c++) { let k; do { k = rnd(); } while ((c >= 2 && g[r][c-1] === k && g[r][c-2] === k) || (r >= 2 && g[r-1][c] === k && g[r-2][c] === k)); g[r].push(k); } } } while (!legal().length); };
  fresh();
  let score = 0, moves = cfg.moves;
  while (moves > 0) {
    let L = legal(); if (!L.length) { fresh(); continue; }
    let pick;
    if (policy === 'greedy') { const best = Math.max(...L.map(x => x.v)); L = L.filter(x => x.v === best); }
    pick = L[Math.floor(Math.random() * L.length)];
    let t = g[pick.r][pick.c]; g[pick.r][pick.c] = g[pick.r2][pick.c2]; g[pick.r2][pick.c2] = t;
    moves--;
    let m;
    while ((m = matches()).cells.size) {
      score += cfg.perGem ? 10 * m.cells.size : 20 * m.lines;
      m.cells.forEach(i => g[(i/N)|0][i%N] = -1);
      for (let c = 0; c < N; c++) { let w = N-1; for (let r = N-1; r >= 0; r--) if (g[r][c] !== -1) { g[w][c] = g[r][c]; w--; } for (; w >= 0; w--) g[w][c] = rnd(); }
    }
    if (cfg.stopAt && score >= cfg.stopAt) break;
  }
  return score;
}
const runs = 4000;
const stats = (cfg, policy) => { const xs = []; for (let i = 0; i < runs; i++) xs.push(sim(cfg, policy)); xs.sort((a,b) => a-b);
  const mean = xs.reduce((a,b) => a+b, 0) / runs; const sd = Math.sqrt(xs.reduce((a,b) => a+(b-mean)**2, 0) / runs);
  return {mean, sd, p: t => xs.filter(x => x >= t).length / runs, q: f => xs[Math.floor(f*(runs-1))]}; };
const out = {};
// Build 0: 6 kinds, 20 moves, 10 per gem (no early stop here so the score distribution is the full 20 moves)
for (const [name, cfg] of [['b0', {kinds: 6, moves: 20, perGem: true}], ['b1to4', {kinds: 5, moves: 30, perGem: false}]]) {
  const R = stats(cfg, 'random'), G = stats(cfg, 'greedy');
  out[name] = {random: {mean: Math.round(R.mean), sd: Math.round(R.sd), p5: R.q(.05), p95: R.q(.95)}, greedy: {mean: Math.round(G.mean), sd: Math.round(G.sd), p5: G.q(.05), p95: G.q(.95)}, clear: {}};
  const targets = name === 'b0' ? [1000, 1500, 2000] : [500, 750, 1000, 1250, 1500, 1750, 2000, 2500];
  for (const t of targets) out[name].clear[t] = {random: +R.p(t).toFixed(3), greedy: +G.p(t).toFixed(3)};
}
console.log(JSON.stringify(out, null, 1));

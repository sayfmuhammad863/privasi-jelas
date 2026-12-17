// PrivasiJelas — educational simulator of transparent vs shielded payments.
// SIMULATION ONLY: no wallet, no chain, no real AnomaPay integration.
// Model follows AnomaPay docs (docs.anoma.net/anoma-pay-introduction):
// a shielded pool's total is public, but ownership inside the pool is private.

export function createWorld() {
  return {
    // Transparent ledger: every balance and transfer is world-readable.
    transparent: { balances: { Ani: 100, Budi: 50, Citra: 0 }, history: [] },
    // Shielded pool: only the pool total is public; notes are private.
    pool: { total: 0, notes: [] }, // note = { owner, amount } (private)
    shieldedHistory: [], // public view: amounts hidden, only "a transfer happened"
  };
}

export function transparentSend(world, from, to, amount) {
  const t = world.transparent;
  if (!(amount > 0)) throw new Error("amount must be positive");
  if ((t.balances[from] ?? 0) < amount) throw new Error("insufficient transparent balance");
  t.balances[from] -= amount;
  t.balances[to] = (t.balances[to] ?? 0) + amount;
  t.history.push({ from, to, amount }); // fully public
  return world;
}

export function shield(world, owner, amount) {
  const t = world.transparent;
  if (!(amount > 0)) throw new Error("amount must be positive");
  if ((t.balances[owner] ?? 0) < amount) throw new Error("insufficient transparent balance");
  t.balances[owner] -= amount;
  world.pool.total += amount;
  world.pool.notes.push({ owner, amount });
  world.shieldedHistory.push({ type: "shield", amount: null, party: null });
  return world;
}

export function shieldedSend(world, from, to, amount) {
  if (!(amount > 0)) throw new Error("amount must be positive");
  const prev = shieldedBalance(world, from);
  if (prev < amount) throw new Error("insufficient shielded balance");
  // Consume sender notes (simplified: merge into one change note).
  world.pool.notes = world.pool.notes.filter((n) => n.owner !== from);
  const change = prev - amount;
  if (change > 0) world.pool.notes.push({ owner: from, amount: change });
  world.pool.notes.push({ owner: to, amount });
  // Public record reveals neither parties nor amount; pool total unchanged.
  world.shieldedHistory.push({ type: "shielded-transfer", amount: null, party: null });
  return world;
}

export function shieldedBalance(world, owner) {
  return world.pool.notes.filter((n) => n.owner === owner).reduce((s, n) => s + n.amount, 0);
}

// What an OUTSIDER can see — the core teaching contrast.
export function outsiderView(world) {
  return {
    transparentBalances: { ...world.transparent.balances },
    transparentHistory: world.transparent.history.map((h) => ({ ...h })),
    poolTotal: world.pool.total, // public
    shieldedOwnership: null, // private: who owns what inside the pool is hidden
    shieldedHistory: world.shieldedHistory.map((h) => ({ ...h })),
  };
}

// What a participant can see about THEMSELVES inside the pool.
export function selfView(world, owner) {
  return { shieldedBalance: shieldedBalance(world, owner) };
}

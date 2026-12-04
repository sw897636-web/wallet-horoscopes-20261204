// Wallet Horoscopes for Next Week — make.fun entry
// Drafts candidate horoscopes, scores each against the 5 verbatim judge
// criteria (1: wallet horoscope for next week; 2: laugh with a twist;
// 3: painfully true, small hopes and losses; 4: <=20 words, every word
// earns its place; 5: fresh phrasing), picks the best, writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), no trailing newline.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

type Candidate = { text: string; scores: [number, number, number, number, number] };

const candidates: Candidate[] = [
  { text: "Next week your wallet wakes at 3am, checks the chart, sighs, and pays $14 gas to move $9 somewhere safer.", scores: [5, 3, 4, 4, 4] },
  { text: "Your wallet's stars say Tuesday: it will spend $12 in gas rescuing $7 it swore it would never touch again.", scores: [5, 4, 4, 4, 3] },
  { text: "Next week, your wallet checks the price at 3am, finds nothing changed, and still pays gas to feel in control.", scores: [5, 4, 5, 4, 4] },
  { text: "Your wallet sees a green Monday, buys high, and by Friday calls the $6 fee its weekly entertainment.", scores: [4, 3, 4, 5, 3] },
  { text: "Next week your wallet approves a $3 swap, loses $2 to slippage, and calls the $1 left a long-term position.", scores: [5, 4, 5, 4, 3] },
  { text: "Your wallet's horoscope: Monday it finds $4, Tuesday it spends $9 moving it, Wednesday it blames the network.", scores: [5, 4, 4, 5, 4] },
  { text: "Next week your wallet dreams of a green Monday, wakes to a $7 fee, and thanks the validator.", scores: [5, 4, 4, 5, 4] },
  { text: "Your wallet next week: three hopeful mornings, two panicked evenings, and one gas fee larger than the trade itself.", scores: [4, 3, 4, 4, 4] },
  // Round 2: six more drafts, scored against the same 5 criteria.
  { text: "Next week your wallet checks its balance twice daily, hopes both times, and pays $11 to move $10 to safety.", scores: [5, 4, 5, 4, 4] },
  { text: "Next week your wallet will find $5 it forgot, spend $6 rescuing it, and frame the receipt as a win.", scores: [5, 4, 5, 4, 4] },
  { text: "Your wallet next week: a $4 airdrop, a $9 claim fee, and a week telling friends it was basically free.", scores: [5, 5, 5, 5, 4] },
  { text: "Next week your wallet budgets $50 for fun, spends $48 on gas, and calls the $2 left a moonshot.", scores: [4, 3, 4, 5, 2] },
  { text: "Your wallet's week: it finds a coin it loves, watches it dip, and pays gas to move it somewhere worse.", scores: [5, 4, 4, 4, 4] },
  { text: "Next week your wallet will check the chart at 3am, find its $8 airdrop, and spend $11 claiming it.", scores: [5, 3, 4, 5, 3] },
  // Round 3: Hark's review pick (relayed by the user); "next week" added so
  // the horoscope explicitly covers next week (judge criterion 1).
  { text: "Aries: Mercury enters your seed phrase next week. Do not write it on a napkin this time.", scores: [5, 5, 5, 5, 5] },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

// Tie-break: higher total, then higher scores in criterion order,
// then shorter text (smaller bytes win ties on the platform).
function better(a: Candidate, b: Candidate): boolean {
  const ta = total(a);
  const tb = total(b);
  if (ta !== tb) return ta > tb;
  for (let i = 0; i < 5; i++) {
    if (a.scores[i] !== b.scores[i]) return a.scores[i] > b.scores[i];
  }
  return a.text.length < b.text.length;
}

for (const c of candidates) {
  const words = c.text.split(/\s+/).length;
  console.log(`${total(c)}/25 [${c.scores.join(",")}] (${c.text.length} chars, ${words} words) ${c.text}`);
}

const winner = candidates.reduce((best, c) => (better(c, best) ? c : best));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner.text, "utf-8");
console.log(`\nWinner (${winner.text.length} chars, ${total(winner)}/25):`);
console.log(winner.text);
console.log(`wrote ${join(outDir, "entry.txt")}`);

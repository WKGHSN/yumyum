// scripts/generateEmbeddings.ts
import fs from 'fs';
import path from 'path';

const OPENAI_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_KEY) throw new Error('OPENAI_API_KEY required');

async function fetchEmbedding(text: string) {
  const res = await fetch('https://api.openai.com/v1/embeddings', {
    method: 'POST',
    headers: { Authorization: `Bearer ${OPENAI_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: 'text-embedding-3-small', input: text }),
  });
  const j = await res.json();
  return j?.data?.[0]?.embedding;
}

async function main() {
  const dishesPath = path.join(process.cwd(), 'lib', 'data', 'dishes.json');
  const outPath = path.join(process.cwd(), 'lib', 'data', 'embeddings.json');
  const dishes = JSON.parse(fs.readFileSync(dishesPath, 'utf-8'));
  const out: { id: string | number; embedding: number[] }[] = [];

  for (const d of dishes) {
    const text = `${d.name}. ${d.desc || ''} ${(d.ingredients || []).join(', ')}`;
    const emb = await fetchEmbedding(text);
    out.push({ id: d.id, embedding: emb });
    console.log('processed', d.name);
  }
  fs.writeFileSync(outPath, JSON.stringify(out, null, 2), 'utf-8');
  console.log('Saved embeddings to', outPath);
}

main().catch(e => { console.error(e); process.exit(1); });

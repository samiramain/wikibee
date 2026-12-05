// Seal or open the private page's script (content/magic.js). AES-GCM 256 with a key derived from the PIN
// through PBKDF2-SHA-256. Keep the plaintext outside this repository and never commit the PIN.
//
//   SEAL_PIN=<pin> node tools/seal.mjs close <plain.js>   encrypt <plain.js> into content/magic.js
//   SEAL_PIN=<pin> node tools/seal.mjs open  <out.js>     decrypt content/magic.js into <out.js>
//
// Without SEAL_PIN the PIN is asked for on the terminal.
import { readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SEALED = path.join(ROOT, 'content', 'magic.js');
const ITERATIONS = 600000;
const { subtle } = globalThis.crypto;

async function pinKey(pin, salt, iterations) {
  const base = await subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey']);
  return subtle.deriveKey({ name: 'PBKDF2', salt, iterations, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function askPin() {
  if (process.env.SEAL_PIN) return process.env.SEAL_PIN;
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const pin = await rl.question('PIN: ');
  rl.close();
  return pin.trim();
}
const b64 = (u) => Buffer.from(u).toString('base64');
const u8 = (s) => new Uint8Array(Buffer.from(s, 'base64'));

const [mode, file] = process.argv.slice(2);
if (!['open', 'close'].includes(mode) || !file) {
  console.error('usage: node tools/seal.mjs close <plain.js> | open <out.js>');
  process.exit(2);
}
const pin = await askPin();
if (!pin) { console.error('No PIN given.'); process.exit(2); }

if (mode === 'close') {
  const plain = readFileSync(file);
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const key = await pinKey(pin, salt, ITERATIONS);
  const cipher = new Uint8Array(await subtle.encrypt({ name: 'AES-GCM', iv }, key, plain));
  const sealed = { v: 1, n: ITERATIONS, s: b64(salt), i: b64(iv), c: b64(cipher) };
  writeFileSync(SEALED, '/* Private page script, sealed. See tools/seal.mjs. */\nHB.sealed = ' + JSON.stringify(sealed) + ';\n');
  console.log('sealed', file, '->', path.relative(ROOT, SEALED), `(${cipher.length} bytes)`);
} else {
  const src = readFileSync(SEALED, 'utf8');
  const sealed = JSON.parse(src.slice(src.indexOf('{'), src.lastIndexOf('}') + 1));
  const key = await pinKey(pin, u8(sealed.s), sealed.n);
  try {
    const plain = await subtle.decrypt({ name: 'AES-GCM', iv: u8(sealed.i) }, key, u8(sealed.c));
    writeFileSync(file, Buffer.from(plain));
    console.log('opened', path.relative(ROOT, SEALED), '->', file);
  } catch {
    console.error('Wrong PIN, or the sealed file is damaged.');
    process.exit(1);
  }
}

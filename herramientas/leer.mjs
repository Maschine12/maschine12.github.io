import { readFileSync } from 'node:fs';
const raiz = new URL('../', import.meta.url);
export const leerTexto = ruta => readFileSync(new URL(ruta, raiz), 'utf8').replace(/\r\n/g, '\n').trim();
export const leer = ruta => JSON.parse(leerTexto(ruta));
export { raiz };

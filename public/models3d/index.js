/* Nạp bộ dựng và các mô hình theo chương; một tệp lỗi không làm hỏng các tệp khác */
import { mount } from './engine.js';
const files = ["c1","c2a","c2b","c3","c4","c5","c6"];
const v = new URL(import.meta.url).search;
await Promise.allSettled(files.map((f) => import(`./${f}.js${v}`).catch((e) => console.error('Mô hình', f, e))));
window.MODELS3D.ready({ mount });

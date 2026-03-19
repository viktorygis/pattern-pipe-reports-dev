
// pdfmakeClient.js — инициализация pdfMake для клиента
import pdfMake from "pdfmake/build/pdfmake";
import * as vfsModule from "pdfmake/build/vfs_fonts";

// pdfmake@0.3.5 + Vite/ESM: vfs лежит на верхнем уровне модуля
const vfs = vfsModule?.default?.pdfMake?.vfs || vfsModule?.default || vfsModule;

pdfMake.vfs = vfs;

export default pdfMake;

import pdfMake from "pdfmake/build/pdfmake";
import * as vfsModule from "pdfmake/build/vfs_fonts";

// В pdfmake@0.3.x (в Vite/ESM) vfs_fonts экспортирует сам VFS-объект (Roboto-*.ttf на верхнем уровне)
const vfs = vfsModule?.default?.pdfMake?.vfs || vfsModule?.default || vfsModule;

pdfMake.vfs = vfs;

export default pdfMake;
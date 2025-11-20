import fs from 'fs';
import { yarg } from './config/plugins/args.plugin.js';

// Desestructuramos los argumentos obtenidos por yargs
const { b:base, l:limit, s:show } = yarg;

// Variable para acumular todo el texto que se imprimirá
let bufferSalida: string = '';

//Variable para la base de la tabla de multiplicar
const baseNumber: number = base ?? 1;

//Variable to limit of the multiplication table
const limitNumber: number = limit ?? 10;

/**
 * Función auxiliar que imprime en consola y guarda en el buffer simultáneamente.
 * Esto asegura que el archivo .txt sea idéntico a lo que vio el usuario.
 */
const print = (texto: string = ''): void => {
    console.log(texto);
    bufferSalida += texto + '\n'; // Agregamos un salto de línea para el archivo
};

const generarTabla = (): void => {
    // 1. Título Agradable (Arte ASCII simple sin paquetes externos)
    const headerMessage = `
    ╔════════════════════════════════════╗
    ║                                    ║
    ║      ✖️  LA TABLA DEL ${baseNumber} ✖️         ║
    ║                                    ║
    ╚════════════════════════════════════╝\n
    `;
    print(headerMessage);

    if (show) {
        print("📢 Has solicitado ver la tabla en consola.\n");
        // 2. Generación de la tabla del 5 (del 1 al 10)      
        for (let i = 1; i <= limitNumber; i++) {
            const resultado = baseNumber * i;
            // Usamos padStart para alinear los números visualmente
            const multiplicador = i.toString().padStart(2, ' '); 
            const resultadoStr = resultado.toString().padStart(2, ' ');
            
            print(`   🔹  ${baseNumber}  x  ${multiplicador}  =  ${resultadoStr}\n`);
        }
    }
    print("--------------------------------------");
    print("Fin del proceso.");
};

// Ejecutar la lógica principal
generarTabla();

// 3. Exportar contenido a un archivo .txt
try {
    const nameFile = `tabla_del_${baseNumber}.txt`;
    const outputPath = 'outputs';
    fs.mkdirSync(outputPath, { recursive: true }); // Asegura que la carpeta exista
    const fullPath = `${outputPath}/${nameFile}`;
    fs.writeFileSync(fullPath, bufferSalida, 'utf-8');
    console.log(`\n✅ Archivo guardado exitosamente como: ${nameFile}`);
} catch (error) {
    console.error('\n❌ Hubo un error al guardar el archivo:', error);
}
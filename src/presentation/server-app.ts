import { CreateTable } from "../domain/use-cases/create-table.use-case.js";
import { SaveFile } from '../domain/use-cases/save-file.use-case.js';

interface RunOptions {
    base: number;
    limit: number;
    showTable: boolean;
    fileName: string;
    directory: string;
}

export class ServerApp {
    static run( { base, limit, showTable, fileName, directory }: RunOptions): void {
        console.log("Server is running...\n\n");
        const table: string = new CreateTable().execute( { base, limit } );
        const wasCreated = new SaveFile().execute( { fileContent: table, fileName: fileName, filePath: directory } );
        if (showTable) console.log(table);
        (wasCreated) 
        ? console.log(`✅ Archivo guardado exitosamente como: ${fileName}.txt`)
        : console.error('\n❌ Hubo un error al guardar el archivo');
    }
}
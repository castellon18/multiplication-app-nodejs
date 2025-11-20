import fs from 'fs';

export interface SaveFileUseCase {
  execute: ( options: SaveFileOptions ) => boolean;
}

export interface SaveFileOptions {
    fileContent: string;
    filePath?: string;
    fileName?: string;
}

export class SaveFile implements SaveFileUseCase {
    
    constructor( /**repository: StorageRepository */ ) {}

    execute( { fileContent, filePath = 'outputs', fileName = 'table' } : SaveFileOptions ): boolean {
        
        //Exportar contenido a un archivo .txt
        try {
            const nameFile = `${fileName}.txt`;
            fs.mkdirSync(filePath, { recursive: true }); // Asegura que la carpeta exista
            const fullPath = `${filePath}/${nameFile}`;
            fs.writeFileSync(fullPath, fileContent, 'utf-8');
            return true;
        } catch (error) {
            console.error( error);
            return false;
        }
    }

}
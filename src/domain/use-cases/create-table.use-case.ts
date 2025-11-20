export interface CreateTableUseCase {
    execute: ( options: CreateTableOptions ) => string;
}

export interface CreateTableOptions {
    base: number;
    limit?: number;
}

export class CreateTable implements CreateTableUseCase {
    //DI => Dependency Injection, in constructor
    constructor() {
    }

    execute( { base, limit = 10 } : CreateTableOptions ): string {
        let outputMessage : string = '';
        const title = `📊 Tabla de multiplicar del ${base} hasta el ${limit}\n\n`;
        outputMessage += title;
        //Generación de la tabla de la base (del 1 al limit)
        for (let i = 1; i <= limit; i++) {
            const resultado = base * i;
            // Usamos padStart para alinear los números visualmente
            const multiplicador = i.toString().padStart(2, ' ');
            const resultadoStr = resultado.toString().padStart(2, ' ');
            
            outputMessage += `    🔹  ${base}  x  ${multiplicador}  =  ${resultadoStr}\n`;
        }
        outputMessage += "\n---------------------------------------------------\n";
        return outputMessage;
    }
}
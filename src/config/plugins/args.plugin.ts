import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

export const yarg = yargs(hideBin(process.argv))
.option('b', {
    alias: 'base',
    type: 'number',
    description: 'Multiplication table base number',
    demandOption: true,
})
.option('l',{
    alias: 'limit',
    type: 'number',
    description: 'Limit number for the multiplication table',
    default: 10,
})
.option('s', {
    alias: 'showTable',
    type: 'boolean',
    description: 'Show the multiplication table in console',
    default: false,
})
.option('n', {
    alias: 'name',
    type: 'string',
    description: 'Name of the multiplication table file',
    default: 'multiplication-table',
})
.option('d', {
    alias: 'directory',
    type: 'string',
    description: 'Directory to save the multiplication table file',
    default: './outputs',
})
.check((argv, options) => {
    if (argv.b < 1 || isNaN(argv.b)) {
        throw new Error('The base must be a number greater than 0 and must be a number');
    }
    return true;
})
.parseSync();
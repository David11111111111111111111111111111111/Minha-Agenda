// Define um tipo enumerado para os tipos de contato (Item 21)
export enum TipoContato {
    AMIGO = 'Amigo(a)',
    FAMILIA = 'Família',
    TRABALHO = 'Trabalho',
    OUTRO = 'Outro'
}

// Cria a classe Contato (Item 14)
export class Contato {
    // Propriedades privadas (Item 15)
    private _nome: string;      // string
    private _telefone: string;  // string (ADICIONADO)
    private _email: string;     // string
    private _aniversario: Date | string; // Date ou string (ADICIONADO)
    private _tipo: TipoContato | string; // Tipo enumerado ou string

    constructor(
        nome: string,
        telefone: string,
        email: string,
        aniversario: Date | string,
        tipo: TipoContato | string
    ) {
        this._nome = nome;
        this._telefone = telefone;
        this._email = email;
        this._aniversario = aniversario;
        this._tipo = tipo;
    }

    // Métodos de acesso (getters) - (Item 15)
    get nome(): string {
        return this._nome;
    }
    get telefone(): string {
        return this._telefone;
    }
    get email(): string {
        return this._email;
    }
    get aniversario(): Date | string {
        return this._aniversario;
    }
    get tipo(): TipoContato | string {
        return this._tipo;
    }

    // Métodos de modificação (setters) - (Item 15)
    set nome(value: string) {
        this._nome = value;
    }
    set telefone(value: string) {
        this._telefone = value;
    }
    set email(value: string) {
        this._email = value;
    }
    set aniversario(value: Date | string) {
        this._aniversario = value;
    }
    set tipo(value: TipoContato | string) {
        this._tipo = value;
    }
}
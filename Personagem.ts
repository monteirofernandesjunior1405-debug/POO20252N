export class Personagem{
    nome: string ;
    classe: string ;
    raca: string ;
    nivel: number ;
    arma: string ;
    manaAtual: number ;
    manaMaxima: number ;
    vidaAtual: number ;
    vidaMaxima: number ;
    poderAtaque: number ;

    constructor(nome: string){
        this.nome = nome;
        this.arma= "";
        this.classe = "";
        this.manaAtual = 0;
        this.manaMaxima = 0;
        this.nivel = 0;
        this.poderAtaque = 0;
        this.raca = ""
        this.vidaAtual = 0;
        this.vidaMaxima = 0;
    

    }

    treinarPoderAtaque(): void {
        this.poderAtaque += 3 + this.poderAtaque*1.1;
    
    }
}
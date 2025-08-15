import { Personagem } from "./Personagem";

const p: Personagem = new Personagem();
p.nome = "Edécio";
p.classe = "Monge";
p.raca = "Morto-vivo";
p.nivel = Math.floor(Math.random() * 99);
p.arma = "Cajado";
p.manaMaxima = 100;
p.manaAtual = p.manaMaxima;
p.vidaMaxima = 100;
p.vidaAtual = p.manaMaxima;
p.poderAtaque = 1;

console.table(p);
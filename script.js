// Classe genérica que representa um herói
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque;

        // Estrutura de decisão usando switch
        switch (this.tipo) {
            case "mago":
                ataque = "magia";
                break;
            case "guerreiro":
                ataque = "espada";
                break;
            case "monge":
                ataque = "artes marciais";
                break;
            case "ninja":
                ataque = "shuriken";
                break;
            default:
                ataque = "ataque desconhecido";
        }

        console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}

// Lista de heróis (uso de laço de repetição)
let herois = [
    new Heroi("Arthas", 30, "guerreiro"),
    new Heroi("Merlin", 150, "mago"),
    new Heroi("Lee", 40, "monge"),
    new Heroi("Hanzo", 25, "ninja")
];

// Laço para executar o ataque de todos os heróis
for (let i = 0; i < herois.length; i++) {
    herois[i].atacar();
}

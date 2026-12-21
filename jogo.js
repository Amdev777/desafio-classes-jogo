// Desafio DIO - Escrevendo as classes de um Jogo

class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    let ataque;

    if (this.tipo === "mago") {
      ataque = "magia";
    } else if (this.tipo === "guerreiro") {
      ataque = "espada";
    } else if (this.tipo === "monge") {
      ataque = "artes marciais";
    } else if (this.tipo === "ninja") {
      ataque = "shuriken";
    }

    console.log("o " + this.tipo + " atacou usando " + ataque);
  }
}

const herois = [
  new Heroi("Merlin", 300, "mago"),
  new Heroi("Aragorn", 87, "guerreiro"),
  new Heroi("Mestre Li", 60, "monge"),
  new Heroi("Hattori", 25, "ninja"),
];

for (let i = 0; i < herois.length; i++) {
  herois[i].atacar();
}

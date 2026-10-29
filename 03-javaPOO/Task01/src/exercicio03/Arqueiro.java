package exercicio03;


import java.util.Random;

public class Arqueiro extends Personagem {
    private Random critico = new Random();

    public Arqueiro(String nome, int nivel) {
        super(nome, nivel);
    }

    @Override
    public void atacar(Personagem personagem) {
        if (critico.nextBoolean()) {
            System.out.println("Dano Critico");
            personagem.receberDano((getNivel() / 2) + 10);
        } else {
            personagem.receberDano(getNivel() / 2);
        }
    }
}

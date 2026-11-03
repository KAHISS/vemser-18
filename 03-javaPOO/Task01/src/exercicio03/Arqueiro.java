package exercicio03;



public class Arqueiro extends Personagem {
    private final double NUMERO_ALEATORIO = Math.random();
    private final double CHANCE_CRITICO = 0.2;

    public Arqueiro(String nome, double vida, int nivel) {
        super(nome, vida, nivel);
    }

    @Override
    public void atacar(Personagem personagem) {
        if (NUMERO_ALEATORIO <= CHANCE_CRITICO) {
            System.out.println("Dano Critico");
            personagem.receberDano((getNivel() / 2) * 2);
        } else {
            personagem.receberDano(getNivel() / 2);
        }
    }
}

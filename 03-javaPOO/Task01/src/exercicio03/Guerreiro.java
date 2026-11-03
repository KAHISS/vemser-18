package exercicio03;

public class Guerreiro extends Personagem{
    // A armadura será usada para calcular absorção de dano
    public double armadura;

    public Guerreiro(String nome, double vida, int nivel, double armadura) {
        super(nome, vida, nivel);
        this.armadura = armadura;
    }

    public double getArmadura() {
        return armadura;
    }

    public void setArmadura(double armadura) {
        this.armadura = armadura;
    }

    @Override
    public void receberDano(double dano) {
        if (getVida() > 0) {
            double danoReal = armadura - dano;

            if (danoReal < 0) {
                setVida(getVida() + danoReal);
                setArmadura(0);
                System.out.println("Armadura quebrada");
            } else {
                setArmadura(danoReal);
            }

            System.out.println("A vida de " + getNome() + " está em " + getVida() + "%");
        } else {
            System.out.println("Personagem já está morto");
        }
    }
}

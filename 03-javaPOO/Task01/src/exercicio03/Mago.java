package exercicio03;

public class Mago extends Personagem {
    private int mana;

    public Mago(String nome, double vida, int nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    public int getMana() {
        return mana;
    }

    public void setMana(int mana) {
        this.mana = mana;
    }

    @Override
    public void atacar(Personagem personagem) {
        if (mana > 20) {
            personagem.receberDano((getNivel() / 2) + 20);
            setMana(mana - 20);
            System.out.println("Restante de mana: " + mana);
        } else {
            System.out.println("Mana insuficiente (" + mana + ") ataque normal");
            personagem.receberDano((getNivel() / 2));
        }
    }
}

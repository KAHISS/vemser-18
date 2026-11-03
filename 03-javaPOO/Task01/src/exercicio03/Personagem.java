package exercicio03;

public class Personagem {
    private String nome;
    private double vida;
    private int nivel;

    public Personagem(String nome, double vida, int nivel) {
        this.nome = nome;
        this.vida = vida;
        this.nivel = nivel;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public double getVida() {
        return vida;
    }

    public void setVida(double vida) {
        this.vida = vida;
    }

    public void receberDano(double dano) {
        if (vida != 0) {
            vida -= dano;
        }
        System.out.println("A vida de " + nome + " está em " + vida + "%");
    }

    public void atacar(Personagem personagem) {
        // O ataque base é metáde do nivel do personagem
        personagem.receberDano(nivel / 2);
    }

    public int getNivel() {
        return nivel;
    }

    public void setNivel(int nivel) {
        this.nivel = nivel;
    }
}

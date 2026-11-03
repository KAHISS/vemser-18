package exercicio03;

public class Main {
    public static void main(String[] args) {
        Personagem arqueiro = new Arqueiro("Legolas", 20, 15);
        Personagem guerreiro = new Guerreiro("Aragorn", 100, 15, 90);
        Personagem mago = new Mago("Gandalf", 85, 60, 100);

        System.out.println(arqueiro.getNome() + " ataca " + guerreiro.getNome());
        arqueiro.atacar(guerreiro);

        System.out.println(guerreiro.getNome() + " ataca " + mago.getNome());
        guerreiro.atacar(mago);

        System.out.println(mago.getNome() + " ataca " + arqueiro.getNome());
        mago.atacar(arqueiro);
    }
}

package exercicio03;

public class Main {
    public static void main(String[] args) {
        Personagem arqueiro = new Arqueiro("Legolas", 20);
        Personagem guerreiro = new Guerreiro("Aragorn", 20, 15);
        Personagem mago = new Mago("Gandalf", 20, 60);

        System.out.println(arqueiro.getNome() + " ataca " + guerreiro.getNome());
        arqueiro.atacar(guerreiro);

        System.out.println(guerreiro.getNome() + " ataca " + mago.getNome());
        guerreiro.atacar(mago);

        System.out.println(mago.getNome() + " ataca " + arqueiro.getNome());
        mago.atacar(arqueiro);
    }
}

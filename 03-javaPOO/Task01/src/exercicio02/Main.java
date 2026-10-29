package exercicio02;

import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {

    public static final List<Veiculo> VEICULOS = new ArrayList<>();
    public static final double ALIQUOTA_CARRO = 3.5;
    public static final double ALIQUOTA_CAMINHAO = 2.5;
    public static final int QUANTIDADE_VEICULOS = 2;

    public static void main(String[] args) {
        Scanner ler = new Scanner(System.in);

        System.out.println("========== FOLHA DE PAGAMENTO ==========");

        for (int i = 0; i < QUANTIDADE_VEICULOS; i++) {
            System.out.println("Escolha 1 para carro ou 2 para caminhão");
            int tipo = ler.nextInt();
            ler.nextLine();

            System.out.println("Marca: ");
            String marca = ler.nextLine();

            System.out.println("Modelo: ");
            String modelo = ler.nextLine();

            System.out.println("Ano de fabricação: ");
            int anoFabricacao = ler.nextInt();
            ler.nextLine();

            System.out.println("Preço base (use ','): ");
            double precoBase = ler.nextDouble();
            ler.nextLine();

            switch (tipo) {
                case 1:
                    System.out.println("Quantidade de portas: ");
                    int quantidadePortas = ler.nextInt();
                    ler.nextLine();

                    System.out.println("Tem ar condicionado (s/n): ");
                    String escolha = ler.nextLine();
                    boolean temArCondicionado = escolha.equals("s");

                    VEICULOS.add(new Carro(marca, modelo, anoFabricacao, precoBase, quantidadePortas, temArCondicionado));
                    break;
                case 2:
                    System.out.println("Capacidade de carha em toneladas (use ','): ");
                    double capacidadeCargaTonelada = ler.nextInt();
                    ler.nextLine();

                    System.out.println("Quantidade de eixos: ");
                    int quantidadeEixos = ler.nextInt();
                    ler.nextLine();

                    VEICULOS.add(new Caminhao(marca, modelo, anoFabricacao, precoBase, capacidadeCargaTonelada, quantidadeEixos));
                    break;
            }
            System.out.println(" ================================= ");
        }

        for (Veiculo veiculo: VEICULOS) {
            veiculo.exibirInformacoes();
            System.out.println(" ================================= ");
            // o instanceof compara se um objeto é uma instâmcia de uma classe
            veiculo.calcularImposto((veiculo instanceof Carro) ? ALIQUOTA_CARRO: ALIQUOTA_CAMINHAO);
            System.out.println(" ================================= ");
        }
    }
}

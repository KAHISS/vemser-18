package exercicio05;

import java.util.Locale;
import java.util.Scanner;

public class Main {

    private static final Imovel[] IMOVEIS = new Imovel[2];
    private static Scanner ler = new Scanner(System.in);

    public static void main(String[] args) {
        ler.useLocale(Locale.US);
        System.out.println("========== MEU IMÓVEIS ==========");
        for (int i = 0; i < IMOVEIS.length; i++) {
            System.out.println("Escolha 1 para apartamento ou 2 para casa");
            int tipo = ler.nextInt();
            ler.nextLine();

            if (tipo != 1 && tipo != 2) {
                System.out.println("Tipo de imóvel inválido. Tente novamente.");
                i--;
                continue;
            }

            System.out.println("Endereço: ");
            String endereco = ler.nextLine();

            System.out.println("Área total (ex: 0.00): ");
            double areaTotal = ler.nextDouble();

            System.out.println("Valor base de aluguel (ex: 0.00): ");
            double valorBaseAluguel = ler.nextDouble();

            switch (tipo) {
                case 1:
                    System.out.println("Número andar: ");
                    int numeroAndar = ler.nextInt();

                    System.out.println("Valor do condomínio (ex: 0.00): ");
                    double valorCondominio = ler.nextDouble();

                    IMOVEIS[i] = new Apartamento(endereco, areaTotal, valorBaseAluguel, numeroAndar, valorCondominio);
                    break;
                case 2:
                    System.out.println("Tamanho do quintal (ex: 0.00): ");
                    double tamanhoQuintal = ler.nextDouble();

                    System.out.println("Possui piscina (s/n): ");
                    String escolha = ler.next();
                    boolean possuiPiscina = escolha.equalsIgnoreCase("s");

                    IMOVEIS[i] = new Casa(endereco, areaTotal, valorBaseAluguel, tamanhoQuintal, possuiPiscina);
                    break;
            }
        }

        for (Imovel imovel : IMOVEIS) {
            System.out.println("========== IMÓVEL ==========");
            System.out.println(imovel);

            double valorImovel = imovel.calcularValorTotalLocacao();
            System.out.println("Valor total da locação: R$ " + valorImovel);
        }

    }
}

package exercicio06;

import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {

    private static final List<Ingresso> INGRESSOS = new ArrayList<>();
    private static Scanner ler = new Scanner(System.in);

    public static void main(String[] args) {
        int opcao = -1;

        // usando o while para interação do usuario
        while (opcao != 0) {
            System.out.println("============== BILHETERIA ==============");
            System.out.println("1 - Ingresso comum");
            System.out.println("2 - Meia-entrada");
            System.out.println("3 - Ingresso VIP");
            System.out.println("0 - Finalizar cadastro");
            System.out.print("Escolha uma opção: ");
            opcao = ler.nextInt();
            ler.nextLine();

            if (opcao == 0) {
                break;
            }
            if (opcao < 1 || opcao > 3) {
                System.out.println("Opção inválida.");
                continue;
            }

            System.out.println("====================================");
            System.out.print("Nome do evento: ");
            String nomeEvento = ler.nextLine();
            System.out.print("Preço base do ingresso: ");
            double precoBase = ler.nextDouble();

            switch (opcao) {
                case 1:
                    INGRESSOS.add(new Ingresso(nomeEvento, precoBase));
                    break;
                case 2:
                    ler.nextLine();
                    System.out.print("Documento comprobatório: ");
                    String documento = ler.nextLine();
                    System.out.print("Percentual de desconto: ");
                    double percentualDesconto = ler.nextDouble();
                    INGRESSOS.add(new IngressoMeia(nomeEvento, precoBase, documento, percentualDesconto));
                    break;
                case 3:
                    System.out.print("Valor do camarote: ");
                    double valorCamarote = ler.nextDouble();
                    ler.nextLine();
                    System.out.print("Tem open bar? (s/n): ");
                    ler.nextLine();
                    System.out.println("Possui Open Bar (s/n): ");
                    String escolha = ler.next();
                    boolean temOpenBar = escolha.equalsIgnoreCase("s");
                    INGRESSOS.add(new IngressoVip(nomeEvento, precoBase, valorCamarote, temOpenBar));
                    break;
            }
            ler.nextLine();
            System.out.println("Ingresso cadastrado.");
        }

        System.out.println("========== INGRESSOS CADASTRADOS ==========");
        for (Ingresso ingresso : INGRESSOS) {
            System.out.println(ingresso);
            System.out.println("Preço final: R$ " + ingresso.calcularPrecoFinal());
            System.out.println("====================================");
        }
    }
}

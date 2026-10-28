package exercicio01;

import java.util.ArrayList;
import java.util.List;

public class Main {

    // Aqui eu estou usando o List por ser a interface que o Arraylist implementa
    private static final List<Produto> PRODUTOS = new ArrayList<>();

    public static void main(String[] args) {

        PRODUTOS.add(new ProdutoFisico("Frot Power da Philips Wallita", 2500.50, 120.5, 2));
        PRODUTOS.add(new ProdutoDigital("Projeto Hail Mary", 50, 5));
        PRODUTOS.add(new TamanhoArquivoMB("Bucket-DBC", 0.50, 0.20));
        PRODUTOS.add(new ProdutoPromocional("Banana maçã", 12, 50));

        System.out.println("=============== Catálogo de Produtos  =============== ");
        for (Produto produto: PRODUTOS) {
            System.out.println(produto);
            System.out.println("================================================== ");
        }
    }
}

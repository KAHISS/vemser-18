package exercicio01;

public class ProdutoDigital extends Produto{
    private double tamanhoArquivoMB;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMB) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

    public double getTaxaServico() {
        return tamanhoArquivoMB;
    }

    public void setTaxaServico(double tamanhoArquivoMB) {
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

    @Override
    public double calcularPreçoFinal() {
        // o preço e calculado adicionando 15 centavos para cada MB do arquivo
        return getPrecoBase() + (tamanhoArquivoMB * 0.15);
    }

    @Override
    public String toString() {
        return "Nome: " + getNome() + "\n" +
                "Preço base: " + getPrecoBase() + "\n" +
                "Taxa do: " + tamanhoArquivoMB + "\n" +
                "Valor total: " + calcularPreçoFinal();
    }
}

package exercicio01;

public class TamanhoArquivoMB extends Produto {
    private double taxaDownload;

    public TamanhoArquivoMB(String nome, double precoBase, double taxaDownload) {
        super(nome, precoBase);
        this.taxaDownload = taxaDownload;
    }

    public double getTaxaDownload() {
        return taxaDownload;
    }

    public void setTaxaDownload(double taxaDownload) {
        this.taxaDownload = taxaDownload;
    }

    @Override
    public double calcularPreçoFinal() {
        return getPrecoBase() + taxaDownload;
    }

    @Override
    public String toString() {
        return "Nome: " + getNome() + "\n" +
                "Preço base: " + getPrecoBase() + "\n" +
                "Taxa de download: " + taxaDownload + "\n" +
                "Valor total: " + calcularPreçoFinal();
    }
}

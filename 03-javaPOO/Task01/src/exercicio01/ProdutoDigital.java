package exercicio01;

public class ProdutoDigital extends Produto{
    private double taxaServico;

    public ProdutoDigital(String nome, double precoBase, double taxaServico) {
        super(nome, precoBase);
        this.taxaServico = taxaServico;
    }

    public double getTaxaServico() {
        return taxaServico;
    }

    public void setTaxaServico(double taxaServico) {
        this.taxaServico = taxaServico;
    }

    @Override
    public double calcularPreçoFinal() {
        return getPrecoBase() + taxaServico;
    }

    @Override
    public String toString() {
        return "Nome: " + getNome() + "\n" +
                "Preço base: " + getPrecoBase() + "\n" +
                "Taxa de serviço: " + taxaServico + "\n" +
                "Valor total: " + calcularPreçoFinal();
    }
}

package exercicio01;

public class ProdutoPromocional extends Produto {
    private double porcentagemDesconto;

    public ProdutoPromocional(String nome, double precoBase, double porcentagemDesconto) {
        super(nome, precoBase);
        this.porcentagemDesconto = porcentagemDesconto;
    }

    public double getDesconto() {
        return porcentagemDesconto;
    }

    public void setDesconto(double desconto) {
        this.porcentagemDesconto = desconto;
    }

    @Override
    public double calcularPreçoFinal() {
        return getPrecoBase() - (getPrecoBase() * (porcentagemDesconto / 100));
    }

    @Override
    public String toString() {
        return "Nome: " + getNome() + "\n" +
                "Preço base: " + getPrecoBase() + "\n" +
                "Desconto: " + porcentagemDesconto + "%\n" +
                "Valor total: " + calcularPreçoFinal();
    }
}

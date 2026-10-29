package exercicio05;

public class Apartamento extends Imovel {
    private int numeroAndar;
    private double valorCondominio;

    public Apartamento(String endereco, double areaTotal, double valorBaseAluguel, int numeroAndar, double valorCondominio) {
        super(endereco, areaTotal, valorBaseAluguel);
        this.numeroAndar = numeroAndar;
        this.valorCondominio = valorCondominio;
    }

    public int getNumeroAndar() {
        return numeroAndar;
    }

    public void setNumeroAndar(int numeroAndar) {
        this.numeroAndar = numeroAndar;
    }

    public double getValorCondominio() {
        return valorCondominio;
    }

    public void setValorCondominio(double valorCondominio) {
        this.valorCondominio = valorCondominio;
    }

    @Override
    public double calcularValorTotalLocacao() {
        return super.calcularValorTotalLocacao() + valorCondominio;
    }

    @Override
    public String toString() {
        return super.toString() +
                "Andar: " + numeroAndar + "\n" +
                "Valor de condomínio: " + valorCondominio + "\n";
    }
}

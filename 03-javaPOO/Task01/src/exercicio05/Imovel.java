package exercicio05;

public class Imovel {
    private String endereco;
    private double areaTotal;
    private double valorBaseAluguel;

    public Imovel(String endereco, double areaTotal, double valorBaseAluguel) {
        this.endereco = endereco;
        this.areaTotal = areaTotal;
        this.valorBaseAluguel = valorBaseAluguel;
    }

    public String getEndereco() {
        return endereco;
    }

    public void setEndereco(String endereco) {
        this.endereco = endereco;
    }

    public double getAreaTotal() {
        return areaTotal;
    }

    public void setAreaTotal(double areaTotal) {
        this.areaTotal = areaTotal;
    }

    public double getValorBaseAluguel() {
        return valorBaseAluguel;
    }

    public void setValorBaseAluguel(double valorBaseAluguel) {
        this.valorBaseAluguel = valorBaseAluguel;
    }

    public double calcularValorTotalLocacao() {
        return valorBaseAluguel;
    }

    @Override
    public String toString() {
        return "Endereço: " + endereco + "\n" +
                "Área: " + areaTotal + "\n" +
                "Valor base de aluguel: " + valorBaseAluguel + "\n";
    }
}

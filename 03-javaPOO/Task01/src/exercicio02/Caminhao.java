package exercicio02;

public class Caminhao extends Veiculo{
    private double capacidadeCargaToneladas;
    private int quantidadeEixos;

    public Caminhao(String marca, String modelo, int anoFabricacao, double precoBase, double capacidadeCargaToneladas, int quantidadeEixos) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
        this.quantidadeEixos = quantidadeEixos;
    }

    public double getCapacidadeCargaToneladas() {
        return capacidadeCargaToneladas;
    }

    public void setCapacidadeCargaToneladas(double capacidadeCargaToneladas) {
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
    }

    public int getQuantidadeEixos() {
        return quantidadeEixos;
    }

    public void setQuantidadeEixos(int quantidadeEixos) {
        this.quantidadeEixos = quantidadeEixos;
    }

    @Override
    public void exibirInformacoes() {
        System.out.println("Marca: " + getMarca());
        System.out.println("Modelo: " + getModelo());
        System.out.println("Quantidade de eixos: " + quantidadeEixos);
        System.out.println("Capacidade de carga: " + capacidadeCargaToneladas);
        System.out.println("Ano de fabricação: " + getAnoFabricacao());
        System.out.println("Preço base: " + getPrecoBase());
    }

    @Override
    public void calcularImposto() {
        double calculo = getPrecoBase() + (100 * capacidadeCargaToneladas) + (100 * quantidadeEixos);
        System.out.println("Valor total de imposto com base na capacidade de carga: " + calculo);
    }
}

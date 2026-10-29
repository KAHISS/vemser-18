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
    public void calcularImposto(double aliquota) {
        // So para demonstrar o polimorfismo já que o imposto para carros e caminhõws segue o mesmo cálculo
        System.out.println("Imposto sobre o caminhão cálculado sobre " + aliquota + " de aliquota");
        System.out.println("Valor: " + (getPrecoBase() * (aliquota / 100)));;
    }
}

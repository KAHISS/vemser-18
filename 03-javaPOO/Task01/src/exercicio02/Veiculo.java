package exercicio02;

public class Veiculo {
    private String marca;
    private String modelo;
    private int anoFabricacao;
    private double precoBase;

    public Veiculo(String marca, String modelo, int anoFabricacao, double precoBase) {
        this.marca = marca;
        this.modelo = modelo;
        this.anoFabricacao = anoFabricacao;
        this.precoBase = precoBase;
    }

    public String getMarca() {
        return marca;
    }

    public String getModelo() {
        return modelo;
    }

    public int getAnoFabricacao() {
        return anoFabricacao;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public void exibirInformacoes() {
        System.out.println("Marca: " + marca);
        System.out.println("Modelo: " + modelo);
        System.out.println("Ano de fabricação: " + anoFabricacao);
        System.out.println("Preço base: " + precoBase);
    }

    public void calcularImposto(double aliquota) {
        // So para demonstrar o polimorfismo já que o imposto para carros e caminhõws segue o mesmo cálculo
        System.out.println("Imposto sobre o veículo cálculado");
        System.out.println("Valor: " + (getPrecoBase() * (aliquota / 100)));;
    }
}

package exercicio02;

public class Carro extends Veiculo{
    private int quantidadePortas;
    private boolean temArCondicionado;

    public Carro(String marca, String modelo, int anoFabricacao, double precoBase, int quantidadePortas, boolean temArCondicionado) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.quantidadePortas = quantidadePortas;
        this.temArCondicionado = temArCondicionado;
    }

    public int getQuantidadePortas() {
        return quantidadePortas;
    }

    public void setQuantidadePortas(int quantidadePortas) {
        this.quantidadePortas = quantidadePortas;
    }

    public boolean isTemArCondicionado() {
        return temArCondicionado;
    }

    public void setTemArCondicionado(boolean temArCondicionado) {
        this.temArCondicionado = temArCondicionado;
    }

    @Override
    public void exibirInformacoes() {
        System.out.println("Marca: " + getMarca());
        System.out.println("Modelo: " + getModelo());
        System.out.println("Quantidade de portas: " + quantidadePortas);
        System.out.println("Ar condicionado: " + temArCondicionado);
        System.out.println("Ano de fabricação: " + getAnoFabricacao());
        System.out.println("Preço base: " + getPrecoBase());
    }

    @Override
    public void calcularImposto() {
        if (quantidadePortas % 2 == 0){
            if (temArCondicionado) {
                double calculo = getPrecoBase() + 150;
                System.out.println("Valor de imposto a ser pago com ar condicionado é de: " + calculo);
            } else {
                double calculo = getPrecoBase();
                System.out.println("Valor de imposto a ser pago sem ar condicionado é de: " + calculo);
            }

        } else {
            double calculo = getPrecoBase() + 500;
            System.out.println("Carro irregular! multa mais imposto: " + calculo);
        }
    }
}

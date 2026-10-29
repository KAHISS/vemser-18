package exercicio05;

public class Casa extends Imovel{
    private double tamanhoQuintal;
    private boolean possuiPiscina;

    public Casa(String endereco, double areaTotal, double valorBaseAluguel, double tamanhoQuintal, boolean possuiPiscina) {
        super(endereco, areaTotal, valorBaseAluguel);
        this.tamanhoQuintal = tamanhoQuintal;
        this.possuiPiscina = possuiPiscina;
    }

    public double getTamanhoQuintal() {
        return tamanhoQuintal;
    }

    public void setTamanhoQuintal(double tamanhoQuintal) {
        this.tamanhoQuintal = tamanhoQuintal;
    }

    public boolean isPossuiPiscina() {
        return possuiPiscina;
    }

    public void setPossuiPiscina(boolean possuiPiscina) {
        this.possuiPiscina = possuiPiscina;
    }

    @Override
    public double calcularValorTotalLocacao() {
        if (possuiPiscina) {
            // A taxa da piscina e de 350
            return super.calcularValorTotalLocacao() + 350;
        }
        return super.calcularValorTotalLocacao();
    }

    @Override
    public String toString() {
        return super.toString() +
                "Tamanho do quintal: " + tamanhoQuintal + "\n" +
                "Possui piscina: " + possuiPiscina + "\n" +
                "Taxa d episcina: " + 350 + "\n";
    }
}

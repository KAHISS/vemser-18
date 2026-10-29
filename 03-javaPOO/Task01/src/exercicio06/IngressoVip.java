package exercicio06;

public class IngressoVip extends Ingresso {
    private double valorCamarote;
    private boolean temOpenBar;

    public IngressoVip(String nomeEvento, double precoBase, double valorCamarote, boolean temOpenBar) {
        super(nomeEvento, precoBase);
        this.valorCamarote = valorCamarote;
        this.temOpenBar = temOpenBar;
    }

    public double getValorCamarote() {
        return valorCamarote;
    }

    public void setValorCamarote(double valorCamarote) {
        this.valorCamarote = valorCamarote;
    }

    public boolean isTemOpenBar() {
        return temOpenBar;
    }

    public void setTemOpenBar(boolean temOpenBar) {
        this.temOpenBar = temOpenBar;
    }

    @Override
    public double calcularPrecoFinal() {
        if (temOpenBar) {
            // 80 é o valor do openbar
            return super.calcularPrecoFinal() + valorCamarote + 80;
        }
        return super.calcularPrecoFinal() + valorCamarote;
    }

    @Override
    public String toString() {
        return super.toString() +
                "Taxa do camarote: " + valorCamarote + "\n" +
                "tem open bar: " + temOpenBar + "\n" +
                "Taxa do open bar: " + 80 + "\n";
    }
}

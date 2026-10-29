package exercicio06;

public class IngressoMeia extends Ingresso {
    private String documentoComprobatorio;
    private double percentualDesconto;

    public IngressoMeia(String nomeEvento, double precoBase, String documentoComprobatorio, double percentualDesconto) {
        super(nomeEvento, precoBase);
        this.documentoComprobatorio = documentoComprobatorio;
        this.percentualDesconto = percentualDesconto;
    }

    public String getDocumentoComprobatorio() {
        return documentoComprobatorio;
    }

    public void setDocumentoComprobatorio(String documentoComprobatorio) {
        this.documentoComprobatorio = documentoComprobatorio;
    }

    public double getPercentualDesconto() {
        return percentualDesconto;
    }

    public void setPercentualDesconto(double percentualDesconto) {
        this.percentualDesconto = percentualDesconto;
    }

    @Override
    public double calcularPrecoFinal() {
       return super.calcularPrecoFinal() - (getPrecoBase() * (percentualDesconto / 100));
    }

    @Override
    public String toString() {
        return super.toString() +
                "Dpcumento: " + documentoComprobatorio + "\n" +
                "Percentual de desconto: " + percentualDesconto + "\n";
    }
}

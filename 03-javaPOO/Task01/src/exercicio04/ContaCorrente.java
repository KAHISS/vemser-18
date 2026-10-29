package exercicio04;

public class ContaCorrente extends ContaBancaria {
    private double chequeEspecial;

    public ContaCorrente(String titular, int numeroConta, double saldo, double chequeEspecial) {
        super(titular, numeroConta, saldo);
        this.chequeEspecial = chequeEspecial;
    }

    public double getChequeEspecial() {
        return chequeEspecial;
    }

    @Override
    public void sacar(double valor) {
        double limiteTotal = getSaldo() + chequeEspecial;

        if (valor <= limiteTotal) {
            super.sacar(valor);
            System.out.println("Saque realizado com sucesso.");
        } else {
            System.out.println("Saldo e limite de cheque especial insuficientes.");
        }
    }
}

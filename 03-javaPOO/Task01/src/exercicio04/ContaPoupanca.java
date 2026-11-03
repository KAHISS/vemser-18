package exercicio04;

public class ContaPoupanca extends ContaBancaria{
    public ContaPoupanca(String titular, int numeroConta, double saldo) {
        super(titular, numeroConta, saldo);
    }

    @Override
    public void sacar(double valor) {
        super.sacar(valor);
    }

    public void renderRendimento(double taxa) {
        super.depositar(getSaldo() * (taxa / 100));
    }
}

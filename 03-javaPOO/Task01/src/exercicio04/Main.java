package exercicio04;

public class Main {
    public static void main(String[] args) {
        ContaCorrente contaCorrente = new ContaCorrente("Ana", 1234, 500, 300);
        ContaPoupanca contaPoupanca = new ContaPoupanca("Ana", 5678, 1000);

        System.out.println("Conta corrente:");
        System.out.println("Saldo: R$ " + contaCorrente.getSaldo());
        contaCorrente.depositar(200);
        contaCorrente.sacar(900);
        System.out.println("Saldo: R$ " + contaCorrente.getSaldo());

        System.out.println("\nConta poupança:");
        System.out.println("Saldo: R$ " + contaPoupanca.getSaldo());
        contaPoupanca.depositar(300);
        contaPoupanca.sacar(100);
        contaPoupanca.renderRendimento(1);
        System.out.println("Saldo: R$ " + contaPoupanca.getSaldo());
    }
}

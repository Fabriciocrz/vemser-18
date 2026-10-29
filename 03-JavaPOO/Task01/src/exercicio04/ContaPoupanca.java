package exercicio04;

public class ContaPoupanca extends ContaBancaria {

    public ContaPoupanca(String titular, int numeroConta, double saldo) {
        super(titular, numeroConta, saldo);
    }

    @Override
    public void sacar(double valor) {
        if (valor <= getSaldo()) {
            super.sacar(valor);
        } else {
            System.out.println("Impossível sacar, o valor requisitado é maior que o saldo disponível");
        }
    }

    public void renderRendimento(double taxa) {
        depositar(getSaldo() * taxa);
    }
}

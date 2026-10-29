package exercicio04;

public class ContaCorrente extends ContaBancaria {
    private double limite;

    public ContaCorrente(String titular, int numeroConta, double saldo, double limite) {
        super(titular, numeroConta, saldo);
        this.limite = limite;
    }

    public double getLimite() {
        return limite;
    }

    @Override
    public void sacar(double valor) {
        if (valor <= getSaldo() + this.limite) {
            super.sacar(valor);
        } else {
            System.out.println("Saque negado, limite maximo ultrapassado");
        }
    }
}

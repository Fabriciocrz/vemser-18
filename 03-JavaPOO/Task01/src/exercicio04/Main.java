package exercicio04;

public class Main {
    public static void main(String[] args) {

        ContaCorrente corrente = new ContaCorrente("Ana Banana", 1001, 1000, 500);
        ContaPoupanca poupanca = new ContaPoupanca("Pafuncio", 1002, 1000);

        // teste de passar do limite de saque:
        corrente.sacar(1600);
        System.out.println("Saldo: " + corrente.getSaldo());
        corrente.sacar(1300);
        System.out.println("Saldo: " + corrente.getSaldo());
        System.out.println(" ");


        //teste de saque na poupança:

        poupanca.sacar(1100);
        System.out.println("Saldo: "+ poupanca.getSaldo());
        System.out.println(" ");

        // teste de taxa na poupança:
        poupanca.renderRendimento(0.01);
        System.out.println("Saldo: " + poupanca.getSaldo());
        System.out.println(" ");
    }
}

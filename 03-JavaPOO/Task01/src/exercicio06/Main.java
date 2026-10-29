package exercicio06;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Locale.setDefault(Locale.US);
        Scanner ler = new Scanner(System.in);

        List<Ingresso> ingressos = new ArrayList<>();

        boolean repetir = true;
        while (repetir == true) {

            System.out.println(" === Cadastro do ingresso " + (ingressos.size() + 1) + " ===");
            System.out.println(" Tipo do ingresso -- 1 = VIP / 2 = Meia / 3 = Inteira ");
            int tipo = ler.nextInt();
            ler.nextLine(); // limpando buffer

            System.out.println("Nome do evento: ");
            String nomeEvento = ler.nextLine();
            System.out.println("Preço base: ");
            double precoBase = ler.nextDouble();
            ler.nextLine(); // limpando buffer

            if (tipo == 1) {
                System.out.println("Valor do Camarote: ");
                double valorCamarote = ler.nextDouble();
                ler.nextLine(); // limpando buffer
                System.out.println("Tem open bar? (s/n) ");
                String resposta = ler.nextLine();

                boolean temOpenBar = false;
                if (resposta.equalsIgnoreCase("s") || resposta.equalsIgnoreCase("sim") || resposta.equalsIgnoreCase("tem")) {
                    temOpenBar = true;
                }
                ingressos.add(new IngressoVIP(nomeEvento, precoBase, valorCamarote, temOpenBar));

            } else if (tipo == 2) {
                System.out.println("Documento comprobatório (nome): ");
                String documentoComprobatorio = ler.nextLine();
                System.out.println("Percentual de desconto (decimal): ");
                double percentualDesconto = ler.nextDouble();
                ler.nextLine(); // limpando buffer

                ingressos.add(new IngressoMeia(nomeEvento, precoBase, documentoComprobatorio, percentualDesconto));

            } else {
                ingressos.add(new Ingresso(nomeEvento, precoBase));
            }

            // dar break no while
            System.out.println("Cadastrar outro ingresso? (s/n)");
            String outroIngresso = ler.nextLine();
            if (outroIngresso.equalsIgnoreCase("n") || outroIngresso.equalsIgnoreCase("nao") || outroIngresso.equalsIgnoreCase("não")) {
                repetir = false;
            }
        }

        System.out.println(" === Ingressos Cadastrados ===");
        for (Ingresso ingresso : ingressos) {
            ingresso.exibirInformacoes();
            System.out.println(" ");

        }

    }

}

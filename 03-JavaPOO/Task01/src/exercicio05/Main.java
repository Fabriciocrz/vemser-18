package exercicio05;

import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Locale.setDefault(Locale.US);
        Scanner ler = new Scanner(System.in);

        Imovel[] imoveis = new Imovel[2];

        //saber tipo do imovel
        for (int i = 0; i < imoveis.length; i++) {
            System.out.println(" === Cadastro Imóveis " + (i + 1) + " ===");
            System.out.println(" Digite o tipo do imovel -- 1 = Casa / 2 = Apartamento ");
            int tipo = ler.nextInt();
            ler.nextLine(); //limpando buffer

            System.out.println("Endereço: ");
            String endereco = ler.nextLine();
            System.out.println("Área total: ");
            double areaTotal = ler.nextDouble();
            System.out.println("Valor Base do aluguel: ");
            double valorBaseAluguel = ler.nextDouble();

            if (tipo == 1) {
                System.out.println("Tamanho do quintal: ");
                double tamanhoQuintal = ler.nextDouble();
                ler.nextLine(); // limpando buffer
                System.out.println("Possui piscina? (s/n) ");
                String resposta = ler.nextLine();

                boolean possuiPiscina = false;
                if (resposta.equalsIgnoreCase("s") || resposta.equalsIgnoreCase("sim")) {
                    possuiPiscina = true;
                }

                imoveis[i] = new Casa(endereco, areaTotal, valorBaseAluguel, tamanhoQuintal, possuiPiscina);

            } else {

                System.out.println("Número do andar: ");
                int numeroAndar = ler.nextInt();
                System.out.println("Valor do condomínio: ");
                double valorCondominio = ler.nextDouble();

                imoveis[i] = new Apartamento(endereco, areaTotal, valorBaseAluguel, numeroAndar, valorCondominio);
            }
        }

        System.out.println(" === Imoveis Cadastrados ===");
        for (Imovel imovel : imoveis) {
            imovel.exibirInformacoes();
            System.out.println(" ");
        }
    }
}

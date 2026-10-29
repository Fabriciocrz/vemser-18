package exercicio02;

import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Locale.setDefault(Locale.US);
        Scanner ler = new Scanner(System.in);

        Veiculo[] veiculos = new Veiculo[2];

        //saber tipo do veiculo
        for (int i = 0; i < veiculos.length; i++) {
            System.out.println(" === Cadastro Veiculo " + (i + 1) + " ===");
            System.out.println(" Digite o tipo do veiculo -- 1 = Carro / 2 = Caminhão ");
            int tipo = ler.nextInt();
            ler.nextLine(); //limpando buffer


            System.out.println("Marca: ");
            String marca = ler.nextLine();
            System.out.println("Modelo: ");
            String modelo = ler.nextLine();
            System.out.println("Ano de fabricação: ");
            int anoFabricacao = ler.nextInt();
            System.out.println("Preço base: ");
            double precoBase = ler.nextDouble();

            if (tipo == 1) {
                System.out.println("Quantidade de Portas: ");
                int quantidadePortas = ler.nextInt();
                ler.nextLine(); // limpando buffer
                System.out.println("Tem ar-condicionado? (s/n) ");
                String resposta = ler.nextLine();

                boolean temArCondicionado = false;
                if (resposta.equalsIgnoreCase("s") || resposta.equalsIgnoreCase("sim") || resposta.equalsIgnoreCase("tem")) {
                    temArCondicionado = true;
                }

                veiculos[i] = new Carro(marca, modelo, anoFabricacao, precoBase, quantidadePortas, temArCondicionado);

            } else {
                System.out.println("Capacidade de carga (toneladas - 74,57,41.5,23): ");
                double capacidadeCargaToneladas = ler.nextDouble();
                System.out.println("Quantidade de eixos: (8,7,5,3)");
                int quantidadeEixos = ler.nextInt();

                veiculos[i] = new Caminhao(marca, modelo, anoFabricacao, precoBase, capacidadeCargaToneladas, quantidadeEixos);
            }
        }
        System.out.println("===== Informações de veiculos registrados ===");
        for (Veiculo veiculo : veiculos) {
            veiculo.exibirInformacoes();
            System.out.println(" ");

        }


    }
}

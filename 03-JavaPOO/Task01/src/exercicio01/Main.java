package exercicio01;

public class Main {
    public static void main(String[] args) {
        Produto fisico = new ProdutoFisico("TV", 2000, 5.5, 0.5);
        Produto digital = new ProdutoDigital("After Effects", 200, 5000);
        Produto promocional = new ProdutoPromocional("Celular", 5000, 15);


        System.out.println(" ------- Dados Produto Físico ------------");
        fisico.exibirInformacoes();

        System.out.println(" ------- Dados Produto Digital ------------");
        digital.exibirInformacoes();

        System.out.println(" ------- Dados Produto Promocional ------------");
        promocional.exibirInformacoes();

    }
}

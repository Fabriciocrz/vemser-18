package exercicio05;

public class Apartamento extends Imovel {

    private int numeroAndar;
    private double valorCondominio;

    public Apartamento(String endereco, double areaTotal, double valorBaseAluguel, int numeroAndar, double valorCondominio) {
        super(endereco, areaTotal, valorBaseAluguel);
        this.numeroAndar = numeroAndar;
        this.valorCondominio = valorCondominio;
    }

    @Override
    public double calcularValorTotalLocacao() {
        return getValorBaseAluguel() + this.valorCondominio;
    }
}

package exercicio05;

public class Imovel {

    private String endereco;
    private double areaTotal;
    private double valorBaseAluguel;

    public Imovel(String endereco, double areaTotal, double valorBaseAluguel) {
        this.endereco = endereco;
        this.areaTotal = areaTotal;
        this.valorBaseAluguel = valorBaseAluguel;
    }

    public String getEndereco() {
        return endereco;
    }

    public double getAreaTotal() {
        return areaTotal;
    }

    public double getValorBaseAluguel() {
        return valorBaseAluguel;
    }

    public double calcularValorTotalLocacao() {
        return this.valorBaseAluguel;
    }

    public void exibirInformacoes() {
        System.out.println("Endereço do imóvel: " + endereco);
        System.out.println("Area do imóvel: " + areaTotal);
        System.out.println("Valor para locação: " + calcularValorTotalLocacao());
    }
}

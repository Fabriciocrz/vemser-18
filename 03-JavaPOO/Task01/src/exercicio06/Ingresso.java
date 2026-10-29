package exercicio06;

public class Ingresso {

    private String nomeEvento;
    private double precoBase;

    public Ingresso(String nomeEvento, double precoBase) {
        this.nomeEvento = nomeEvento;
        this.precoBase = precoBase;
    }

    public String getNomeEvento() {
        return nomeEvento;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public double calcularPrecoFinal() {
        return this.precoBase;
    }

    public void exibirInformacoes() {
        System.out.println("Evento: " + nomeEvento);
        System.out.println("Preço do ingresso: " + calcularPrecoFinal());
    }
}

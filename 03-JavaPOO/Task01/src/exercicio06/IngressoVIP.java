package exercicio06;

public class IngressoVIP extends Ingresso {
    private double valorCamarote;
    private boolean temOpenBar;

    public IngressoVIP(String nomeEvento, double precoBase, double valorCamarote, boolean temOpenBar) {
        super(nomeEvento, precoBase);
        this.valorCamarote = valorCamarote;
        this.temOpenBar = temOpenBar;
    }

    @Override
    public double calcularPrecoFinal() {
        if (temOpenBar == true) {
            return getPrecoBase() + 100 + valorCamarote;

        } else {
            return getPrecoBase() + valorCamarote;
        }
    }
}
package exercicio02;

public class Carro extends Veiculo {

    private int quantidadePortas;
    private boolean temArCondicionado;

    public Carro(String marca, String modelo, int anoFabricacao, double precoBase, int quantidadePortas, boolean temArCondicionado) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.quantidadePortas = quantidadePortas;
        this.temArCondicionado = temArCondicionado;
    }

    @Override
    public double calcularImposto() {
        if (this.temArCondicionado == true && this.quantidadePortas >= 4){
            return getPrecoBase() * 0.15;

        }else if (this.temArCondicionado == true && this.quantidadePortas >= 2) {
            return getPrecoBase() * 0.10;

        }else {
            return getPrecoBase() * 0.05;
        }

    }
}

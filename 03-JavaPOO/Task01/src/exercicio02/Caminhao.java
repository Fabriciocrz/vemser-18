package exercicio02;

public class Caminhao extends Veiculo {

    private double capacidadeCargaToneladas;
    private int quantidadeEixos;

    public Caminhao(String marca, String modelo, int anoFabricacao, double precoBase, double capacidadeCargaToneladas, int quantidadeEixos) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
        this.quantidadeEixos = quantidadeEixos;
    }

    @Override
    public double calcularImposto() {
        if (this.capacidadeCargaToneladas >= 74 && this.quantidadeEixos >= 8) {  // rodotrem
            return getPrecoBase() * 0.40;

        } else if (this.capacidadeCargaToneladas >= 57 && this.quantidadeEixos >= 7) { // bitrem
            return getPrecoBase() * 0.35;

        } else if (this.capacidadeCargaToneladas >= 41.5 && this.quantidadeEixos >= 5) { // carreta
            return getPrecoBase() * 0.30;

        } else if (this.capacidadeCargaToneladas >= 23 && this.quantidadeEixos >= 3) { // truck
            return getPrecoBase() * 0.25;

        } else { // toco - outros
            return getPrecoBase() * 0.20;
        }
    }
}

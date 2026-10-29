package exercicio01;

public class ProdutoDigital extends Produto {

    private double tamanhoArquivoMB;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMB) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

    @Override
    public double calcularPrecoFinal() {
        if (this.tamanhoArquivoMB > 10000) {
            return getPrecoBase() + 5;
        } else if (this.tamanhoArquivoMB > 1000) {
            return getPrecoBase() + 2;
        } else {
            return getPrecoBase();
        }
    }
}



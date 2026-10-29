package exercicio01;

public class ProdutoPromocional extends Produto {

    private double porcentagemDesconto;

    public ProdutoPromocional(String nome, double precoBase, double porcentagemDesconto) {
        super(nome, precoBase);
        this.porcentagemDesconto = porcentagemDesconto;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() * (1 - (this.porcentagemDesconto/100));

    }
}


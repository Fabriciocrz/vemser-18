package exercicio03;

public class Guerreiro extends Personagem {

    private int armadura;

    public Guerreiro(String nome, int vida, int nivel, int armadura) {
        super(nome, vida, nivel);
        this.armadura = armadura;
    }

    @Override
    public void receberDano(int dano) {
        int danoReduzido = dano - this.armadura;
        if (danoReduzido < 0) {
            danoReduzido = 0;
        }
        System.out.println("Graças a armadura de " + armadura + " pontos, o dano recebido por " + getNome() + " foi de " + danoReduzido);
        super.receberDano(danoReduzido);
    }


}

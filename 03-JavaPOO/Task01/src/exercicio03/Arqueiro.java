package exercicio03;

public class Arqueiro extends Personagem {

    private int contadorAtaques;

    public Arqueiro(String nome, int vida, int nivel) {
        super(nome, vida, nivel);
    }

    @Override
    public void atacar(Personagem alvo){
        this.contadorAtaques++;
        int dano = getNivel() * 10;

        if (this.contadorAtaques % 3 == 0) {
            dano = dano * 2;
            System.out.println("Acerto criticoi");
        }

        System.out.println(getNome() +" (Arqueiro) dispara uma flecha em " + alvo.getNome() + " causando " + dano + " de dano ");
        alvo.receberDano(dano);
    }
}

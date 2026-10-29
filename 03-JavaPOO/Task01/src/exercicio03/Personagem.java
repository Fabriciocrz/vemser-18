package exercicio03;

public class Personagem {

    private String nome;
    private int vida;
    private int nivel;

    public Personagem(String nome, int vida, int nivel) {
        this.nome = nome;
        this.vida = vida;
        this.nivel = nivel;
    }

    public String getNome() {
        return nome;
    }

    public int getVida() {
        return vida;
    }

    public int getNivel() {
        return nivel;
    }

    public void receberDano (int dano) {
        this.vida -= dano;
        if (this.vida <= 0) {
            this.vida = 0;
            System.out.println(nome + " foi derrotado");

        }else {
            System.out.println(nome + " recebeu " + dano + " de dano e ficou com " + vida + " de vida ");
        }
    }

    public void atacar(Personagem alvo) {
        int dano = this.nivel * 10;
        System.out.println(nome + " atacou " + alvo.getNome() + " e causou " + dano + " de dano ");
        alvo.receberDano(dano);
    }
}

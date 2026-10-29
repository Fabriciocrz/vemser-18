package exercicio03;

public class Mago extends  Personagem {

    private int mana;

    public Mago(String nome, int vida, int nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    public int getMana() {
        return mana;
    }

    public void ataqueEspecial(Personagem alvo) {
        if (this.mana >= 30) {
            this.mana -= 30;
            int dano = getNivel() * 25;
            System.out.println(getNome() + "(O mago) usou a bola de fogo e causou " + dano + " de dano, mana restante = " + mana);
            alvo.receberDano(dano);

        } else {
            System.out.println("Mana insuficiente");
        }
    }
}

package exercicio03;

public class Main {
    public static void main(String[] args) {

        Guerreiro guerreiro = new Guerreiro("Ana Banana", 100, 3, 15);
        Mago mago = new Mago("Patolino", 80, 3, 60);
        Arqueiro arqueiro = new Arqueiro("Pafuncio", 90, 3);

        System.out.println("\n=== Rodada 1: Arqueiro ataca 3 vezes (o 3 ataque é crítico) ===");
        arqueiro.atacar(guerreiro);
        arqueiro.atacar(guerreiro);
        arqueiro.atacar(guerreiro);

        System.out.println("\n=== Rodada 2: ataques especiais do Mago ===");
        mago.ataqueEspecial(arqueiro);
        mago.ataqueEspecial(arqueiro);
        mago.ataqueEspecial(arqueiro); // sem mana

        System.out.println("\n=== Rodada 3: dano maior que a vida ===");
        guerreiro.receberDano(500); // a vida para em 0, não fica negativa

        System.out.println("\n=== Situação final ===");
        System.out.println(mago.getNome() + " ficou com: " + mago.getVida());
        System.out.println(arqueiro.getNome() + " ficou com: " + arqueiro.getVida());
        System.out.println(guerreiro.getNome() + " ficou com: " + guerreiro.getVida());

    }

}

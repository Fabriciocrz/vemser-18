export default function ReactVite() {
    return (
        <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
            <h1 className="text-3xl font-semibold">React puro com Vite</h1>
            <p className="mt-4 leading-7 text-slate-950">
                O React é uma biblioteca para criar interfaces com componentes. Sozinho, ele não cria
                projetos nem tem rotas. Nisso entra o Vite que serve para resolver a primeira parte, e o React Router que resolve a segunda.
            </p>

            <h2 className="mt-10 text-2xl font-semibold">Estrutura de um projeto</h2>
            <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-950">
                <li><strong>index.html:</strong> a única página HTML, com a div root onde o React é montado.</li>
                <li><strong>src/main.tsx:</strong> o ponto de entrada, que liga o React a essa div.</li>
                <li><strong>src/App.tsx:</strong> o componente principal.</li>
                <li><strong>vite.config.ts:</strong> a configuração do Vite.</li>
                <li><strong>package.json:</strong> as dependências e os scripts, como npm run dev.</li>
            </ul>

            <h2 className="mt-10 text-2xl font-semibold">React DOM</h2>
            <p className="mt-4 leading-7 text-slate-950">
                O React DOM é o pacote que conecta o React ao navegador. ele basicamente transforma os componentes
                em elementos HTML e com o Virtual DOM altera na página só o que mudou. No Vite,
                isso acontece no arquivo main.tsx:
            </p>

            <h2 className="mt-10 text-2xl font-semibold">React Router</h2>
            <p className="mt-4 leading-7 text-slate-950">
                O React Router define qual componente aparece em cada endereço e troca de tela sem precisar recarregar a página.
                Isso é importante em sites com várias telas, como um painel com as páginas de início, perfil e configurações.
            </p>
            <p className="mt-4 leading-7 text-slate-950">
                A versão principal atual é a 8, lançada em junho de 2026 sendo mantida pela Shopify junto com a ajuda da comunidade.
            </p>
        </main>
    );
}
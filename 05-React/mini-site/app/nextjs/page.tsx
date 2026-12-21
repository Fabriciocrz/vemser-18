export default function NextJs() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
      <h1 className="text-3xl font-semibold">Estrutura do Next.js</h1>
      <p className="mt-4 leading-7 text-slate-950">
       Next.js é um framework web full-stack de código aberto, criado pela Vercel, que adiciona roteamento, renderização no servidor e otimizações prontas para produção a aplicações baseadas em React.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">App Router</h2>
      <p className="mt-4 leading-7 text-slate-950">
        No App Router, cada pasta dentro de app vira uma parte do endereço do site. O arquivo
        page.tsx é a página daquela rota, e o layout.tsx guarda o que aparece em todas as
        páginas, como o menu e o footer.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">Pages Router</h2>
      <p className="mt-4 leading-7 text-slate-950">
        O Pages Router é o jeito antigo de criar rotas no Next, usado antes do App Router.
        Nele, as rotas ficam na pasta pages, e cada arquivo vira uma rota: pages/sobre.tsx
        vira /sobre.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">Server Components e Client Components</h2>
      <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-950">
        <li><strong>Server Component:</strong> é um componente renderizado no servidor, que chega pronto ao navegador. Serve para mostrar conteúdo e buscar dados, melhorando o desempenho.</li>
        <li><strong>Client Component:</strong> é utilizado para incluir interações na parte do cliente da sua aplicação, como as ações do usuário. Esses componentes podem ser pré-renderizados no servidor e depois “hidratados” no cliente.</li>
      </ul>
    </main>
  );
}
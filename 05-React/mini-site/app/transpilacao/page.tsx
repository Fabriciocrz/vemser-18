export default function Transpilacao() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
      <h1 className="text-3xl font-semibold">Transpilação: de TypeScript para JavaScript</h1>
      <p className="mt-4 leading-7 text-slate-950">
        O navegador só entende JavaScript. Por isso, todo código TypeScript precisa ser
        convertido em JavaScript antes de rodar. Esse processo se chama transpilação e tem como objetivo
        traduzir uma linguagem para outra de nível parecido.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">Como ocorre a transpilação?</h2>
      <ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-slate-950">
        <li>Análise léxica e sintática: o compilador inicia analisando o código-fonte
        TypeScript para identificar tokens, como palavras-chave, operadores,
        identificadores e símbolos. </li>

        <li>Verificação de tipos: o compilador realiza a
        verificação de tipos para garantir que todas as variáveis e expressões sejam
        usadas de acordo com as regras de tipagem do TypeScript.</li>

        <li>Geração de código intermediário: o compilador cria um código intermediário que
        representa o código-fonte TypeScript.</li>

        <li>Transpilação: o compilador gera código JavaScript equivalente ao código
        TypeScript, aplicando as regras de transpilação necessárias, como a
        eliminação de tipos e outras características específicas do TypeScript. </li>

        <li>Saída: o código JavaScript gerado é escrito em um ou mais arquivos de saída,
        de acordo com as configurações do compilador.</li>
      </ol>
    </main>
  );
}
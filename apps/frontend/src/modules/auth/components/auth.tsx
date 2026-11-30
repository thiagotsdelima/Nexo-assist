import Image from "next/image";

export default function AuthComponent() {
  return (
    <div className="min-h-screen flex md:flex-row">
      <div className="flex-1 flex-col bg-primary font-schibsted pl-[64px]">
        <header className="flex flex-start items-center mt-[40px] gap-2.5 w-full h-[150px]">
          <Image src="/logo.svg" alt="logo" width={24} height={24} />
          <h3 className="font-bold text-[17px] text-white w-[150px]">
            Nexo Assist
          </h3>
        </header>
        <main className="mt-[117px]">
          <p className="text-secondary text-[14px] font-medium">
            Serviço desk TI da Nexo
          </p>
          <h1>Seu Problema de TI, resolvido em uma conversa.</h1>
          <p>
            Descreva o que estar acontecendo. O assistente onsulta seu chamado,
            usca na central de ajuda e chama um analista quando precisa
          </p>
          <Image
            src="/dashboard.png"
            alt="imagem descricao do que o website faz"
            width={500}
            height={300}
          />
        </main>
        <footer>
          <div>8 s</div>
          <div>72%</div>
          <div>6</div>
        </footer>
      </div>
      <div className="w-full md:w-200 md:shrink-0 flex items-start lg:items-center justify-center"></div>
    </div>
  );
}

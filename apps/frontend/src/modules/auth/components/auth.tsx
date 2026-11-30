import Image from "next/image";

export default function AuthComponent() {
  return (
    <div className="min-h-screen flex">
      <div className="flex-1 flex-col bg-primary font-schibsted pl-[64px]">
        <header className="flex flex-star items-end gap-2.5 w-full mt-[40px]">
          <Image src="/logo.svg" alt="logo" width={24} height={24} />
          <h3 className="font-bold text-[17px] text-white w-[150px]">
            Nexo Assist
          </h3>
        </header>
        <main className="mt-[117px]">
          <p className="text-secondary text-[14px] font-medium">
            Serviço desk TI da Nexo
          </p>
          <h1 className="mt-[18px] text-[54px] text-white font-news font-regular w-[800px] leading-[1.1] tracking-[-1.2px]">
            Seu Problema de TI, resolvido em uma conversa.
          </h1>
          <p className="text-secondary w-[520px] mt-[18px]">
            Descreva o que estar acontecendo. O assistente onsulta seu chamado,
            usca na central de ajuda e chama um analista quando precisa
          </p>
          <Image
            src="/dashboard.png"
            alt="imagem descricao do que o website faz"
            width={800}
            height={440}
            className="mt-16 ml-14"
          />
        </main>
        <footer className="text-white">
          <div>8 s</div>
          <div>72%</div>
          <div>6</div>
        </footer>
      </div>
      <div className="w-full md:w-200 md:shrink-0 flex items-start lg:items-center justify-center"></div>
    </div>
  );
}

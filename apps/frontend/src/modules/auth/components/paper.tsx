import Image from "next/image";

export default function Paper() {
  return (
    <>
      <p className="text-secondary text-[14px] font-medium">
        Serviço desk TI da Nexo
      </p>
      <h1 className="mt-4.5 text-[54px] text-white font-news font-regular w-200 leading-[1.1] tracking-[-1.2px]">
        Seu Problema de TI, resolvido em uma conversa.
      </h1>
      <p className="text-secondary w-130 mt-4.5">
        Descreva o que estar acontecendo. O assistente onsulta seu chamado, usca
        na central de ajuda e chama um analista quando precisa
      </p>
      <Image
        src="/dashboard.png"
        alt="imagem descricao do que o website faz"
        width={800}
        height={440}
        className="mt-16 ml-14"
      />
    </>
  );
}

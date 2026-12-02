import Image from "next/image";

export default function LogoAuth() {
  return (
    <>
      <Image src="/logo.svg" alt="logo" width={24} height={24} />
      <h3 className="font-bold text-[17px] text-white w-37.5">Nexo Assist</h3>
    </>
  );
}

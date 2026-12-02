import { Separator } from "@/components/ui/separator";

export default function Info() {
  return (
    <>
      <Separator className="bg-secondary" />
      <div className="flex w-full justify-between gap-6">
        <div>
          <text className=" text-[34px] font-news font-regular">8 s</text>
          <p className="text-secondary">primeira resposta em média</p>
        </div>
        <Separator orientation="vertical" className="h-20 bg-secondary" />
        <div className="flex-1">
          <text className="text-[34px] font-news font-regular">72%</text>
          <p className="text-secondary">esolvido sem fila</p>
        </div>
        <Separator orientation="vertical" className="h-20 bg-secondary" />
        <div className="flex-1">
          <div className="flex flex-1 items-center">
            <text className="text-[34px] font-news font-regular">6</text>
            <span className="w-2 h-2 rounded-full bg-success inline-block ml-2" />
          </div>
          <p className="text-secondary">analista online agora</p>
        </div>
      </div>
    </>
  );
}

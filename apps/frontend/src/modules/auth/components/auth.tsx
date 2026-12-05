import Link from "next/link";
import Info from "./info";
import LogoAuth from "./logoAuth";
import Paper from "./paper";
import { Field, FieldLabel, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function Auth() {
  return (
    <div className="min-h-screen flex">
      <div className="flex-1 flex-col bg-primary font-schibsted pl-16">
        <header className="flex flex-star items-end gap-2.5 w-full mt-10">
          <LogoAuth />
        </header>
        <main className="mt-29.25">
          <Paper />
        </main>
        <footer className="text-white w-200 flex flex-col gap-6 mt-28 ml-20">
          <Info />
        </footer>
      </div>
      <div className="w-full md:w-200">
        <header className="text-end mt-10 mr-14">
          <text className="font-regular text-[14px] text-secondary">
            Problemas para entrar?
            <Link
              href="#"
              className="font-semibold text-[14px] text-link ml-1.5"
            >
              Lique no ramal 4000
            </Link>
          </text>
        </header>
        <main className="mt-45 w-132 m-auto mr-14">
          <h2 className="font-news font-regular text-[40px]">Entrar</h2>
          <p className="mt-0.5 font-regular text-[15.5px] text-secondary">
            Use seu e-mail corporativo e a senha da rede Nexo
          </p>
          <Field className="mt-7 font-medium text-[13.5px] text-primary">
            <FieldLabel htmlFor="email">E-mail corporativo</FieldLabel>
            <Input
              className="max-w-95 min-h-11"
              id="email"
              type="email"
              placeholder="ana.souza@nexo.com.br"
            />
          </Field>
          <Field className="mt-4.5 max-w-95">
            <span className="flex flex-1 justify-between">
              <FieldLabel
                htmlFor="password"
                className="text-primary text-[13.5px] font-medium"
              >
                Senha
              </FieldLabel>
              <FieldLabel
                htmlFor="password"
                className="font-medium text-[13.5px] text-link"
              >
                <Link href="#">Esqueci minha senha</Link>
              </FieldLabel>
            </span>
            <Input
              className="min-h-11"
              id="password"
              type="password"
              placeholder="Minha Senha"
            />
          </Field>
          <FieldGroup className="max-w-sm mt-4.5">
            <Field orientation="horizontal">
              <Checkbox id="terms-checkbox" name="terms-checkbox" />
              <Label htmlFor="terms-checkbox">
                Manter conectado neste computador
              </Label>
            </Field>
          </FieldGroup>
          <Button
            className="w-full min-h-11 mt-7 max-w-95 bg-link hover:bg-link/90 text-[15.5px] font-bold cursor-pointer"
            variant="default"
          >
            Entra
          </Button>
          <Separator className="bg-separator mt-7 max-w-95" />
        </main>
        <footer className="flex flex-1 items-center justify-around mt-70 m-auto font-regular text-[12.5px] text-muted">
          <text>2026 Nexo - Service desk de TI</text>
          <text>Privacidade e uso de dados</text>
        </footer>
      </div>
    </div>
  );
}

import { Field, FieldLabel, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { useAuth } from "../data/auth.context";
import { useState } from "react";
import { AuthUser } from "../data/auth.types";

type LoginFormProps = {
  /** Chamado com o usuário autenticado; quem decide o destino é a página. */
  onSuccess: (user: AuthUser) => void;
  defaultEmail?: string;
};

export default function AuthForm({
  onSuccess,
  defaultEmail = "",
}: LoginFormProps) {
  const { signIn } = useAuth();
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: v.resolver(loginSchema),
    defaultValues: { email: defaultEmail, password: "" },
  });

  const onSubmit = async (data: LoginFormData) => {
    setApiError(null);

    try {
      const user = await signIn(data.email, data.password);
      onSuccess(user);
    } catch (error) {
      setApiError(
        error instanceof Error && error.message
          ? error.message
          : FALLBACK_ERROR_MESSAGE,
      );
    }
  };

  return (
    <>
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
    </>
  );
}

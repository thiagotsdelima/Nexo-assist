"use client";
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
import { useForm } from "react-hook-form";
import { FormErrorMessage } from "@/components/ui/form-error-message";

export type LoginFormData = {
  email: string;
  password: string;
};

const FALLBACK_ERROR_MESSAGE = "Não foi possível entrar. Tente novamente.";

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
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className="font-news font-regular text-[40px]">Entrar</h2>
      <p className="mt-0.5 font-regular text-[15.5px] text-secondary">
        Use seu e-mail corporativo e a senha da rede Nexo
      </p>
      <Field className="mt-7 font-medium text-[13.5px] text-primary">
        <FieldLabel htmlFor="email">E-mail corporativo</FieldLabel>
        <Input
          disabled={isSubmitting}
          className="max-w-95 min-h-11"
          id="email"
          type="email"
          placeholder="ana.souza@nexo.com.br"
          aria-invalid={errors.email ? true : undefined}
          {...register("email")}
        />
        {errors.email?.message ? (
          <FormErrorMessage className="mt-1.5">
            {errors.email.message.toString()}
          </FormErrorMessage>
        ) : null}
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
          autoComplete="current-password"
          id="password"
          type="password"
          placeholder="••••••••"
          aria-invalid={errors.password ? true : undefined}
          disabled={isSubmitting}
          {...register("password")}
        />
        {errors.password?.message ? (
          <FormErrorMessage className="mt-1.5">
            {errors.password.message.toString()}
          </FormErrorMessage>
        ) : null}
      </Field>
      <FieldGroup className="max-w-sm mt-4.5">
        <Field orientation="horizontal">
          <Checkbox id="terms-checkbox" name="terms-checkbox" />
          <Label htmlFor="terms-checkbox">
            Manter conectado neste computador
          </Label>
        </Field>
      </FieldGroup>
      {apiError ? (
        <FormErrorMessage size="sm">{apiError}</FormErrorMessage>
      ) : null}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full min-h-11 mt-7 max-w-95 bg-link hover:bg-link/90 text-[15.5px] font-bold cursor-pointer"
        variant="default"
      >
        Entra
      </Button>
      <Separator className="bg-separator mt-7 max-w-95" />
    </form>
  );
}

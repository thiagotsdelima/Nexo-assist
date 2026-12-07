import Info from "./info";
import LogoAuth from "./logo-auth";
import Paper from "./paper";
import HeardForm from "./heard-form";
import AuthForm from "./auth-form";
import FooterForm from "./footer-form";
import { AuthUser } from "../data";

type AuthFormProps = {
  // defaultMode?: AuthMode;
  /** Chamado nas duas abas com o usuário autenticado e o modo que o produziu. */
  onSignedIn: (user: AuthUser /**, mode: AuthMode*/) => void;
};

export default function Auth({
  // defaultMode = "login",
  onSignedIn,
}: AuthFormProps) {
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
          <HeardForm />
        </header>
        <main className="mt-45 w-132 m-auto mr-14">
          <AuthForm onSuccess={(user) => onSignedIn(user)} />
        </main>
        <footer className="flex flex-1 items-center justify-around mt-70 m-auto font-regular text-[12.5px] text-muted">
          <FooterForm />
        </footer>
      </div>
    </div>
  );
}

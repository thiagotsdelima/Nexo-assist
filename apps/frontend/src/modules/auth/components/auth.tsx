import Info from "./info";
import LogoAuth from "./logoAuth";
import Paper from "./paper";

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
      <div className="w-full md:w-200 md:shrink-0 flex items-start lg:items-center justify-center"></div>
    </div>
  );
}

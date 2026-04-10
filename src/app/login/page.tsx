import LoginForm from "./ui";

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md">
      <div className="rounded-2xl border border-[#222] bg-surface-1 p-6 shadow-glow">
        <div className="text-xs font-medium tracking-[0.24em] text-white/50">ADMIN ACCESS</div>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">Login</h1>
        <p className="mt-1 text-sm text-white/65">Secure panel for managing client leads.</p>
        <div className="mt-5">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}


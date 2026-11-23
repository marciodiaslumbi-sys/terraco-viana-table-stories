import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { LockKeyhole, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [
    { title: "Acesso do proprietário — Restaurante Terraço" },
    { name: "description", content: "Acesso privado do proprietário do Restaurante Terraço para gerir os pedidos de reserva." },
    { property: "og:title", content: "Acesso privado — Restaurante Terraço" },
    { property: "og:description", content: "Área reservada ao proprietário autorizado." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: OwnerAuth,
});

function OwnerAuth() {
  const navigate = useNavigate();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    void supabase.auth.getUser().then(({ data }) => {
      if (active && data.user) void navigate({ to: "/proprietario", replace: true });
    });
    return () => { active = false; };
  }, [navigate]);
  async function signIn(provider: "google" | "lovable") {
    setPending(true); setError("");
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/auth` });
      if (result.error) throw result.error;
      if (result.redirected) return;
      const { data, error: authError } = await supabase.auth.getUser();
      if (authError || !data.user) throw new Error("Não foi possível concluir o acesso. Tente novamente.");
      await navigate({ to: "/proprietario", replace: true });
    } catch { setError("Não foi possível entrar. Tente novamente."); }
    finally { setPending(false); }
  }
  return <section className="mx-auto max-w-lg px-6 pb-20 pt-36 md:pt-44">
    <LockKeyhole className="h-8 w-8 text-primary" />
    <p className="eyebrow mt-6">Restaurante Terraço</p>
    <h1 className="mt-4 text-5xl">Acesso do proprietário</h1>
    <p className="mt-5 text-muted-foreground">Área privada. Apenas contas autorizadas podem consultar os dados dos clientes.</p>
    <div className="mt-8 flex flex-col gap-3">
      <Button variant="gold" size="xl" disabled={pending} onClick={() => signIn("google")}>{pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Entrar com Google</Button>
      <Button variant="goldOutline" size="xl" disabled={pending} onClick={() => signIn("lovable")}>Entrar com Lovable</Button>
    </div>
    {error ? <p role="alert" className="mt-5 text-sm text-destructive">{error}</p> : null}
    <p className="mt-6 text-sm text-muted-foreground">Entrar não atribui autorização de proprietário.</p>
    <Button asChild variant="link" className="mt-6 px-0"><Link to="/">Voltar ao site</Link></Button>
  </section>;
}
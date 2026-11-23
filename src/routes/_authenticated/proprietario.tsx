import { Suspense, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ChevronLeft, ChevronRight, LogOut, RefreshCw, LockKeyhole, CalendarDays, Search, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { supabase } from "@/integrations/supabase/client";
import { ownerReservationsOptions } from "@/lib/owner-reservations-query";
import { initialOwnerFilter, reservationStatuses, statusSchema, type OwnerFilter, type ReservationStatus } from "@/lib/owner-reservations";
import { updateOwnerReservation } from "@/lib/owner-reservations.functions";
import { formatDatePt } from "@/lib/whatsapp";

export const Route = createFileRoute("/_authenticated/proprietario")({
  head: () => ({ meta: [
    { title: "Pedidos de reserva — Proprietário | Restaurante Terraço" },
    { name: "description", content: "Consulta e gestão privada dos pedidos de reserva do Restaurante Terraço." },
    { property: "og:title", content: "Reservas privadas — Restaurante Terraço" },
    { property: "og:description", content: "Gestão reservada ao proprietário autorizado." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(ownerReservationsOptions(initialOwnerFilter)),
  pendingComponent: () => <p role="status" className="px-6 pb-20 pt-40 text-center text-muted-foreground">A carregar os pedidos…</p>,
  component: OwnerPage,
});

function OwnerPage() {
  const [filter, setFilter] = useState<OwnerFilter>(initialOwnerFilter);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [leaving, setLeaving] = useState(false);
  async function signOut() {
    setLeaving(true);
    try {
      await queryClient.cancelQueries(); queryClient.clear();
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      await navigate({ to: "/auth", replace: true });
    } catch { toast.error("Não foi possível terminar a sessão. Tente novamente."); setLeaving(false); }
  }
  return <section className="mx-auto max-w-6xl px-6 pb-20 pt-32">
    <div className="flex flex-wrap items-end justify-between gap-5 border-b border-border pb-8">
      <div><p className="eyebrow">Área privada · Terraço</p><h1 className="mt-3 text-4xl md:text-5xl">Pedidos de reserva</h1></div>
      <div className="flex gap-2">
        <Button variant="goldOutline" size="icon" aria-label="Atualizar pedidos" title="Atualizar pedidos" onClick={() => queryClient.invalidateQueries({ queryKey: ["owner-reservations"] })}><RefreshCw className="h-4 w-4" /></Button>
        <Button variant="outline" onClick={signOut} disabled={leaving}><LogOut className="h-4 w-4" /> Sair</Button>
      </div>
    </div>
    <form className="grid gap-4 border-b border-border py-6 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_2fr]" onSubmit={(e) => { e.preventDefault(); setFilter((f) => ({ ...f, search, page: 0 })); }}>
      <div><Label htmlFor="owner-status">Estado</Label><Select value={filter.status} onValueChange={(value) => { if (value === "todas" || statusSchema.safeParse(value).success) setFilter((f) => ({ ...f, status: value as OwnerFilter["status"], page: 0 })); }}><SelectTrigger id="owner-status" className="mt-2 w-full"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="todas">Todos os estados</SelectItem>{Object.entries(reservationStatuses).map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent></Select></div>
      <div><Label htmlFor="owner-date">Data da reserva</Label><Input id="owner-date" type="date" value={filter.date} onChange={(e) => setFilter((f) => ({ ...f, date: e.target.value, page: 0 }))} className="mt-2 [color-scheme:dark]" /></div>
      <div><Label htmlFor="owner-search">Nome ou telefone</Label><div className="mt-2 flex gap-2"><Input id="owner-search" value={search} onChange={(e) => setSearch(e.target.value)} maxLength={100} /><Button type="submit" variant="goldOutline" size="icon" aria-label="Pesquisar pedidos" title="Pesquisar pedidos"><Search className="h-4 w-4" /></Button></div></div>
    </form>
    <Suspense fallback={<p role="status" className="py-12 text-center text-muted-foreground">A carregar…</p>}>
      <ReservationList filter={filter} setPage={(page) => setFilter((f) => ({ ...f, page }))} />
    </Suspense>
  </section>;
}

function ReservationList({ filter, setPage }: { filter: OwnerFilter; setPage: (page: number) => void }) {
  const { data, isFetching } = useSuspenseQuery(ownerReservationsOptions(filter));
  const update = useServerFn(updateOwnerReservation);
  const queryClient = useQueryClient();
  const [change, setChange] = useState<{ id: string; name: string; status: ReservationStatus; previousStatus: ReservationStatus } | null>(null);
  const [saving, setSaving] = useState(false);
  async function save() {
    if (!change) return;
    setSaving(true);
    try {
      await update({ data: { id: change.id, status: change.status, previousStatus: change.previousStatus } });
      await queryClient.invalidateQueries({ queryKey: ["owner-reservations"] });
      toast.success("Estado guardado. O cliente não foi notificado automaticamente.");
      setChange(null);
    } catch (error) { toast.error(error instanceof Error ? error.message : "Não foi possível guardar."); }
    finally { setSaving(false); }
  }
  if (!data.authorized) return <div className="py-16 text-center"><LockKeyhole className="mx-auto h-8 w-8 text-primary" /><h2 className="mt-5 text-3xl">Conta sem autorização</h2><p className="mx-auto mt-3 max-w-md text-muted-foreground">O acesso aos pedidos está reservado ao proprietário. Esta conta ainda não recebeu autorização.</p></div>;
  return <>
    <div className="flex items-center justify-between py-6 text-sm text-muted-foreground"><p>{data.count} {data.count === 1 ? "pedido" : "pedidos"}</p>{isFetching ? <Loader2 className="h-4 w-4 animate-spin" aria-label="A atualizar" /> : null}</div>
    {data.requests.length === 0 ? <div className="border-y border-dashed border-border py-14 text-center"><CalendarDays className="mx-auto h-8 w-8 text-primary/60" /><h2 className="mt-5 text-3xl">Nenhum pedido encontrado</h2><p className="mt-3 text-muted-foreground">Não existem reservas para estes filtros.</p></div> : <div className="divide-y divide-border">
      {data.requests.map((r) => {
        const parsed = statusSchema.safeParse(r.status);
        const status = parsed.success ? parsed.data : "pendente";
        return <article key={r.id} className="grid gap-6 py-8 md:grid-cols-[minmax(0,1fr)_13rem]">
          <div className="min-w-0"><div className="flex flex-wrap items-baseline gap-x-5 gap-y-2"><h2 className="break-words text-3xl">{r.name}</h2><a className="text-sm text-primary underline-offset-4 hover:underline" href={`tel:${r.phone.replace(/[^+\d]/g, "")}`}>{r.phone}</a></div>
            <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-4 text-sm"><div><dt className="text-muted-foreground">Data</dt><dd className="mt-1">{formatDatePt(r.reservation_date)}</dd></div><div><dt className="text-muted-foreground">Hora</dt><dd className="mt-1">{r.reservation_time}</dd></div><div><dt className="text-muted-foreground">Pessoas</dt><dd className="mt-1">{r.guests}</dd></div><div><dt className="text-muted-foreground">Recebido</dt><dd className="mt-1">{new Intl.DateTimeFormat("pt-PT", { dateStyle: "short", timeStyle: "short", timeZone: "Africa/Luanda" }).format(new Date(r.created_at))}</dd></div></dl>
            {r.notes ? <div className="mt-5"><p className="text-xs text-muted-foreground">Observações</p><p className="mt-1 whitespace-pre-wrap break-words text-sm">{r.notes}</p></div> : null}
          </div>
          <div><Label htmlFor={`status-${r.id}`}>Estado do pedido</Label><Select value={status} onValueChange={(value) => { const result = statusSchema.safeParse(value); if (result.success && result.data !== status) setChange({ id: r.id, name: r.name, status: result.data, previousStatus: status }); }}><SelectTrigger id={`status-${r.id}`} className="mt-2 w-full border-primary/40"><SelectValue /></SelectTrigger><SelectContent>{Object.entries(reservationStatuses).map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent></Select><p className="mt-3 text-xs text-muted-foreground">Contacte o cliente para comunicar qualquer alteração.</p></div>
        </article>;
      })}
    </div>}
    <div className="mt-8 flex items-center justify-between border-t border-border pt-6"><p className="text-sm text-muted-foreground">Página {filter.page + 1} de {Math.max(1, Math.ceil(data.count / 25))}</p><div className="flex gap-2"><Button variant="outline" size="icon" title="Página anterior" aria-label="Página anterior" disabled={filter.page === 0} onClick={() => setPage(filter.page - 1)}><ChevronLeft className="h-4 w-4" /></Button><Button variant="outline" size="icon" title="Página seguinte" aria-label="Página seguinte" disabled={(filter.page + 1) * 25 >= data.count} onClick={() => setPage(filter.page + 1)}><ChevronRight className="h-4 w-4" /></Button></div></div>
    <AlertDialog open={change !== null} onOpenChange={(open) => { if (!open && !saving) setChange(null); }}><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Alterar estado do pedido?</AlertDialogTitle><AlertDialogDescription>{change?.name}: {change ? reservationStatuses[change.status] : ""}. Esta alteração fica guardada apenas na área privada; não envia uma mensagem ao cliente.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel disabled={saving}>Cancelar</AlertDialogCancel><AlertDialogAction disabled={saving} onClick={(e) => { e.preventDefault(); void save(); }}>{saving ? "A guardar…" : "Guardar estado"}</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
  </>;
}
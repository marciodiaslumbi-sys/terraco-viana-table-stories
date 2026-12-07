import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Minus, Plus, ShoppingBag, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useCart } from "@/hooks/use-cart";
import { cartTotal, formatKz, orderMessage, orderSchema } from "@/lib/orders";
import { submitOrder } from "@/lib/orders.functions";
import { whatsappUrl } from "@/lib/whatsapp";

type Method = { key: string; name: string; instructions: string; details: string };

export function CartButton() {
  const { lines, setOpen } = useCart();
  const n = lines.reduce((s, l) => s + l.qty, 0);
  if (n === 0) return null;
  return <Button variant="gold" className="fixed bottom-20 right-4 z-40 rounded-full shadow-lg md:bottom-24" onClick={() => setOpen(true)} aria-label={`Abrir carrinho, ${n} produtos`}>
    <ShoppingBag className="h-4 w-4" /> Carrinho ({n}) · {formatKz(cartTotal(lines))}
  </Button>;
}

export function CartSheet({ methods }: { methods: Method[] }) {
  const { lines, setQty, clear, open, setOpen } = useCart();
  const submit = useServerFn(submitOrder);
  const [step, setStep] = useState<"cart" | "form" | "review" | "done">("cart");
  const [f, setF] = useState({ name: "", phone: "", mode: "levantamento" as "levantamento" | "entrega", address: "", notes: "", paymentMethod: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<{ id: string; msg: string } | null>(null);
  const total = cartTotal(lines);
  const payName = methods.find((m) => m.key === f.paymentMethod)?.name;
  const input = { ...f, paymentMethod: f.paymentMethod || undefined, items: lines.map((l) => ({ id: l.id, qty: l.qty })) };

  function review() {
    const r = orderSchema.safeParse(input);
    if (!r.success) { setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message]))); return; }
    setErrors({}); setStep("review");
  }
  async function send() {
    setSending(true);
    try {
      const res = await submit({ data: input });
      const msg = orderMessage({ ...f, payment: payName }, res.lines, res.id);
      setDone({ id: res.id, msg }); clear(); setStep("done");
    } catch (e) { toast.error(e instanceof Error ? e.message : "Não foi possível enviar."); }
    finally { setSending(false); }
  }
  function close(o: boolean) { setOpen(o); if (!o && step === "done") { setStep("cart"); setDone(null); } }

  return <Sheet open={open} onOpenChange={close}>
    <SheetContent className="w-full overflow-y-auto sm:max-w-md">
      <SheetHeader><SheetTitle className="font-display text-3xl">A sua encomenda</SheetTitle>
        <SheetDescription>A encomenda só fica confirmada depois de o restaurante a aceitar.</SheetDescription></SheetHeader>
      <div className="space-y-5 px-4 pb-8">
        {step === "done" && done ? <div className="space-y-4 rounded-lg border border-primary/40 p-5">
          <p className="font-display text-2xl">Encomenda registada</p>
          <p className="text-sm text-muted-foreground">Referência {done.id.slice(0, 8)}. Estado: <strong>pendente</strong> — aguarda confirmação do restaurante. Envie também pelo WhatsApp para acelerar a resposta.</p>
          <Button asChild variant="whatsapp" className="w-full"><a href={whatsappUrl(done.msg)} target="_blank" rel="noopener noreferrer">Enviar pelo WhatsApp</a></Button>
        </div> : lines.length === 0 ? <p className="text-muted-foreground">O carrinho está vazio.</p> : <>
          <ul className="space-y-3">{lines.map((l) => <li key={l.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border pb-3">
            <div className="min-w-0"><p className="truncate">{l.name}</p><p className="text-xs text-muted-foreground">{formatKz(l.price)} · {formatKz(l.price * l.qty)}</p></div>
            {step === "cart" ? <div className="flex shrink-0 items-center gap-1">
              <Button size="icon" variant="outline" className="h-8 w-8" aria-label="Menos" onClick={() => setQty(l.id, l.qty - 1)}>{l.qty === 1 ? <Trash2 className="h-3 w-3" /> : <Minus className="h-3 w-3" />}</Button>
              <span className="w-6 text-center text-sm">{l.qty}</span>
              <Button size="icon" variant="outline" className="h-8 w-8" aria-label="Mais" onClick={() => setQty(l.id, l.qty + 1)}><Plus className="h-3 w-3" /></Button>
            </div> : <span className="text-sm">× {l.qty}</span>}
          </li>)}</ul>
          <p className="flex justify-between font-display text-2xl"><span>Total</span><span className="text-primary">{formatKz(total)}</span></p>
          {step === "cart" ? <Button variant="gold" className="w-full" onClick={() => setStep("form")}>Continuar</Button> : null}
          {step === "form" ? <div className="space-y-4">
            <Field id="o-name" label="Nome" error={errors["name"]}><Input id="o-name" value={f.name} maxLength={80} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
            <Field id="o-phone" label="Telefone" error={errors["phone"]}><Input id="o-phone" type="tel" inputMode="tel" value={f.phone} maxLength={20} onChange={(e) => setF({ ...f, phone: e.target.value })} /></Field>
            <div className="grid grid-cols-2 gap-2">{(["levantamento", "entrega"] as const).map((m) => <Button key={m} type="button" variant={f.mode === m ? "gold" : "outline"} onClick={() => setF({ ...f, mode: m })}>{m === "entrega" ? "Entrega" : "Levantamento"}</Button>)}</div>
            {f.mode === "entrega" ? <Field id="o-addr" label="Morada de entrega" error={errors["address"]}><Input id="o-addr" value={f.address} maxLength={200} onChange={(e) => setF({ ...f, address: e.target.value })} /><p className="mt-1 text-xs text-muted-foreground">Zona e custo de entrega a confirmar pelo restaurante.</p></Field> : null}
            {methods.length > 0 ? <div><Label>Forma de pagamento</Label><div className="mt-2 grid gap-2">{methods.map((m) => <Button key={m.key} type="button" variant={f.paymentMethod === m.key ? "gold" : "outline"} className="justify-start" onClick={() => setF({ ...f, paymentMethod: m.key })}>{m.name}</Button>)}</div>
              {payName ? <p className="mt-2 whitespace-pre-line text-xs text-muted-foreground">{methods.find((m) => m.key === f.paymentMethod)?.instructions}</p> : null}</div> : <p className="text-xs text-muted-foreground">Formas de pagamento a combinar com o restaurante.</p>}
            <Field id="o-notes" label="Observações (opcional)"><Textarea id="o-notes" value={f.notes} maxLength={500} onChange={(e) => setF({ ...f, notes: e.target.value })} /></Field>
            <div className="flex gap-2"><Button variant="outline" onClick={() => setStep("cart")}>Voltar</Button><Button variant="gold" className="flex-1" onClick={review}>Rever encomenda</Button></div>
          </div> : null}
          {step === "review" ? <div className="space-y-3 text-sm">
            <p><strong>{f.name}</strong> · {f.phone}</p>
            <p>{f.mode === "entrega" ? `Entrega: ${f.address}` : "Levantamento no restaurante"}</p>
            {payName ? <p>Pagamento: {payName} (não é cobrado online)</p> : null}
            {f.notes ? <p>Obs.: {f.notes}</p> : null}
            <div className="flex gap-2"><Button variant="outline" onClick={() => setStep("form")}>Editar</Button><Button variant="gold" className="flex-1" disabled={sending} onClick={send}>{sending ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Confirmar e enviar</Button></div>
          </div> : null}
        </>}
      </div>
    </SheetContent>
  </Sheet>;
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string | undefined; children: React.ReactNode }) {
  return <div><Label htmlFor={id}>{label}</Label><div className="mt-2">{children}</div>{error ? <p className="mt-1 text-xs text-destructive">{error}</p> : null}</div>;
}

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CartLine } from "@/lib/orders";

type Cart = { lines: CartLine[]; add: (l: Omit<CartLine, "qty">) => void; setQty: (id: string, qty: number) => void; clear: () => void; open: boolean; setOpen: (o: boolean) => void };
const Ctx = createContext<Cart | null>(null);
const KEY = "terraco-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  useEffect(() => { try { const v = JSON.parse(localStorage.getItem(KEY) ?? "[]"); if (Array.isArray(v)) setLines(v); } catch { /* ignore */ } }, []);
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(lines)); }, [lines]);
  const value = useMemo<Cart>(() => ({
    lines, open, setOpen,
    add: (l) => setLines((ls) => ls.some((x) => x.id === l.id) ? ls.map((x) => x.id === l.id ? { ...x, qty: Math.min(50, x.qty + 1) } : x) : [...ls, { ...l, qty: 1 }]),
    setQty: (id, qty) => setLines((ls) => qty <= 0 ? ls.filter((x) => x.id !== id) : ls.map((x) => x.id === id ? { ...x, qty: Math.min(50, qty) } : x)),
    clear: () => setLines([]),
  }), [lines, open]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export function useCart() { const c = useContext(Ctx); if (!c) throw new Error("CartProvider em falta"); return c; }

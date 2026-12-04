import pBife from "@/assets/fotos/prato-portugues-bife.webp.asset.json";
import pBacalhau from "@/assets/fotos/prato-portugues-bacalhau.webp.asset.json";
import aFunje from "@/assets/fotos/prato-angolano-funje.webp.asset.json";
import aPeixe from "@/assets/fotos/prato-angolano-peixe.webp.asset.json";
import churrascoG from "@/assets/fotos/churrasco-grelhados.webp.asset.json";
import hamburguer from "@/assets/fotos/hamburguer.webp.asset.json";
import bSidra from "@/assets/fotos/bebida-sidra.webp.asset.json";
import bBatidos from "@/assets/fotos/bebidas-batidos.webp.asset.json";
import bSumo from "@/assets/fotos/bebidas-sumo.webp.asset.json";
import bLicor from "@/assets/fotos/bebida-licor.webp.asset.json";
import fachadaNoite from "@/assets/fotos/fachada-noite.webp.asset.json";
import fachadaDia from "@/assets/fotos/fachada-dia.webp.asset.json";
import buffetPratos from "@/assets/fotos/buffet-pratos.webp.asset.json";
import buffetQuentes from "@/assets/fotos/buffet-quentes.webp.asset.json";
import ilhaBuffet from "@/assets/fotos/ilha-buffet.webp.asset.json";
import frutaLaranja from "@/assets/fotos/fruta-laranja.webp.asset.json";
import vitrineSobremesas from "@/assets/fotos/vitrine-sobremesas.webp.asset.json";
import salaRefeicoes from "@/assets/fotos/sala-refeicoes.webp.asset.json";

/**
 * Conteúdo editável do site do Restaurante Terraço.
 * Altere textos, contactos, pratos e imagens aqui — todas as páginas leem deste ficheiro.
 * Campos com `confirmed: false` mostram a etiqueta "a confirmar" no site.
 */
// Apenas URLs de fotografias reais oficiais e autorizadas. Sem fotografia: null.
export const images: Record<"hero" | "angolano" | "portugues" | "churrasco" | "buffet" | "sobremesa" | "bebidas" | "interior" | "eventos" | "cozinha", string | null> = {
  // Fotografias reais do Restaurante Terraço fornecidas pelo responsável do projeto.
  hero: fachadaNoite.url, angolano: aFunje.url, portugues: pBacalhau.url, churrasco: churrascoG.url, buffet: buffetPratos.url,
  sobremesa: vitrineSobremesas.url, bebidas: bBatidos.url, interior: salaRefeicoes.url, eventos: null, cozinha: fachadaDia.url,
};

export const restaurant = {
  name: "Restaurante Terraço",
  shortName: "Terraço",
  tagline: "Sabores com alma, servidos com elegância.",
  intro:
    "Restaurante Terraço, em Viana, Luanda. Consulte as informações disponíveis e envie o seu pedido de reserva.",
  address: {
    street: "Rua Monsenhor Mendes das Neves, n.º 25",
    confirmed: false,
    area: "Viana",
    city: "Luanda",
    country: "Angola",
  },
  phone: { display: "+244 923 313 703", tel: "+244923313703", confirmed: true },
  // Número usado nos botões de WhatsApp (só dígitos, com indicativo).
  whatsapp: { number: "244923313703", confirmed: true },
  hours: { display: "07h00 – 23h30", open: "07:00", close: "23:30", confirmed: false },
  mapsUrl: "https://maps.app.goo.gl/Aq57hacBgpEmeCbe7",
  // Mapa centrado na morada (sem nome do restaurante, para não marcar outro "Terraço"), zoom de rua.
  mapEmbedUrl:
    "https://www.google.com/maps?q=Rua%20Monsenhor%20Mendes%20das%20Neves%2025%2C%20Viana%2C%20Luanda%2C%20Angola&z=16&output=embed",
} as const;

export const fullAddress = `${restaurant.address.street}, ${restaurant.address.area}, ${restaurant.address.city}, ${restaurant.address.country}`;

export const about = {
  provisional: true,
  title: "Restaurante Terraço, em Viana",
  paragraphs: [
    "O Restaurante Terraço está localizado em Viana, Luanda, Angola.",
    "A história, o conceito gastronómico e as características do espaço aguardam confirmação pelo proprietário.",
    "A carta com pratos e preços será acrescentada após confirmação do restaurante.",
  ],
  pillars: [
    { title: "Identidade gastronómica", text: "Informação a confirmar pelo restaurante." },
    { title: "O espaço", text: "Apresentação e fotografias oficiais a adicionar." },
    { title: "A experiência", text: "Serviços e características a confirmar." },
  ],
};

export type MenuItem = {
  name: string;
  description: string;
  /** Preço em texto, ex.: "8 500 Kz". Deixe vazio se não estiver confirmado. */
  price: string;
  image?: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  description: string;
  image: string | null;
  /** Adicionar apenas pratos e preços confirmados pelo restaurante. */
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "angolanos",
    title: "Pratos angolanos",
    description: "Categoria provisória — disponibilidade a confirmar.",
    image: images.angolano,
    items: [],
  },
  {
    id: "portugueses",
    title: "Pratos portugueses",
    description: "Categoria provisória — disponibilidade a confirmar.",
    image: images.portugues,
    items: [],
  },
  {
    id: "churrasco",
    title: "Churrasco",
    description: "Categoria provisória — disponibilidade a confirmar.",
    image: images.churrasco,
    items: [],
  },
  {
    id: "buffet",
    title: "Buffet",
    description: "Categoria provisória — disponibilidade a confirmar.",
    image: images.buffet,
    items: [],
  },
  {
    id: "sobremesas",
    title: "Sobremesas",
    description: "Categoria provisória — disponibilidade a confirmar.",
    image: images.sobremesa,
    items: [],
  },
  {
    id: "bebidas",
    title: "Bebidas",
    description: "Categoria provisória — disponibilidade a confirmar.",
    image: images.bebidas,
    items: [],
  },
];

export type GalleryCategory = "Pratos" | "Espaço" | "Eventos";

export type GalleryImage = {
  src: string;
  alt: string;
  category: GalleryCategory;
  /** true = imagem ilustrativa (não é do restaurante). Fotografias reais: false. */
  illustrative: boolean;
};

/** Adicionar apenas fotografias oficiais autorizadas, através dos respetivos asset pointers.
 * Fotografias reais: illustrative: false. Não adicionar imagens de IA ou de outros restaurantes.
 */
export const gallery: GalleryImage[] = [
  { src: aFunje.url, alt: "Prato angolano com funje", category: "Pratos", illustrative: false },
  { src: aPeixe.url, alt: "Prato angolano de peixe com feijão", category: "Pratos", illustrative: false },
  { src: pBacalhau.url, alt: "Prato português de bacalhau com grão", category: "Pratos", illustrative: false },
  { src: pBife.url, alt: "Prato português de bife com ovo e batata frita", category: "Pratos", illustrative: false },
  { src: churrascoG.url, alt: "Churrasco de grelhados com batata frita", category: "Pratos", illustrative: false },
  { src: hamburguer.url, alt: "Hambúrguer", category: "Pratos", illustrative: false },
  { src: bBatidos.url, alt: "Batidos de fruta", category: "Pratos", illustrative: false },
  { src: bSumo.url, alt: "Sumo e refrigerante servidos à mesa", category: "Pratos", illustrative: false },
  { src: bSidra.url, alt: "Sidra servida na sala", category: "Pratos", illustrative: false },
  { src: bLicor.url, alt: "Licor de natas servido em copo", category: "Pratos", illustrative: false },
  { src: fachadaNoite.url, alt: "Fachada do Restaurante Terraço à noite", category: "Espaço", illustrative: false },
  { src: fachadaDia.url, alt: "Fachada e entrada do restaurante durante o dia", category: "Espaço", illustrative: false },
  { src: salaRefeicoes.url, alt: "Sala de refeições com mesas postas", category: "Espaço", illustrative: false },
  { src: ilhaBuffet.url, alt: "Ilha do buffet com pratos e acompanhamentos", category: "Espaço", illustrative: false },
  { src: buffetPratos.url, alt: "Pratos do buffet", category: "Pratos", illustrative: false },
  { src: buffetQuentes.url, alt: "Pratos quentes e acompanhamentos no buffet", category: "Pratos", illustrative: false },
  { src: vitrineSobremesas.url, alt: "Vitrine de sobremesas", category: "Pratos", illustrative: false },
  { src: frutaLaranja.url, alt: "Laranja fatiada no buffet de fruta", category: "Pratos", illustrative: false },
];

/** Há imagens ilustrativas no site? Usado para mostrar/esconder os avisos. */
export const hasIllustrativeImages = gallery.some((g) => g.illustrative);

export const events = {
  confirmed: false,
  title: "Eventos no Terraço",
  intro: "A disponibilidade de eventos e as condições de utilização do espaço aguardam confirmação pelo restaurante.",
  services: [] as { icon: "cake" | "briefcase" | "sparkles" | "building"; title: string; text: string }[],
  steps: [
    { title: "Indique o seu interesse", text: "No pedido de reserva, indique a data e as suas observações." },
    { title: "Aguarde a resposta", text: "O pedido fica pendente de análise pelo restaurante." },
    { title: "Confirme as condições", text: "Não considere o evento marcado sem confirmação expressa do restaurante." },
  ],
};

export const navLinks = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "Sobre nós" },
  { to: "/menu", label: "Menu" },
  { to: "/galeria", label: "Galeria" },
  { to: "/eventos", label: "Eventos" },
  { to: "/contactos", label: "Contactos" },
] as const;

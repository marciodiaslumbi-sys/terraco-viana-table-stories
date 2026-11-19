/**
 * Conteúdo editável do site do Restaurante Terraço.
 * Altere textos, contactos, pratos e imagens aqui — todas as páginas leem deste ficheiro.
 * Campos com `confirmed: false` mostram a etiqueta "a confirmar" no site.
 */
import heroImg from "@/assets/hero-terraco.jpg";
import angolanoImg from "@/assets/prato-angolano.jpg";
import portuguesImg from "@/assets/prato-portugues.jpg";
import churrascoImg from "@/assets/churrasco.jpg";
import buffetImg from "@/assets/buffet.jpg";
import sobremesaImg from "@/assets/sobremesa.jpg";
import bebidasImg from "@/assets/bebidas.jpg";
import interiorImg from "@/assets/interior.jpg";
import eventosImg from "@/assets/eventos.jpg";
import cozinhaImg from "@/assets/cozinha.jpg";

export const images = {
  hero: heroImg,
  angolano: angolanoImg,
  portugues: portuguesImg,
  churrasco: churrascoImg,
  buffet: buffetImg,
  sobremesa: sobremesaImg,
  bebidas: bebidasImg,
  interior: interiorImg,
  eventos: eventosImg,
  cozinha: cozinhaImg,
};

export const restaurant = {
  name: "Restaurante Terraço",
  shortName: "Terraço",
  tagline: "Sabores com alma, servidos com elegância.",
  intro:
    "Um espaço em Viana pensado para partilhar boa comida, boa companhia e momentos que ficam na memória.",
  address: {
    street: "Rua Monsenhor Mendes das Neves, n.º 25",
    area: "Viana",
    city: "Luanda",
    country: "Angola",
  },
  phone: { display: "+244 923 313 703", tel: "+244923313703", confirmed: false },
  // Número usado nos botões de WhatsApp (só dígitos, com indicativo).
  whatsapp: { number: "244923313703", confirmed: false },
  hours: { display: "07h00 – 23h30", open: "07:00", close: "23:30", confirmed: false },
  mapsUrl: "https://maps.app.goo.gl/Aq57hacBgpEmeCbe7",
  // Mapa centrado na morada (sem nome do restaurante, para não marcar outro "Terraço"), zoom de rua.
  mapEmbedUrl:
    "https://www.google.com/maps?q=Rua%20Monsenhor%20Mendes%20das%20Neves%2025%2C%20Viana%2C%20Luanda%2C%20Angola&z=16&output=embed",
} as const;

export const fullAddress = `${restaurant.address.street}, ${restaurant.address.area}, ${restaurant.address.city}, ${restaurant.address.country}`;

export const about = {
  // Texto provisório: substituir pela história real quando confirmada pelo proprietário.
  provisional: true,
  title: "Uma mesa onde Angola e Portugal se encontram",
  paragraphs: [
    "O Restaurante Terraço nasce da vontade de receber bem. Em Viana, Luanda, abrimos as portas a quem procura uma refeição cuidada, um ambiente acolhedor e um serviço atento.",
    "A nossa cozinha inspira-se nos sabores angolanos e portugueses, no churrasco feito com paciência e na generosidade de uma mesa partilhada.",
    "Do pequeno-almoço ao jantar, cada visita é uma oportunidade para estar à vontade — em família, entre amigos ou em trabalho.",
  ],
  pillars: [
    { title: "Sabores autênticos", text: "Receitas com raiz, preparadas com respeito pelo produto." },
    { title: "Ambiente acolhedor", text: "Um espaço para conversar sem pressa e celebrar." },
    { title: "Serviço atento", text: "Receber bem é a nossa forma de estar." },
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
  image: string;
  /** Adicionar apenas pratos e preços confirmados pelo restaurante. */
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "angolanos",
    title: "Pratos angolanos",
    description: "Tradição angolana servida à mesa, com o sabor de casa.",
    image: angolanoImg,
    items: [],
  },
  {
    id: "portugueses",
    title: "Pratos portugueses",
    description: "Clássicos da cozinha portuguesa, simples e generosos.",
    image: portuguesImg,
    items: [],
  },
  {
    id: "churrasco",
    title: "Churrasco",
    description: "Carnes grelhadas na brasa, para partilhar.",
    image: churrascoImg,
    items: [],
  },
  {
    id: "buffet",
    title: "Buffet",
    description: "Variedade à escolha, ideal para grupos e famílias.",
    image: buffetImg,
    items: [],
  },
  {
    id: "sobremesas",
    title: "Sobremesas",
    description: "O doce final que toda a boa refeição merece.",
    image: sobremesaImg,
    items: [],
  },
  {
    id: "bebidas",
    title: "Bebidas",
    description: "Sumos, vinhos, cocktails e bebidas para acompanhar.",
    image: bebidasImg,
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

/**
 * COMO ADICIONAR FOTOGRAFIAS REAIS
 * 1. Coloque o ficheiro em src/assets (ex.: src/assets/galeria/esplanada.jpg), de preferência
 *    em JPG com cerca de 1600 px no lado maior.
 * 2. Importe-o no topo deste ficheiro: import esplanadaReal from "@/assets/galeria/esplanada.jpg";
 * 3. Acrescente uma linha abaixo: { src: esplanadaReal, alt: "Descrição", category: "Espaço", illustrative: false }
 * 4. Remova as imagens ilustrativas que já não fizerem falta.
 * Qualquer formato (horizontal, vertical ou quadrado) é recortado automaticamente.
 * Quando não restar nenhuma imagem ilustrativa, os avisos "imagem ilustrativa" desaparecem do site.
 */
export const gallery: GalleryImage[] = [
  { src: heroImg, alt: "Esplanada iluminada ao anoitecer", category: "Espaço", illustrative: true },
  { src: angolanoImg, alt: "Prato tradicional angolano", category: "Pratos", illustrative: true },
  { src: churrascoImg, alt: "Churrasco na brasa", category: "Pratos", illustrative: true },
  { src: interiorImg, alt: "Sala interior com mesas postas", category: "Espaço", illustrative: true },
  { src: portuguesImg, alt: "Prato da cozinha portuguesa", category: "Pratos", illustrative: true },
  { src: eventosImg, alt: "Mesa preparada para uma celebração", category: "Eventos", illustrative: true },
  { src: sobremesaImg, alt: "Sobremesas", category: "Pratos", illustrative: true },
  { src: cozinhaImg, alt: "Empratamento na cozinha", category: "Espaço", illustrative: true },
  { src: buffetImg, alt: "Buffet com variedade de pratos", category: "Eventos", illustrative: true },
  { src: bebidasImg, alt: "Bebidas e cocktails", category: "Pratos", illustrative: true },
];

/** Há imagens ilustrativas no site? Usado para mostrar/esconder os avisos. */
export const hasIllustrativeImages = gallery.some((g) => g.illustrative);

export const events = {
  // Serviços a confirmar com o restaurante antes da publicação.
  confirmed: false,
  title: "Celebre connosco",
  intro:
    "Do jantar íntimo ao encontro de empresa, ajudamos a preparar o seu momento. Fale connosco para conhecer as condições.",
  services: [
    { icon: "cake", title: "Aniversários", text: "Celebre mais um ano rodeado de quem mais gosta, com boa mesa e ambiente festivo." },
    { icon: "briefcase", title: "Reuniões", text: "Um espaço tranquilo para almoços e encontros de trabalho." },
    { icon: "sparkles", title: "Celebrações", text: "Noivados, batizados, reencontros — momentos especiais à mesa." },
    { icon: "building", title: "Eventos empresariais", text: "Jantares de equipa, confraternizações e receções de empresa." },
  ],
  // Passos genéricos do pedido — sem preços, capacidades ou condições (a confirmar com o restaurante).
  steps: [
    { title: "Fale connosco", text: "Envie-nos uma mensagem por WhatsApp ou ligue, com a data e o número de convidados." },
    { title: "Combinamos os detalhes", text: "Definimos juntos o espaço, o menu e o que precisa para o seu momento." },
    { title: "Celebre", text: "No dia, recebemos os seus convidados — só tem de aproveitar." },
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

# Terraco Viana Table Stories

## Estado atual e entrega

Consulte [DELIVERY.md](./DELIVERY.md) para o relatório, testes realizados e pendências. O site preserva a identidade preta e dourada e não utiliza fotografias artificiais.

### Área privada
- `/auth`: entrada com Google ou Lovable. A entrada não atribui direitos de proprietário.
- `/proprietario`: pedidos privados, filtros, pesquisa e alteração dos estados.
- Apenas uma conta com a função protegida `admin` em `public.user_roles` tem acesso. Não existe atribuição automática ou formulário público para obter essa função.
- Quando o proprietário fornecer o email, deve entrar primeiro com essa conta. A autorização é depois atribuída através das ferramentas privilegiadas do Lovable Cloud, ao identificador da conta verificada. Nunca atribuir por dados de perfil editáveis.
- A alteração de estado não envia email ou WhatsApp ao cliente.

### Conteúdo e fotografias
O conteúdo editável encontra-se em `src/content/site.ts`. Fotografias ausentes ficam como `null`; a galeria aguarda fotografias oficiais autorizadas. Novos ficheiros de fotografia devem ser otimizados e armazenados através de Lovable Assets, usando o respetivo `.asset.json`. Não reintroduzir imagens de IA ou fotografias de outros estabelecimentos.

### Publicação e serviços externos
- Lovable Cloud: reservas, contas e permissões.
- Google Maps: mapa da morada publicada, ainda a confirmar pelo proprietário.
- Google Fonts: tipos de letra, com alternativas locais de sistema caso o serviço não responda.
- Avisos por email: não configurados.
- `public/sitemap.xml` e `public/robots.txt` usam o endereço principal previsto; atualizar ambos se o domínio definitivo mudar.
- A configuração atual de alojamento é a gerida pelo Lovable. Vercel não foi validada; reservas e acesso privado precisam de execução do lado do servidor, não apenas alojamento estático. Nunca colocar chaves privadas em variáveis públicas.

### Verificação
Executar `bunx vitest run --maxWorkers=2` para os testes existentes. A publicação deve ser seguida de um teste no endereço definitivo, incluindo entrada real do proprietário, envio de reserva e alteração de estado.

---
O texto abaixo conserva o briefing inicial como referência histórica; as regras atuais de fotografias e conteúdo confirmado prevalecem.

PROMPT PROFISSIONAL — WEBSITE DO RESTAURANTE TERRAÇO



Actua como um especialista sénior em desenvolvimento web, UI/UX Design e criação de websites para restaurantes.



Quero que desenvolvas um website completo, moderno, elegante e profissional para o RESTAURANTE TERRAÇO, localizado em Viana, Luanda, Angola.



Utiliza como referência as informações públicas disponíveis neste estabelecimento através do Google Maps:

https://maps.app.goo.gl/Aq57hacBgpEmeCbe7?g_st=aw



1. OBJECTIVO



Criar um website comercial que apresente o restaurante, os seus serviços, pratos, ambiente, contactos e permita aos clientes solicitar reservas.



2. DESIGN E IDENTIDADE VISUAL



- Design premium e moderno.

- Cores elegantes: preto, dourado, branco e tons quentes.

- Fotografias gastronómicas profissionais.

- Animações suaves e elegantes.

- Layout organizado e visualmente atractivo.

- Experiência optimizada para telemóveis.



3. ESTRUTURA DO WEBSITE



Página inicial



- Fotografia principal de grande impacto.

- Nome e identidade do restaurante.

- Frase comercial atractiva.

- Botões para consultar o menu e reservar mesa.



Sobre nós



- Apresentação do restaurante.

- História e conceito (deixar editável caso não existam dados confirmados).

- Ambiente e experiência gastronómica.



Menu gastronómico

Criar categorias para:



- Pratos angolanos.

- Pratos portugueses.

- Churrasco.

- Buffet.

- Sobremesas.

- Bebidas.



Cada prato deverá ter espaço para fotografia, nome, descrição e preço. Não inventar pratos ou preços: utilizar apenas dados confirmados.



Galeria



- Fotografias dos pratos.

- Interior e exterior do restaurante.

- Eventos e ambiente.



Reservas

Criar formulário funcional para solicitar reservas, com nome, telefone, data, hora e número de pessoas.

Adicionar integração com WhatsApp.



Eventos

Apresentar serviços para aniversários, reuniões, celebrações e eventos empresariais, caso sejam confirmados pelo restaurante.



Contactos

Utilizar os dados públicos disponíveis:



- Restaurante Terraço.

- Viana, Luanda, Angola.

- Morada publicada: Rua Monsenhor Mendes das Neves, n.º 25.

- Telefone publicado: +244 923 313 703 (pendente de confirmação).

- Horário publicado: 07h00–23h30 (pendente de confirmação).



Adicionar mapa Google Maps, localização e botões de contacto.



4. FUNCIONALIDADES



- Botão flutuante do WhatsApp.

- Formulário de reservas.

- Navegação intuitiva.

- Menu adaptado a dispositivos móveis.

- Galeria interactiva.

- SEO básico.

- Carregamento rápido.

- Links funcionais.



5. REQUISITOS IMPORTANTES



- Todo o conteúdo em português de Portugal.

- Não criar informações falsas.

- Não inventar contactos, pratos, preços ou avaliações.

- Utilizar imagens ilustrativas temporárias quando não existirem fotografias reais.

- Permitir editar facilmente todos os conteúdos.

- Garantir que todos os botões e formulários funcionam.



RESULTADO FINAL



Entregar um website completo, visualmente sofisticado, responsivo e pronto para ser apresentado como demonstração comercial ao proprietário do Restaurante Terraço.



Não criar apenas uma imagem ou protótipo estático. Construir um website funcional e profissional.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/ec5d99af-4365-4aa6-b9c5-0566e02486c1).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

# Restaurante Terraço — Diagnóstico e plano em 5 fases

Nada foi alterado. Cada fase só avança depois da sua aprovação.

## FASE 1 — Auditoria (feita)

**O que está correto**
- 7 páginas funcionam: Início, Sobre nós, Menu, Galeria, Eventos, Reservas, Contactos. Sem erros na consola.
- Todos os botões levam ao sítio certo: "Reservar mesa" → Reservas, "Ver o menu" → Menu, "Como chegar" → Contactos, "Planear um evento" → Eventos, as 6 categorias → a secção certa do Menu.
- O botão WhatsApp abre a conversa com o único número publicado (+244 923 313 703), com mensagem automática.
- O formulário de reservas valida os campos, guarda o pedido e mostra a confirmação.
- Não há páginas mais largas do que o ecrã (telemóvel 411 px e computador 1280 px).
- As fotografias são leves (110–250 KB cada), o carregamento é adequado.

**Problemas encontrados**
1. Eventos: espaço vazio grande entre a imagem de topo e os cartões. No computador, a página tem só 4 cartões pequenos e dois botões, parece vazia.
2. Início, secção Eventos: margens de cima e de baixo demasiado grandes.
3. Telemóvel: a morada, o horário e o telefone da imagem de topo do Início estão escondidos (só aparecem no computador).
4. Telemóvel: o botão verde do WhatsApp tapa texto dos cartões (por exemplo em Eventos).
5. Menu: as 6 categorias repetem a mesma caixa "Pratos a confirmar" com uma fotografia enorme. No telemóvel a página fica muito longa. A barra de categorias não mostra qual está ativa nem indica que se pode deslizar.
6. Contactos: o mapa abre muito afastado e pode marcar outro "Terraço". A localização exata ainda não foi confirmada.
7. Espaçamentos diferentes entre páginas (Sobre nós com margens muito grandes, Galeria e Contactos com margens menores).
8. Falta uma forma de o proprietário ver os pedidos de reserva no site. Os pedidos ficam guardados, mas só os vê no painel do Lovable.
9. O proprietário não recebe aviso quando chega uma reserva. O envio de email precisa de um domínio próprio e possivelmente de um plano pago. Não será feito sem autorização.

**Informações do restaurante (nada inventado)**
- Morada: Rua Monsenhor Mendes das Neves, n.º 25, Viana (dada por si).
- Telefone/WhatsApp +244 923 313 703 e horário 07h00–23h30: estão marcados "a confirmar".
- Texto "Sobre nós" e serviços de eventos: provisórios, assinalados no site.
- Pratos e preços: nenhum publicado, aparecem como "a confirmar".

**Imagens geradas por IA (todas as 10 devem ser trocadas por fotografias reais)**
| Imagem | Onde aparece |
|---|---|
| Esplanada ao anoitecer | Topo do Início, Galeria, Contactos, Sobre nós |
| Prato angolano | Menu, Início, Galeria |
| Prato português | Menu, Início, Galeria |
| Churrasco | Topo do Menu, categoria, Galeria |
| Buffet | Menu, Galeria |
| Sobremesas | Menu, Galeria |
| Bebidas | Menu, Galeria |
| Sala interior | Topo de Sobre nós, Início, Galeria |
| Mesa de evento | Topo de Eventos, Início, Galeria |
| Empratamento na cozinha | Início, Sobre nós, Galeria |

**Janela "Ative sua licença" / "Chave de licença"**
- Procurei no código do site, nas bibliotecas instaladas, em todo o histórico de alterações e no texto de cada página. Essa janela não existe em lado nenhum do projeto.
- Por isso vem de fora do site, quase de certeza de uma extensão instalada no navegador (as extensões que prometem "desbloquear créditos" costumam pedir uma chave de licença).
- Solução, sem mexer no site: abra o site numa janela anónima sem extensões. Se a janela não aparecer, remova a extensão em Definições → Extensões do navegador. Por segurança, mude a palavra-passe do Lovable e do GitHub, porque essas extensões podem ler as suas contas.
- Se a janela aparecer só no endereço da Vercel, confirme que a Vercel está ligada ao repositório GitHub certo deste projeto.

**Nota sobre a Vercel**
O projeto foi feito para ser publicado pelo Lovable (botão Publicar, grátis com endereço .lovable.app). Na Vercel, o envio de reservas pode não funcionar sem configuração extra. Não testei na Vercel.

## FASE 2 — Correção dos erros (prompts)

**Prompt 2.1 — Eventos**
"Na página Eventos, reduz o espaço entre a imagem de topo e os cartões e junta o aviso 'a confirmar' ao topo. Organiza a página em: introdução curta, 4 cartões de serviços, um bloco 'Como funciona' em 3 passos (contacte-nos, combinamos os detalhes, celebre), e uma chamada final com os botões WhatsApp e Reservar. Não inventes preços, capacidades nem condições. Mantém o preto e dourado."

**Prompt 2.2 — Espaçamentos e telemóvel**
"Uniformiza as margens das secções em todas as páginas (mais pequenas no telemóvel, maiores no computador). Reduz as margens da secção Eventos do Início. No telemóvel, mostra a morada, o horário e o telefone por baixo da imagem de topo do Início. Afasta o botão flutuante do WhatsApp para não tapar texto. Não alteres cores nem tipos de letra."

**Prompt 2.3 — Menu**
"No Menu, mantém as 6 categorias com o título correto. No telemóvel, mostra a fotografia de cada categoria mais baixa. Destaca na barra de cima a categoria visível e mostra que a barra desliza. Mantém 'Pratos a confirmar' e o botão 'Pedir informações'. Não inventes pratos nem preços."

**Prompt 2.4 — Mapa**
"Em Contactos, aproxima o mapa da morada Rua Monsenhor Mendes das Neves, n.º 25, Viana, sem mudar a morada. Mantém o botão 'Abrir no Google Maps' com a ligação atual."

## FASE 3 — Melhorias visuais e funcionais (prompts)

**Prompt 3.1 — Organização das secções**
"Revê a ordem e os títulos de Sobre nós, Menu, Galeria, Eventos e Contactos para uma leitura mais clara. Cada página termina com uma chamada para reservar. Não elimines nenhuma secção."

**Prompt 3.2 — Página do proprietário (opcional, grátis)**
"Cria uma página protegida por login onde só o proprietário vê os pedidos de reserva e os marca como confirmados ou recusados."

**Prompt 3.3 — Aviso por email (só com a sua autorização)**
Precisa de um domínio próprio. Fica de fora até decidir.

## FASE 4 — Testes de qualidade

**Prompt 4.1**
"Testa todas as páginas no telemóvel, tablet e computador: links, botões, formulário de reserva com dados reais, WhatsApp e mapa. Corrige o que falhar e apresenta a lista do que foi testado."

## FASE 5 — Publicação e apresentação

**Prompt 5.1**
"Prepara o site para publicar: confirma títulos e descrições de cada página para o Google, o ícone do site, e cria uma página de apresentação curta (PDF) para o proprietário, com o que o site faz e o que falta confirmar."

**O que o proprietário tem de fornecer**
- Telefone e WhatsApp confirmados, horário real.
- Pratos, descrições e preços.
- A história verdadeira do restaurante e os serviços de eventos.
- Fotografias reais (espaço, pratos, equipa, eventos).

## Detalhes técnicos
- A janela de licença não existe no código, nas dependências, no histórico git nem no HTML gerado. Não é preciso alterar código.
- O conteúdo continua num único ficheiro de conteúdos. As imagens marcadas "ilustrativa" são as que devem ser trocadas.
- Fase 2 mexe só em apresentação: Eventos, Início, Menu, Contactos, botão flutuante e o componente de topo das páginas.

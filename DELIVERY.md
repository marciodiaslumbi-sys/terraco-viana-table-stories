# Restaurante Terraço — relatório de finalização

## Alterações realizadas
- Preservados o preto e dourado, a tipografia clássica, a navegação e as sete páginas públicas.
- Retiradas as dez imagens de IA. Sem fotografias autorizadas disponíveis, o site mostra espaços temporários identificados, sem representar outro restaurante.
- Removidas histórias, características do espaço e serviços de eventos não confirmados. As categorias do menu continuam provisórias; não foram inventados pratos ou preços.
- Ajustados os títulos, espaçamentos, apresentação no telemóvel e chamadas para reserva. A página Eventos apresenta claramente as informações que aguardam confirmação.
- Criada a área privada do proprietário, acessível através de «Proprietário» no rodapé: consulta dos pedidos, pesquisa por nome ou telefone, filtros por data e estado e paginação.
- Estados disponíveis: pendente, confirmada, cancelada e concluída. Cada alteração exige confirmação e fica guardada. Alterar o estado não envia avisos ao cliente.
- Protegidos os dados dos clientes: entrar com Google ou Lovable não atribui acesso de proprietário. Visitantes e contas não autorizadas não podem consultar nem alterar reservas ou atribuir-se permissões.
- Melhorada a validação de telefone, datas reais e horas válidas. A data mínima segue o fuso horário de Luanda. O horário ainda não confirmado não limita pedidos.
- Mantida a confirmação «Pedido de reserva enviado», com resumo e estado pendente. Nunca é apresentada como uma reserva automaticamente confirmada.
- Desativados os destinos de telefone e WhatsApp enquanto o restaurante não confirmar o número. O formulário de reservas continua funcional.
- Revistos títulos e descrições das páginas; área privada excluída da indexação. Mapa do site preparado para o endereço principal previsto.

## Testes realizados
- Todas as páginas públicas e o acesso privado verificados em larguras de 375, 411, 768 e 1280 pixels: sem conteúdo a ultrapassar a largura do ecrã e sem erros de execução observados.
- Navegação móvel verificada; formulário vazio apresenta erros; envio de pedido real de teste guardou os dados e mostrou a confirmação pendente.
- Conta temporária sem autorização não conseguiu ver o pedido. Depois de autorizada apenas para teste, consultou-o, alterou o estado, pesquisou-o e confirmou a persistência após recarregar a página.
- Saída da conta bloqueou novamente o acesso privado. Leituras públicas diretas, alteração por conta sem autorização e atribuição de permissões à própria conta foram bloqueadas.
- Os pedidos e permissões temporários foram eliminados no fim. Nenhuma conta real foi autorizada automaticamente.
- Testes automáticos das regras de reserva, permissões e navegação passaram.

## Pendências do proprietário
1. Fotografias oficiais autorizadas — ainda não fornecidas. **Não foi possível substituir por fotografias reais; foram usados espaços temporários.**
2. Email da conta do proprietário — será adicionado posteriormente. A área está implementada, mas ninguém recebeu autorização real.
3. Confirmar morada completa e ponto exato do mapa, telefone, WhatsApp, horário, carta, preços, categorias, história e serviços de eventos.
4. Fornecer contactos de email, se pretender publicá-los, e validar a política de conservação dos dados das reservas.

## Serviços e publicação
- Lovable Cloud guarda os pedidos e protege o acesso. A autenticação Google e Lovable foi ativada; a entrada interativa com as contas reais ainda requer validação do proprietário.
- O mapa utiliza a referência pública existente do Google Maps. A localização exata não foi certificada pelo proprietário.
- Não foram configurados avisos por email. Precisam de autorização e configuração de um domínio de envio.
- A atualização do estado é interna: o proprietário deve contactar o cliente para comunicar confirmação ou cancelamento.
- O projeto **não foi publicado nesta atualização**. A publicação e os testes no endereço definitivo continuam por executar.
- Não foi validada uma instalação na Vercel. Antes de mudar de alojamento, é necessário verificar a compatibilidade do serviço que recebe reservas e da autenticação; não basta copiar o site como páginas estáticas.
- Não foram utilizados dispositivos Android ou iPhone físicos. Foram verificados tamanhos equivalentes no navegador de teste.
- Não foi medido desempenho com ferramentas de pontuação nem confirmada indexação real no Google. As fotografias terão de ser otimizadas quando forem fornecidas.

## Estado para apresentação comercial
O site está preparado como demonstração funcional e transparente, não como uma versão comercial com todo o conteúdo confirmado. A entrega definitiva depende das fotografias, da autorização da conta real e da validação das informações do restaurante.
# Elo Finanças — site

Distribuição da interface do Elo Finanças para GitHub Pages, com lançamentos por pessoa, contas mensais, cartões, metas, relatórios, gráficos e instalação no celular.

## Acesso ao orçamento

Abra o link completo do casal que você recebeu. O endereço sem a chave pede esse link para vincular o mesmo planejamento. A chave não faz parte deste repositório. Quem recebe o link completo pode consultar e editar o orçamento.

Os registros permanecem na API do aplicativo original, sincronizados entre os dois endereços. O GitHub hospeda somente HTML, CSS, JavaScript, ícones e manifesto. O projeto completo permanece no repositório privado do proprietário.

## Publicação

O GitHub Pages usa o fluxo Publicar Elo no GitHub Pages, em .github/workflows/publicar.yml. Ele prepara somente os arquivos da interface e publica o diretório _site pelas ações oficiais do GitHub. A interface precisa de internet para consultar e salvar as contas.

As atualizações da interface são geradas pelo comando npm run build:pages no projeto privado e copiadas para este repositório. Nunca coloque dados financeiros, backups do orçamento ou a chave do casal nos arquivos públicos.

## Uso no celular

Os formulários usam uma coluna e rolagem interna, com título e botões sempre visíveis. Contas e projeções aparecem em cartões com valores, responsável e vencimento. O menu inferior abre as contas e os gráficos; a conta fixa mensal continua disponível no lançamento.

Depois de uma atualização, feche e abra o app ou atualize a página para carregar a nova interface. O orçamento permanece na mesma API e não é incluído na cópia pública.

## Surpresas e perfis

A área Surpresas permite guardar presentes e passeios de uma pessoa para a outra. Valor, título, local, data e observações ficam cifrados no navegador e só são revelados com a senha criada para aquela surpresa. A mesma senha é exigida para editar ou excluir; ela não é enviada à API e não pode ser recuperada. Surpresas não entram nos totais, gráficos ou CSV do orçamento.

Em Configurações → Personalização, cada pessoa pode escolher, trocar ou remover sua foto. A imagem é reduzida no aparelho antes de salvar e sincronizada no espaço do casal. Nenhuma foto, senha ou detalhe de surpresa faz parte deste repositório público.

## Cartões de crédito, débito e VR — versão 11

Em Cartões → Novo cartão, escolha Crédito, Débito ou VR / Vale-refeição. Os campos se adaptam à função: crédito possui fatura, fechamento e parcelas; débito usa a data do pagamento; VR possui saldo inicial, recargas, compras e histórico com edição. O saldo do benefício fica separado do orçamento em dinheiro e dos gráficos financeiros. Os cartões antigos continuam como crédito.

## Lembretes no celular

Em Configurações, ative as notificações em cada aparelho. O app permite lembrar vencimentos de contas, vencimentos de faturas e fechamento do crédito, com antecipação e sem repetir avisos já enviados. Contas pagas não geram novos lembretes. Débito e VR não geram faturas. No iPhone, use o app adicionado à Tela de Início pelo Safari.

Esta distribuição corresponde à versão 11 do aplicativo original. Atualize a página ou reabra o app para carregar a interface atualizada.

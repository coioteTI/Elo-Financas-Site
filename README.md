# Elo Finanças — site

Distribuição da interface do Elo Finanças para GitHub Pages, com lançamentos por pessoa, contas mensais, cartões, metas, relatórios, gráficos e instalação no celular.

## Acesso ao orçamento

Abra o link completo do casal que você recebeu. O endereço sem a chave pede esse link para vincular o mesmo planejamento. A chave não faz parte deste repositório. Quem recebe o link completo pode consultar e editar o orçamento.

Os registros permanecem na API do aplicativo original, sincronizados entre os dois endereços. O GitHub hospeda somente HTML, CSS, JavaScript, ícones e manifesto. O projeto completo permanece no repositório privado do proprietário.

## Publicação

O GitHub Pages usa o fluxo Publicar Elo no GitHub Pages, em .github/workflows/publicar.yml. Ele prepara somente os arquivos da interface e publica o diretório _site pelas ações oficiais do GitHub. A interface precisa de internet para consultar e salvar as contas.

As atualizações da interface são geradas pelo comando npm run build:pages no projeto privado e copiadas para este repositório. Nunca coloque dados financeiros, backups do orçamento ou a chave do casal nos arquivos públicos.

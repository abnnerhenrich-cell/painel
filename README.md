# JBPIXS V25 • Ano Novo

Mesma estrutura do painel V23, com a decoração de Ano Novo ativada por padrão. A troca fica em Configurações, no mesmo local do tema de Natal. Marque um dos temas ou desmarque ambos para voltar ao fundo padrão.

Para instalar, envie o conteúdo da pasta ao projeto atual, incluindo os arquivos de vídeo, fonte e estilos. Recarregue a página e atualize a fonte do OBS. Os arquivos de animação são locais e sem som.

# JB PIX V12
Operador: index.html. Escala padrão 50% (960 × 540). OBS: mesmo endereço com ?obs=1, fonte Navegador 1920 × 1080, 60 FPS. Não é necessário tela cheia.

## Publicação e sincronização
1. Envie todo o conteúdo deste ZIP ao GitHub, inclusive api/sync.js e assets. Importe no Vercel (Other).
2. Crie um banco Redis no Upstash (https://console.upstash.com/). Copie REST URL e REST Token.
3. No Vercel, Settings > Environment Variables, adicione UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN e JB_SYNC_SECRET (senha longa aleatória escolhida por você). Faça novo deploy.
4. Abra o painel operador, Configurações, informe a mesma senha de sincronização e clique Conectar / sincronizar. Confirme o status OBS sincronizado.
5. Clique Copiar URL OBS e cole na fonte Navegador do OBS. Defina 1920 × 1080 e 60 FPS. O OBS consulta o servidor a cada segundo.

Sem Redis, a sincronização funciona somente entre abas da mesma origem e perfil de navegador, não entre Chrome e OBS. A leitura do painel online é pública; não inclua informações privadas. A escrita exige senha. Use um único operador. Imagens personalizadas muito grandes podem exceder o limite de envio de 3,5 MB. Áudio desativado na transmissão. Os resultados e configurações são mantidos no armazenamento local do operador e replicados ao Redis. Não há migração automática de dados entre domínios.


V13: marca d’água JBPIXS centralizada, opacidade de 20%, independente do fundo animado. Configuração OBS e sincronização permanecem iguais à V12.

V15: opacidade da marca d’água de 50%; indicador visual V15. Fundo animado preservado.

V16: 6º prêmio manual; 7º automático pela multiplicação dos dois primeiros, extraindo o bloco dos milhares (ou os três primeiros algarismos para produtos menores que 100000). Produtos com menos de três algarismos recebem zeros à esquerda. Resultados antigos do sexto são preservados para conferência manual; o sétimo é recalculado.

V17: nova extração PTN-RIO 19:30 / LOOK 19:20, com seleção manual e automática baseada no horário LOOK (19:20). Índices anteriores preservados para manter o histórico.

V18: identificação visual do animal a partir de dois dígitos, atualizada pelos dois últimos dígitos durante a digitação. Som e animação de revelação permanecem reservados ao prêmio completo.

V19: tema natalino opcional, marca JBPix no cabeçalho e fotos de 100 px com contorno.

V21: cabeçalho JBPIXS, luzes natalinas animadas e neve nas margens.

V23: canvas fixo 1920 × 1080, margens e sete linhas ajustadas; fonte OBS ocupa a janela sem distorção.

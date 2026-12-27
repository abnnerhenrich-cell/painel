# JBPIXS V24 • Ano Novo

O tema Ano Novo abre por padrão. Para mudar, use o seletor ao lado da escala na barra de controle. Natal e Clássico continuam disponíveis. O tema escolhido fica salvo neste navegador e acompanha os resultados no modo OBS.

- Abra index.html para testar localmente. Clique em Testar animações para ver os efeitos sem alterar os resultados.
- Em Configurações → Animações, use Fogos de Ano Novo para ligar ou desligar os fogos. Fundo controla as partículas. O tema respeita a preferência do sistema para reduzir movimento.
- A saudação usa o ano da virada conforme a data da extração. De julho a dezembro mostra o ano seguinte. De janeiro a junho mostra o ano atual.
- O ajuste automático de escala é o padrão em novos navegadores. Sua escala anterior permanece salva.
- Para atualizar o painel hospedado, envie todo o conteúdo deste pacote à raiz do mesmo projeto, preservando o domínio e as variáveis da Vercel. Atualize a página do operador e recarregue a fonte Navegador no OBS. Mantenha a URL com ?obs=1 e a resolução de 1920 × 1080.
- Os arquivos virada.js, virada.css e assets/fonts fazem parte do tema e precisam acompanhar o painel.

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

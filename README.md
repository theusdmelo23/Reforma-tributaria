# Mapa Visual da Reforma Tributária 2027 — Editora MV

Landing page estática, sem dependências externas para a interface. Abra index.html ou sirva com python -m http.server 8000.

## Antes de lançar
- Configure checkoutUrl em config.js com a URL HTTPS real da Cakto. Todos os CTAs passarão a apontar para ela, preservando UTMs e parâmetros de campanha. Sem URL, os CTAs rolam até a oferta e informam que o checkout está em configuração.
- Configure contato, termos e privacidade reais em config.js; os textos de desenvolvimento não são políticas finais.
- Informe o ID do Meta Pixel. Para UTMify, use o ID e a URL de script fornecidos pela própria plataforma. Confirme o snippet e a implementação vigente antes de ativar. Ambos só carregam após consentimento.
- Teste checkout e entrega de PDFs; nenhum PDF integral é publicado neste projeto.
- Valide tecnicamente o material tributário antes de vender.
- Substitua ou mantenha os mockups ilustrativos dos bônus; as imagens da capa principal e carrossel são extratos do PDF enviado.
- Hospedagem: importe este diretório em um projeto estático ou use GitHub Pages se o plano e a visibilidade permitirem. Nenhuma chave secreta deve ser adicionada ao código.

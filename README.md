# GR Gráfica Ridolfi — Vitrine institucional
Site institucional e comercial estático, preparado para grafica.ridolfi.com.br. Projeto separado do sistema de pedidos. Esta versão tem vitrine de impressos: cartões, folhetos, apostilas e banners em lona, com mockups ilustrativos e orçamento via WhatsApp comercial confirmado. Também contém a história da GR, etapas do atendimento, FAQ e CTA para RidolfiWEB, que realiza as cobranças.

## Executar
Servir a pasta `dist/` por um servidor HTTP estático. Não há dependências, banco de dados, credenciais ou backend nesta landing page. O conteúdo de `dist/` é o que deve ser publicado no document root do site institucional, **não** no domínio pedidos.grafica.ridolfi.com.br.

## WhatsApp e outros destinos
- Número configurado em `dist/app.js`, constante WHATSAPP, com código do Brasil e DDD.
- Botões selecionam produto. Formulário facilita a descrição de quantidade/formato/acabamento/observações; comunicação é preparada na URL wa.me. Não envia automaticamente nem armazena os dados. A pessoa confirma o envio no WhatsApp.
- Acompanhamento de pedidos aponta ao sistema separado.
- Web design: CTA para https://www.ridolfiweb.com.br/ (sem misturar serviços com a vitrine de impressos).
- Nenhum preço, prazo, condições de pagamento ou especificações garantidas foi inventado. Mockups gerados para visualização; não constituem trabalhos executados pela gráfica.

## Publicação
Prévia privada para aprovação. Publicar no domínio oficial somente após Luciano revisar. Manter SSL, redirecionamento HTTP → HTTPS, cabeçalhos de segurança e cache dos arquivos conforme a hospedagem. Não incluir dados do sistema de pedidos ou suas credenciais neste repositório.

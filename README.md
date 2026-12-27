# Site AGponto3D — Pronto para Publicar

Site estático (HTML, CSS e JavaScript puro) da **AGponto3D** (Itambé/BA), otimizado para celular, rápido e pronto para hospedagem gratuita.

## Estrutura de arquivos

```text
agponto3d/
├── index.html          # Página principal
├── privacidade.html    # Política de Privacidade (LGPD)
├── termos.html         # Termos de Uso
├── robots.txt          # Permissão para indexação no Google
├── css/
│   └── style.css       # Visual escuro em verde e amarelo + glassmorphism
├── js/
│   └── main.js         # Parallax, scroll reveal, filtros, simulador e links do WhatsApp
└── imagens/
    ├── favicon.svg
    ├── banner-principal.jpg
    ├── chaveiro-nome.jpg
    ├── chaveiro-articulado.jpg
    ├── letreiro-caixa.jpg
    ├── plaquinha-pix.jpg
    ├── suporte-organizador.jpg
    └── peca-sob-encomenda.jpg
```

## Como trocar as fotos de exemplo pelas suas fotos reais

Não precisa mexer em código! Basta salvar suas fotos novas dentro da pasta `imagens/` com **o mesmo nome exato** (e formato `.jpg`), substituindo o arquivo antigo:

- `banner-principal.jpg` — foto horizontal do banner (recomendado: 16:9, ex. 1600×900)
- `chaveiro-nome.jpg` — chaveiros com nome (recomendado: 4:3, ex. 1200×900)
- `chaveiro-articulado.jpg` — chaveiros articulados (4:3)
- `letreiro-caixa.jpg` — letreiros e letras caixa (4:3)
- `plaquinha-pix.jpg` — plaquinhas Pix (4:3)
- `suporte-organizador.jpg` — suportes e organizadores (4:3)
- `peca-sob-encomenda.jpg` — peças sob encomenda (4:3)

> Dica: Se sua foto for `.png` ou `.webp` e tiver outro nome, basta abrir o `index.html` e trocar o nome do arquivo dentro de `src="imagens/..."` (há comentários `<!-- TROCAR FOTO: ... -->` marcando cada imagem).

## Como alterar o WhatsApp ou mensagem padrão

No arquivo `js/main.js` (linhas 6–7), você pode editar:

```js
const WA_NUMBER = "5577991553091";
const WA_MESSAGE = "Olá, quero um orçamento de impressão 3D";
```

Todos os botões do site são atualizados automaticamente a partir daí.

## Como colocar no ar DE GRAÇA (passo a passo)

### Opção 1 — Netlify Drop (mais rápida, sem instalar nada)
1. Acesse https://app.netlify.com/drop e crie uma conta gratuita (pode usar seu e-mail ou Google).
2. Arraste a pasta `agponto3d` inteira (ou o conteúdo dela com `index.html` na raiz) para a área de upload.
3. Em poucos segundos seu site já estará no ar com link seguro (`https://...netlify.app`).
4. Em **Site configuration → Change site name**, troque o endereço para algo como `agponto3d.netlify.app`.
5. Sempre que trocar uma foto, basta ir em **Deploys** e arrastar a pasta atualizada.

### Opção 2 — Cloudflare Pages (rápido e tráfego ilimitado no plano grátis)
1. Crie uma conta grátis em https://dash.cloudflare.com.
2. Vá em **Workers & Pages → Create → Pages → Upload assets**.
3. Envie a pasta `agponto3d` (ou o arquivo `.zip` descompactado).
4. Escolha o nome `agponto3d` e clique em **Deploy site**. Seu link ficará `agponto3d.pages.dev`.

### Opção 3 — GitHub Pages
1. Crie uma conta grátis em https://github.com e crie um repositório público (ex.: `agponto3d`).
2. Clique em **Add file → Upload files** e envie todos os arquivos e pastas de dentro de `agponto3d/` (com `index.html` na raiz).
3. Vá em **Settings → Pages**.
4. Em **Source**, selecione `Deploy from a branch`, escolha `main` e pasta `/ (root)` e clique em **Save**.
5. Em cerca de 1 minuto o site ficará disponível em `https://seuusuario.github.io/agponto3d/`.

### Domínio próprio (opcional no futuro)
Quando quiser usar `agponto3d.com.br`, basta registrar o domínio no Registro.br (cerca de R$ 40/ano) e conectá-lo gratuitamente na aba **Custom domains** do Netlify ou Cloudflare Pages (o cadeado HTTPS é ativado automaticamente).

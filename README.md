# WORK AC FACILITIES - Landing Page

Landing page moderna e responsiva para a empresa de limpeza especializada WORK AC FACILITIES.

## 🚀 Tecnologias

- **React 18** - Biblioteca JavaScript para construção de interfaces
- **Vite** - Build tool moderna e rápida
- **CSS3** - Estilização moderna com animações e responsividade

## 📦 Instalação

1. Instale as dependências:
```bash
npm install
```

2. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

3. Acesse no navegador:
```
http://localhost:5173
```

## 🏗️ Build para Produção

Para gerar a build de produção:

```bash
npm run build
```

Os arquivos serão gerados na pasta `dist/`.

## 🌐 Deploy no GitHub Pages

Este projeto está configurado para deploy automático no GitHub Pages!

### Deploy Rápido

1. Crie um repositório no GitHub
2. Faça push do código
3. Configure GitHub Pages em Settings → Pages
4. O deploy será feito automaticamente via GitHub Actions

**📖 Para instruções detalhadas, consulte [DEPLOY.md](./DEPLOY.md)**

## 📁 Estrutura do Projeto

```
landingpageWorkAC/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Cabeçalho com navegação
│   │   ├── Hero.jsx            # Seção hero principal
│   │   ├── Services.jsx        # Seção de serviços
│   │   ├── BeforeAfter.jsx     # Seção de resultados
│   │   ├── About.jsx           # Sobre a empresa
│   │   ├── Contact.jsx         # Formulário de contato
│   │   └── Footer.jsx           # Rodapé
│   ├── App.jsx                 # Componente principal
│   ├── main.jsx                # Ponto de entrada
│   └── index.css               # Estilos globais
├── index.html
├── package.json
└── vite.config.js
```

## ✨ Funcionalidades

- ✅ Design moderno e responsivo
- ✅ Navegação suave entre seções
- ✅ Formulário de contato funcional
- ✅ Seções de serviços e resultados
- ✅ Animações e transições suaves
- ✅ Menu mobile responsivo

## 🎨 Personalização

Para personalizar cores e estilos, edite as variáveis CSS em `src/index.css`:

```css
:root {
  --primary-color: #1a1a1a;
  --secondary-color: #2c5f7c;
  --accent-color: #ff6b35;
  /* ... */
}
```

## 🖼️ Adicionando Imagens

A landing page está configurada para usar imagens reais. Adicione suas imagens nas seguintes localizações:

### Logo da Empresa
Coloque o logo da WORK AC FACILITIES em:
```
public/assets/images/logo/work-ac-facilities-logo.png
```

### Fotos Antes/Depois
Adicione as fotos de resultados em:
```
public/assets/images/before-after/
├── piscina.jpg
├── pisos-industriais.jpg
├── estacionamento.jpg
├── escritorio.jpg
├── equipamentos.jpg
└── escadas.jpg
```

**Nota:** Se uma imagem não for encontrada, um placeholder será exibido automaticamente.

Para mais detalhes, consulte `public/assets/images/README.md`

## 📝 Notas

- O formulário de contato atualmente simula o envio. Para integrar com um backend, edite `src/components/Contact.jsx`
- As informações de contato já foram atualizadas com os dados fornecidos
- As imagens devem ser adicionadas na pasta `public/assets/images/` conforme especificado acima

## 📄 Licença

Este projeto foi criado para WORK AC FACILITIES.


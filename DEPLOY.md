# 🚀 Guia de Deploy - GitHub Pages

Este guia explica como fazer deploy da landing page no GitHub Pages.

## 📋 Pré-requisitos

1. Conta no GitHub
2. Repositório criado no GitHub
3. Git instalado no seu computador

## 🔧 Passo a Passo

### 1. Criar o Repositório no GitHub

1. Acesse [GitHub](https://github.com)
2. Clique em "New repository"
3. Nome do repositório: `work-ac-facilities-landing` (ou outro nome de sua preferência)
4. Escolha **público** ou **privado**
5. **NÃO** marque "Initialize with README"
6. Clique em "Create repository"

### 2. Inicializar Git no Projeto (se ainda não foi feito)

```bash
# No diretório do projeto
cd /home/dev5/Documentos/landingpageWorkAC

# Inicializar git (se ainda não foi feito)
git init

# Adicionar todos os arquivos
git add .

# Fazer o primeiro commit
git commit -m "Initial commit: Landing page WORK AC FACILITIES"
```

### 3. Conectar com o Repositório GitHub

```bash
# Adicionar o repositório remoto (substitua SEU_USUARIO pelo seu usuário do GitHub)
git remote add origin https://github.com/SEU_USUARIO/work-ac-facilities-landing.git

# Ou se preferir usar SSH:
# git remote add origin git@github.com:SEU_USUARIO/work-ac-facilities-landing.git

# Verificar se foi adicionado corretamente
git remote -v
```

### 4. Fazer Push do Código

```bash
# Renomear branch para main (se necessário)
git branch -M main

# Fazer push para o GitHub
git push -u origin main
```

### 5. Configurar GitHub Pages

1. Acesse seu repositório no GitHub
2. Vá em **Settings** (Configurações)
3. No menu lateral, clique em **Pages**
4. Em **Source**, selecione:
   - **Branch:** `main` (ou `master`)
   - **Folder:** `/ (root)`
5. Clique em **Save**

### 6. Habilitar GitHub Actions

1. Ainda em **Settings**
2. No menu lateral, clique em **Actions** → **General**
3. Em **Workflow permissions**, selecione:
   - ✅ **Read and write permissions**
   - ✅ **Allow GitHub Actions to create and approve pull requests**
4. Clique em **Save**

### 7. Ativar o Workflow de Deploy

O workflow já está configurado! Ele será executado automaticamente quando você fizer push para a branch `main`.

Para ativar manualmente:
1. Vá em **Actions** no seu repositório
2. Selecione o workflow "Deploy to GitHub Pages"
3. Clique em **Run workflow**

### 8. Acessar seu Site

Após o deploy (pode levar alguns minutos):
- Acesse: `https://SEU_USUARIO.github.io/work-ac-facilities-landing/`

**Nota:** Se o repositório tiver um nome diferente, ajuste a URL.

## 🔄 Atualizações Futuras

Sempre que você fizer alterações:

```bash
# Adicionar mudanças
git add .

# Fazer commit
git commit -m "Descrição das mudanças"

# Fazer push
git push origin main
```

O GitHub Actions fará o deploy automaticamente!

## ⚙️ Configuração para Repositório em Subdiretório

Se o repositório não estiver na raiz do GitHub Pages, edite `vite.config.js`:

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/nome-do-repositorio/',  // Adicione o nome do seu repositório
  // ...
})
```

Depois, faça build e push novamente.

## 🐛 Solução de Problemas

### Site não aparece
- Aguarde alguns minutos (deploy pode levar 5-10 minutos)
- Verifique se o workflow foi executado em **Actions**
- Verifique se o arquivo `.nojekyll` está no repositório

### Imagens não aparecem
- Verifique se as imagens estão na pasta `public/assets/images/`
- Verifique os caminhos das imagens (devem começar com `/assets/`)

### Erro 404
- Verifique se o `base` no `vite.config.js` está correto
- Certifique-se de que o arquivo `index.html` está na raiz do `dist/`

## 📝 Checklist de Deploy

- [ ] Repositório criado no GitHub
- [ ] Código commitado e enviado para o GitHub
- [ ] GitHub Pages configurado em Settings
- [ ] GitHub Actions habilitado
- [ ] Workflow executado com sucesso
- [ ] Site acessível em `https://SEU_USUARIO.github.io/nome-do-repo/`

## 🎉 Pronto!

Sua landing page está no ar! 🚀



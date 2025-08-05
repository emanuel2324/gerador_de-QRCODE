# 🛠️ Kit de Utilidades para E-commerce

Um kit completo de ferramentas úteis para e-commerce, incluindo gerador de QR Code e gerador de senhas seguras.

## 📋 Funcionalidades

### 🔗 Gerador de QR Code
- Gera QR Code a partir de qualquer link/URL
- Duas opções de exibição:
  - **Normal**: QR Code em tamanho padrão
  - **Terminal**: QR Code otimizado para visualização no terminal
- Exibição colorida no terminal com feedback visual

### 🔐 Gerador de Senhas
- Gera senhas seguras e customizáveis
- Configurações disponíveis:
  - Letras maiúsculas (A-Z)
  - Letras minúsculas (a-z)
  - Números (0-9)
  - Caracteres especiais (@#%&$)
  - Comprimento da senha configurável

## 🚀 Como usar

### Pré-requisitos
- Node.js instalado (versão 14 ou superior)
- npm ou yarn

### Instalação
1. Clone ou baixe o projeto
2. Instale as dependências:
```bash
npm install
```

### Execução
```bash
npm start
```

### Interface do usuário
Ao executar o programa, você verá um menu interativo:

```
Escolha a ferramenta (1 - QRCODE ou 2 - PASSWORD): 
```

#### Para QR Code (opção 1):
1. Digite o link/URL que deseja converter
2. Escolha o tipo de QR Code:
   - `1` - Normal
   - `2` - Terminal (otimizado)

#### Para Senha (opção 2):
- O programa gerará automaticamente uma senha baseada nas configurações do arquivo `.env`

## ⚙️ Configuração

### Arquivo .env
Personalize as configurações do gerador de senhas editando o arquivo `.env`:

```env
UPPPERCASE_LETTERS=true      # Incluir letras maiúsculas
LOWERCASE_LETTERS=true       # Incluir letras minúsculas  
NUMBERS=true                 # Incluir números
SPECIAL_CHARACTERS=true      # Incluir caracteres especiais
PASSWORD_LENGTH=8            # Comprimento da senha
```

## 📦 Dependências

- **chalk**: Para colorização do terminal
- **prompt**: Para interface interativa no terminal
- **qrcode-terminal**: Para geração de QR Codes no terminal

## 📁 Estrutura do Projeto

```
gerador_de_QRCODE/
├── src/
│   ├── index.js                 # Arquivo principal
│   ├── prompts/
│   │   ├── prompt-main.js       # Menu principal
│   │   └── prompt-qrcode.js     # Prompts do QR Code
│   └── services/
│       ├── handle.js            # Handler do QR Code
│       ├── qr-code/
│       │   └── create.js        # Lógica de criação do QR Code
│       └── password/
│           ├── create.js        # Lógica de criação de senha
│           └── handle.js        # Handler de geração de senha
├── package.json
├── .env                         # Configurações
└── README.md
```

## 🎯 Exemplos de Uso

### Gerando um QR Code
```
Escolha a ferramenta (1 - QRCODE ou 2 - PASSWORD): 1
Digite o link para gerar QRCODE: https://github.com
Escolha entre o tipo de QR Code (1- NORMAL ou 2- TERMINAL): 2
```

### Gerando uma Senha
```
Escolha a ferramenta (1 - QRCODE ou 2 - PASSWORD): 2
password
Kp9#aB2x
```

## 🤝 Contribuição

Sinta-se à vontade para contribuir com melhorias, correções de bugs ou novas funcionalidades!

## 📄 Licença

Este projeto está sob a licença ISC.

---

💡 **Dica**: Mantenha o arquivo `.env` seguro e não o compartilhe publicamente se contiver configurações sensíveis.
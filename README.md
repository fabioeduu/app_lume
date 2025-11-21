# Lume - Aplicativo de Saúde Emocional

## Descrição do Projeto

Lume é um aplicativo mobile, focado em promover a saúde emocional e o bem-estar dos usuários. O app permite o registro diário de emoções, interação por chat para suporte emocional e pagina de perfil.

## Objetivos

- Facilitar o acompanhamento da saúde emocional dos usuários
- Registrar e analisar padrões de emoções e bem-estar
- Fornecer dados no perfil
- Criar um espaço seguro para comunicação e suporte emocional

## Tecnologias Utilizadas

### Frontend
- **React Native** - Framework para desenvolvimento mobile
- **Expo** - Plataforma para desenvolvimento com React Native
- **TypeScript** - Tipagem estática para JavaScript
- **Expo Router** - Navegação entre telas
- **AsyncStorage** - Armazenamento local de dados
- **Axios** - Cliente HTTP para requisições à API

### Backend
- **Java Spring Boot** - Framework para desenvolvimento de APIs
- **Banco de Dados** - Conforme especificado no repositório backend

## Telas Principais
1. **Tela de boas-vindas** - Tela inicial com botão "Começar"
2. **Tela de Login** - Autenticação de usuários
3. **Tela de Registro** - Cadastro de novos usuários
4. **Tela de Check-in Emocional** - Registro diário de emoções com histórico
5. **Tela de Chat** - Comunicação com suporte emocional
6. **Tela de Perfil** - Informações e configurações do usuário

## Estrutura de Pastas

```
lume/
├── app.json                    # Configuração Expo
├── App.tsx                     # Componente raiz
├── index.ts                    # Ponto de entrada
├── package.json               # Dependências
├── tsconfig.json              # Configuração TypeScript
├── assets/                    # Imagens, fontes e outros recursos
└── src/
    ├── api/                   # Chamadas à API
    │   ├── api.ts            # Configuração base do Axios
    │   ├── auth.ts           # Endpoints de autenticação
    │   ├── chat.ts           # Endpoints de chat
    │   ├── checkin.ts        # Endpoints de check-in
    │   └── gemini.ts         # Integração com Gemini
    ├── app/                   # Navegação Expo Router
    │   ├── _layout.tsx       # Layout principal
    │   ├── index.tsx         # Tela inicial
    │   ├── (app)/            # Grupo de rotas autenticadas
    │   │   ├── _layout.tsx
    │   │   ├── chat.tsx
    │   │   ├── checkin.tsx
    │   │   ├── index.tsx
    │   │   └── perfil.tsx
    │   └── (auth)/           # Grupo de rotas de autenticação
    │       ├── _layout.tsx
    │       ├── index.tsx
    │       ├── login.tsx
    │       └── register.tsx
    ├── components/            # Componentes reutilizáveis
    │   ├── Button.tsx
    │   ├── Chat.tsx
    │   ├── Checkin.tsx
    │   ├── Container.tsx
    │   ├── Footer.tsx
    │   ├── Home.tsx
    │   ├── Login.tsx
    │   ├── Perfil.tsx
    │   ├── Register.tsx
    │   └── Welcome.tsx
    ├── context/               # Context API
    │   └── AuthContext.tsx   # Contexto de autenticação
    ├── hooks/                 # Hooks customizados
    │   └── useStorage.ts     # Hook para AsyncStorage
    └── types/                 # Tipos TypeScript
        ├── chat.ts
        └── index.ts
```

## Instalação e Execução

### Pré-requisitos
- Node.js 16+
- npm ou yarn
- Expo CLI instalado globalmente

### Instalação do Frontend

1. Clone o repositório:
```bash
git clone https://github.com/FIAP-MOBILE-2025-Agosto/2tdspa-gs1-lume.git
cd lume
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o aplicativo:
```bash
npx expo start
```

4. Escaneie o código QR com o Expo Go ou emulador

### Configuração do Backend

O backend está disponível em: https://github.com/Wugabriel/Lume-java

1. Clone o repositório do backend:
```bash
git clone https://github.com/Wugabriel/Lume-java.git
```

2. Siga as instruções do README do backend para:
   - Configurar o banco de dados
   - Rodar localmente ou fazer deploy no Render.com

3. Após configurar o backend, atualize a URL da API:
   - Abra `src/api/auth.ts`
   - Atualize `API_BASE_URL` com a URL do seu backend

## Configuração

### Variáveis de Ambiente
Crie um arquivo `.env` na raiz do projeto (se necessário):
```
API_BASE_URL=http://localhost:8080  # URL do backend local
# ou
API_BASE_URL=https://seu-backend.render.com  # URL do backend em produção
```

### AsyncStorage (Modo Offline)
O app funciona com fallback offline usando AsyncStorage:
- Check-ins são salvos localmente enquanto o backend não está disponível
- Sincronização automática quando a conexão for restaurada

## Testes

### Fluxo de Teste Recomendado

1. **Tela de Boas-vindas**
   - Teste o botão "Começar"
   - Verifique navegação para login/registro

2. **Autenticação**
   - Teste o registro de novo usuário
   - Teste o login com credenciais válidas
   - Teste o login com credenciais inválidas

3. **Check-in**
   - Registre um novo check-in emocional
   - Visualize o histórico de check-ins
   - Delete um check-in

4. **Chat**
   - Envie uma mensagem
   - Receba resposta do chat

5. **Perfil**
   - Visualize informações do usuário
   - Faça logout

### Teste Offline
- Desative a conexão de internet
- Registre check-ins offline
- Reative a conexão e verifique sincronização

## Funcionalidades CRUD

O aplicativo implementa operações CRUD completas:

| Recurso | Create | Read | Update | Delete |
|---------|--------|------|--------|--------|
| Usuários | ✅ Registro | ✅ Login/Perfil | ✅ Edição | ✅ Exclusão |
| Check-ins | ✅ Novo | ✅ Histórico | ✅ Edição | ✅ Remoção |
| Chat | ✅ Mensagem | ✅ Histórico | - | ✅ Remoção |

## Navegação

O app utiliza navegação por abas (tabs) após autenticação:
- **Chat** - Acesso ao chat de suporte
- **Check-in** - Registro e histórico de emoções
- **Home** - Tela inicial com resumo
- **Perfil** - Informações do usuário

## Vídeo Demonstrativo

Assista ao vídeo completo demonstrando todas as funcionalidades:
[Link para o vídeo no YouTube](https://youtube.com/shorts/i_dS60YW3kY)

<<<<<<< HEAD
https://youtube.com/shorts/i_dS60YW3kY

## Requisitos FIAP Atendidos

- ✅ **5+ Telas** - 6 telas implementadas (Welcome, Login, Registro, Check-in, Chat, Perfil)
- ✅ **CRUD com API** - Operações completas com backend Java Spring Boot
- ✅ **Navegação por Abas** - Sistema de tabs para navegação principal
- ✅ **Autenticação** - Sistema de login e registro seguro
- ✅ **AsyncStorage** - Persistência de dados e funcionamento offline
- ✅ **Documentação** - README completo e comentários no código
- ✅ **Vídeo Demonstrativo** - Vídeo no YouTube

=======
>>>>>>> e8b1f23 (readmi)
## Autores

Fabio H S Eduardo - RM560416
Gabriel Wu Castro - RM560210
Renato Kenji Sugaki - RM559810

**Projeto GS - FIAP 2TDSPA - Mobile Application Development**

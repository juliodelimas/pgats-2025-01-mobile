## Configuração do Ambiente (.env)

É necessário criar um arquivo chamado `.env` na raiz do projeto antes de executar os testes.

Exemplo de conteúdo do arquivo `.env`:

```
API_SERVER=http://192.168.1.207:3000
```

O valor de `API_SERVER` deve apontar para o endereço onde a API ATD-API está em execução.

Certifique-se de ajustar este valor conforme o ambiente em que a API está rodando.

# Projeto de Automação Mobile com Appium

Este projeto é utilizado como tutorial em aula para demonstrar a automação de testes em aplicações mobile utilizando Appium, WebdriverIO e JavaScript.

## Objetivo

Automatizar testes em aplicações Android utilizando o Appium, servindo como base para aprendizado e prática em sala de aula.

## Pré-requisitos

Antes de iniciar, certifique-se de que os seguintes requisitos estejam atendidos:

## Dependência Externa: ATD-API

Este projeto depende da API ATD-API, disponível em: [https://github.com/juliodelimas/atd-2025](https://github.com/juliodelimas/atd-2025)

Certifique-se de que a API esteja instalada, configurada e em execução para que os testes automatizados funcionem corretamente.

Consulte o README do repositório da ATD-API para instruções de instalação e execução.

### 1. Java JDK
- Instale o Java Development Kit (JDK) versão 8 ou superior.
- Verifique a instalação executando `java -version` no terminal.

### 2. Android SDK
- Instale o Android Studio ou apenas o Android SDK.
- Configure o SDK Manager para baixar as plataformas e ferramentas necessárias.

### 3. Variáveis de Ambiente
- **JAVA_HOME**: Caminho para a instalação do JDK.
- **ANDROID_HOME**: Caminho para a instalação do Android SDK.
- Adicione os diretórios `platform-tools` e `tools` do Android SDK à variável `PATH`.

Exemplo de configuração no arquivo `.bash_profile`, `.zshrc` ou equivalente:

```
export JAVA_HOME=/caminho/para/jdk
export ANDROID_HOME=/caminho/para/android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/tools
```

### 4. Node.js e npm
- Instale o Node.js (recomendado: versão 16 ou superior) e o npm.
- Verifique a instalação executando `node -v` e `npm -v`.

### 5. Appium
- Instale o Appium globalmente:
  ```
  npm install -g appium
  ```
- Verifique a instalação executando `appium -v`.

### 6. WebdriverIO e Dependências do Projeto
- Instale as dependências do projeto executando:
  ```
  npm install
  ```

## Estrutura do Projeto

- `apk/` — Aplicativos Android para teste
- `test/pageobjects/` — Page Objects dos fluxos automatizados
- `test/specs/` — Scripts de teste automatizados
- `wdio.conf.js` — Configuração do WebdriverIO
- `package.json` — Dependências e scripts do projeto

## Execução dos Testes

1. Certifique-se de que um emulador Android ou dispositivo físico esteja conectado e reconhecido pelo comando:
   ```
   adb devices
   ```
2. Inicie o servidor Appium:
   ```
   appium
   ```
3. Execute os testes:
   ```
   npm run wdio
   ```

## Observações

- Este projeto é destinado exclusivamente para fins educacionais e uso em sala de aula.
- Para dúvidas ou problemas, consulte a documentação oficial do Appium, WebdriverIO e Android SDK.

---

**Instrutor:** Julio de Lima
**Ano:** 2025

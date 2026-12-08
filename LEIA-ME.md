# Missal Paulo VI — projeto Xcode (iPhone / iPad)

App que abre o HTML guardado dentro do próprio aplicativo. Funciona sem internet. Uso pessoal.

**Atenção:** para gerar um app de iPhone é preciso um **Mac com Xcode** (grátis na App Store) e um Apple ID.
Sem Mac, use a versão PWA (Safari > Compartilhar > Adicionar à Tela de Início), que não precisa de nada disso.

## Caminho A — com XcodeGen (mais rápido)
1. No Mac, abra o Terminal e instale: `brew install xcodegen`
2. Descompacte este .zip, entre na pasta `MissalPauloVI_iOS` e rode: `xcodegen`
3. Abra o arquivo `MissalPauloVI.xcodeproj` que apareceu.
4. Vá para o passo 5 abaixo.

## Caminho B — só com o Xcode, sem instalar nada
1. Xcode > **File > New > Project > iOS > App**. Product Name: `MissalPauloVI`, Interface: **SwiftUI**, Language: **Swift**. Identifier: `br.com.jf.missalpaulovi`.
2. Apague o `ContentView.swift` e o arquivo `...App.swift` que o Xcode criou. Arraste para dentro do projeto os dois arquivos da pasta `Sources` (`App.swift` e `WebView.swift`), marcando "Copy items if needed".
3. Arraste a pasta `www` para dentro do projeto, marcando **Create folder references** (a pasta aparece **azul**). Isso é essencial.
4. Em `Assets.xcassets > AppIcon`, arraste o arquivo `icon-1024.png` (está em `Assets.xcassets/AppIcon.appiconset`).
5. Em **Signing & Capabilities**, marque *Automatically manage signing* e escolha seu **Team** (seu Apple ID pessoal serve: Xcode > Settings > Accounts > Add Apple ID).

## Instalar no iPhone
1. Conecte o iPhone ao Mac por cabo e, no iPhone, ative **Ajustes > Privacidade e Segurança > Modo Desenvolvedor**.
2. No Xcode, escolha o seu iPhone no topo e clique em ▶.
3. No primeiro uso, no iPhone: **Ajustes > Geral > VPN e Gerenciamento de Dispositivo** e confie no seu perfil.
- Com Apple ID gratuito o app instalado vale **7 dias** e depois é só rodar de novo pelo Xcode. Com a conta paga de desenvolvedor (US$ 99/ano) vale um ano e pode ir ao TestFlight.

## O que tem aqui
- `www/` — o(s) HTML(s) do app. Para atualizar o conteúdo, troque o arquivo e rode de novo.
- `Sources/` — o código (SwiftUI + WKWebView). Deslizar da borda esquerda da tela volta uma página.
- Identificador do app: `br.com.jf.missalpaulovi`.

Este projeto foi montado sem abrir no Xcode (aqui não há Mac). Se aparecer erro, copie a mensagem e me mande.

# Diário de Fotos

Aplicativo mobile em **React Native** desenvolvido no **Expo Snack** que utiliza a **câmera do dispositivo** para tirar fotos e exibi-las em uma galeria, com opção de excluir.

Trabalho prático da disciplina de Desenvolvimento Mobile (Prof. Dionésio).

## Link do Snack

https://snack.expo.dev/@gustavobuled/camera-e-galeria

## Tecnologia utilizada

- **Recurso nativo:** câmera (`expo-camera`)
- **Navegação:** `@react-navigation/native` e `@react-navigation/native-stack`
- **Estado:** hooks do React (`useState`, `useRef`)

## Funcionalidades

- Abre a câmera do dispositivo (traseira ou frontal)
- Tira fotos e as guarda na galeria do app
- Mostra a quantidade de fotos no botão de acesso à galeria
- Exibe as fotos na tela de galeria
- Permite excluir fotos
- Trata o caso de **permissão da câmera negada**, exibindo uma mensagem ao usuário em vez de gerar erro

## Telas

| Tela | Descrição |
|------|-----------|
| **Câmera** | Pré-visualização da câmera, botões para virar a câmera, tirar foto e ir para a galeria |
| **Galeria** | Lista as fotos tiradas, com botão de excluir em cada uma |

## Como executar

1. Acesse o link do Snack acima.
2. Para testar no celular, instale o aplicativo **Expo Go** e leia o QR Code em **My Device**.
3. Aceite a permissão da câmera quando solicitado.

Também é possível testar pelo emulador Android/iOS da própria página do Snack.

## Observações

- As fotos ficam armazenadas apenas em memória. Ao fechar o aplicativo, elas são apagadas.
- A câmera funciona melhor no celular com o Expo Go do que na prévia web do Snack.

## Autor

**Gustavo** (preencha com seu nome completo e turma)

# Bússola do Bar 🍺🧭

Web app para celular com uma bússola que aponta para o bar mais próximo, com mapa, notas e preços.
Disponível para Florianópolis, São José, Palhoça e Jaraguá do Sul.

## Funcionalidades

- **Bússola em tempo real:** usa o GPS e o sensor de direção do celular para apontar para o bar mais próximo, com a distância.
- **Lista de bares mais próximos:** ordenada pela distância, com busca por nome ou bairro. Tocando num bar, a bússola passa a apontar para ele.
- **Mapa** (Leaflet + OpenStreetMap) com todos os bares da cidade e a sua posição.
- **Rota no Google Maps:** a pé para bares a menos de 2 km, de carro para os mais distantes.
- **Sem GPS?** Dá para escolher o bairro e ver os bares mais próximos dali.
- **Três idiomas:** português, inglês e espanhol, conforme o idioma do navegador.
- **Privacidade:** a localização é usada só no aparelho, nunca é enviada nem guardada. Há tela de consentimento, termos de uso, confirmação de maioridade e opção de revogar o consentimento a qualquer momento.

## Tecnologias

HTML, CSS e JavaScript puro, sem framework e sem etapa de build. Mapa com [Leaflet](https://leafletjs.com) e OpenStreetMap. Hospedado na Vercel.

## Como rodar

O app carrega os bares de um arquivo `bares.json`, então precisa ser aberto por um servidor (não direto como arquivo):

```bash
npx serve .
```

Depois abra o endereço que aparecer no terminal e escolha a cidade. A bússola só funciona no celular, que tem o sensor de direção. No computador, dá para escolher o bairro manualmente.

## Estrutura (uma pasta por cidade)

```
index.html            escolha da cidade
termos.html           termos de uso e de uso da localização (compartilhado)
shared/app.js         código do app (compartilhado)
shared/app.css        estilos (compartilhado)
florianopolis/        index.html + city.js (configuração) + bares.json
palhoca/              index.html + city.js (configuração) + bares.json
saojose/              index.html + city.js (configuração) + bares.json
jaraguadosul/         index.html + city.js (configuração) + bares.json
```

URLs no Vercel: `/florianopolis/`, `/palhoca/`, `/saojose/` e `/jaraguadosul/`.

### Adicionar uma cidade
1. Copie a pasta `palhoca/` com o nome da nova cidade.
2. Edite `city.js` (nome, região exibida, centro do mapa; `flp` é o contorno opcional do município).
3. Preencha `bares.json` e adicione um link em `index.html`.

## Sobre o desenvolvimento

Projeto pessoal de Alexandre Lessa, desenvolvido com auxílio de inteligência artificial na escrita do código.

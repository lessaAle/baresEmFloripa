# Bússola do Bar 🍺🧭

Bússola para celular que aponta para o bar mais próximo, com mapa, notas e preços.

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

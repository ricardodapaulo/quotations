# [Un]Titled — livro de citações

Aplicação web onde cada leitor compõe o seu próprio livro de citações sobre inteligência artificial e prática criativa, escolhendo palavras-chave. No fim, o livro pode ser impresso em A5.

## Como correr

Abre o `index.html` no browser (duplo clique). Não é preciso servidor nem instalar nada.

A app também funciona no GitHub Pages: publica a pasta tal como está.

## Estrutura

```
untitled_web.md        fonte única: citações, palavras-chave, traduções, justificações, notas
scripts/parse.py       converte o markdown em data/ e valida os dados
data/citacoes.json     dados gerados (não editar à mão)
data/citacoes.js       os mesmos dados, para a app abrir sem servidor
src/motor.js           a lógica (sem DOM; testável em Node)
src/app.js             a interface
src/style.css          estilos de ecrã e de impressão A5
assets/fundo.png       imagem de fundo (com overlay preto a 50% no CSS)
tests/motor.test.js    testes do motor
index.html
```

## Design

Segue os ecrãs do Figma (frame 1440 × 820). A interface e as citações estão em inglês (texto original).

- Fontes: Roboto em toda a interface; Roboto Condensed nas notas (referência de cada citação); Cormorant Garamond Italic só no texto das citações.
- Nome do site: Roboto SemiBold 36/44, sem espaçamento entre letras, igual em desktop e mobile.
- Leitura: as citações escolhidas ficam num scroll vertical sem dissolve (o texto passa por trás da barra do topo, que não tem fundo); as setas ↑ ↓ (a partir da 2.ª citação) navegam entre elas.
- As palavras-chave para a citação seguinte são clicáveis no próprio texto da citação (sem botões).
- "Create Book" só aparece a partir da 5.ª citação. Abre o preview do livro (páginas A5, modelo provisório); "Print" imprime ou guarda em PDF.
- O ícone das aspas abre o About: resumo do projeto e referências bibliográficas.

As fontes vêm do Google Fonts (é preciso ligação à internet; sem ela o browser usa fontes de substituição).

## Testes

Precisa de Node.js 18 ou mais recente:

```
node --test tests/
```

## A lógica

A única regra é a probabilidade, calculada só com as palavras-chave. Autor, capítulo e ordem das citações não entram em nenhum cálculo.

Cada citação tem 3 palavras-chave por ordem de importância, com pesos 1.0 (1.ª), 0.8 (2.ª) e 0.6 (3.ª). `W(k, q)` é o peso da palavra `k` na citação `q` (0 se não a tiver).

1. **Probabilidade.** Quando o leitor escolhe a palavra `k`, as candidatas são as citações ainda por ler que têm `k`:
   `P(q | k) = W(k, q) ÷ Σ W(k, ·)` sobre essas candidatas.
2. **Escolha.** Mostra-se a citação com a probabilidade mais alta.
3. **Empate.** Ganha a que partilha mais palavras com as citações já lidas (a memória do leitor; as mais recentes contam mais):
   `mem(q) = Σ_r 0.6^r · Σ_x W(x, H[r]) · W(x, q)`, com `r = 0` a última citação lida.
   Se o empate continuar, sorteio.
4. **Sem saída.** Se já não houver citações por ler com `k`, usam-se as palavras que costumam aparecer junto com `k`:
   `S(k, x) = Σ_q W(k, q) · W(x, q)` e `base(q) = Σ_x W(x, q) · S(k, x)`; depois `P(q) = base(q) ÷ Σ base`.
5. Nenhuma citação se repete no mesmo livro.

### Exemplo

Livro vazio, o leitor escolhe **Labour**. Há 5 citações com Labour:

| Citação | Lugar de Labour | W | P |
|---|---|---|---|
| Q21 | 1.º | 1.0 | 1.0 ÷ 3.8 = 26,3% |
| Q05 | 2.º | 0.8 | 0.8 ÷ 3.8 = 21,1% |
| Q20 | 2.º | 0.8 | 0.8 ÷ 3.8 = 21,1% |
| Q04 | 3.º | 0.6 | 0.6 ÷ 3.8 = 15,8% |
| Q16 | 3.º | 0.6 | 0.6 ÷ 3.8 = 15,8% |

Soma dos pesos: 1.0 + 0.8 + 0.8 + 0.6 + 0.6 = 3.8. Aparece a **Q21**.

O leitor escolhe depois **Data** (aparece a Q04: Data, Bias, Labour) e a seguir **Agency**. Três citações têm Agency em 1.º lugar (Q13, Q15, Q24), todas com P = 1.0 ÷ 4.2 = 23,8%. O empate desfaz-se pela memória, com H = [Q21, Q04]:

- Q13 (Agency, Data, Craft) partilha **Data** com Q04 (r = 0): 1.0 × 0.8 = 0.8; e com Q21 (r = 1): 0.6 × (0.8 × 0.8) = 0.384. mem = 1.184.
- Q15 e Q24 não partilham palavras com o livro: mem = 0.

Aparece a **Q13**.

## Alterar citações ou palavras-chave

1. Edita o `untitled_web.md` (cópia de `Untitled_web_InDesign.md`), mantendo o formato de cada citação: `### Qnn — Autor, Ano`, blocos `::: palavras-chave`, `::: traducao`, `::: nota` e o texto original em linhas começadas por `> `. No texto original, marca o trecho de cada palavra-chave:
   - `<u>**palavra**</u>` quando a palavra aparece no texto;
   - `<u>excerto</u>` quando não aparece (o excerto onde o conceito se identifica).

   Por baixo, uma linha por palavra-chave:
   - `- Palavra — no texto: <u>**“palavra”**</u> / <u>**«palavra PT»**</u>`;
   - `- Palavra — não aparece no texto; identificável em: <u>“excerto EN”</u> / <u>«excerto PT»</u>`.
2. Corre `python3 scripts/parse.py`.

Na leitura, cada palavra-chave é clicável no próprio texto da citação, exatamente no trecho marcado. O script guarda essas posições (`start`, `end`) e valida que cada palavra-chave tem o seu trecho marcado e que não há trechos marcados a mais.

O script valida os dados e não escreve nada se encontrar um erro: 25 citações; 3 palavras-chave por citação com pesos 1.0, 0.8, 0.6; 24 palavras diferentes; cada palavra em pelo menos 2 citações; cada palavra ou excerto marcado no texto original em inglês.

Se mudares o número de citações ou de palavras, ajusta as constantes no início de `scripts/parse.py` e os valores esperados nos testes.

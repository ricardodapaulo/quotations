# Prompt para o Claude Code — [Un]Titled, livro de citações

> Coloca este ficheiro e o `untitled-citacoes.md` na pasta do projeto e escreve ao Claude Code:
> **"Lê PROMPT-claude-code.md e segue as instruções."**

---

## Objetivo

Construir uma aplicação web onde cada leitor compõe o seu próprio livro de citações sobre inteligência artificial e prática criativa, escolhendo palavras-chave. No fim, o leitor imprime o livro.

O ficheiro `untitled-citacoes.md` (nesta pasta) contém as 25 citações, as palavras-chave de cada uma, as traduções, as justificações e as referências. É a única fonte de dados: não inventes, não alteres nem reordenes citações ou palavras-chave.

Antes de escrever código, lê o `untitled-citacoes.md` inteiro e apresenta-me um plano curto (estrutura de ficheiros, stack e passos). Por defeito usa uma app estática em HTML, CSS e JavaScript, sem backend e sem framework, a não ser que eu diga o contrário. Espera pela minha aprovação do plano antes de começar.

---

## 1. Dados

Escreve um script (`scripts/parse.js` ou `.py`) que converte o `untitled-citacoes.md` em `data/citacoes.json`.

O formato de cada citação no markdown é:

```
### Q01 — Zylinska, 2020
**Palavras-chave:** Intelligence (1.º, 1.0) · Critique (2.º, 0.8) · Hype (3.º, 0.6)
> texto original em inglês
**Tradução:** texto em português
**Justificação das palavras-chave:**
- Intelligence: “excerto”
...
**Referência:** Zylinska, Joanna. 2020. AI Art: Machine Visions and Warped Dreams, Open Humanities Press
```

Estrutura do JSON:

```json
{
  "keywords": ["Agency", "..."],
  "quotes": [
    {
      "id": "Q01",
      "author": "Zylinska",
      "year": 2020,
      "speaker": null,
      "text": "original EN",
      "text_pt": "tradução PT",
      "source": "referência completa",
      "keywords": [{"k": "Intelligence", "w": 1.0, "evidence": "..."}, {"k": "...", "w": 0.8}, {"k": "...", "w": 0.6}]
    }
  ]
}
```

O script tem de validar e falhar com mensagem clara se alguma condição não se cumprir:

- há exatamente 25 citações;
- cada citação tem exatamente 3 palavras-chave, com pesos 1.0, 0.8 e 0.6, por esta ordem;
- há 24 palavras-chave diferentes;
- cada palavra-chave aparece em pelo menos 2 citações;
- cada excerto de justificação existe literalmente no texto original da citação.

---

## 2. Motor (a lógica): `src/motor.js`

Módulo puro, sem DOM, testável em Node. **A única regra é a probabilidade, calculada só com as palavras-chave.**

### Notação

- `W(k, q)` = peso da palavra `k` na citação `q`: 1.0 se for a 1.ª palavra, 0.8 se for a 2.ª, 0.6 se for a 3.ª, 0 se não tiver.
- `H` = lista ordenada das citações já no livro (a última é a mais recente).
- `k` = palavra escolhida pelo leitor.
- “Por ler” = citações que não estão em `H`.

### `next(k, H)` → `{ quote, ranking, direct }`

1. **Caso normal:** existe pelo menos uma citação por ler com `W(k, q) > 0`.
   - Candidatas: só as citações por ler com `W(k, q) > 0`.
   - `base(q) = W(k, q)`.
2. **Caso sem saída:** nenhuma citação por ler tem `k`.
   - Co-ocorrência entre palavras: `S(a, b) = Σ_q W(a, q) · W(b, q)`, para `a ≠ b`.
   - `base(q) = Σ_{x ∈ palavras de q} W(x, q) · S(k, x)`, para todas as citações por ler.
   - Candidatas: as que têm `base > 0`. Se nenhuma tiver, todas as citações por ler, com `base = 1`.
3. **Probabilidade:** `P(q) = base(q) / Σ base` sobre as candidatas. As probabilidades somam 1.
4. **Memória do leitor**, usada só para desempatar:
   `mem(q) = Σ_{r=0}^{|H|-1} 0.6^r · Σ_{x ∈ palavras de H[r]} W(x, H[r]) · W(x, q)`
   em que `r = 0` é a citação lida mais recentemente.
5. **Ordenação e escolha:**
   - ordena por `P` (descendente);
   - em empate de `P`, ordena por `mem` (descendente);
   - em empate de `P` e de `mem`, sorteio aleatório uniforme.

   A citação mostrada é a primeira da lista. Compara valores com tolerância de 1e-9.
6. Devolve `ranking` (todas as candidatas com `id`, `P` e `mem`, já ordenadas) e `direct` (true no caso normal).

Regras adicionais:

- Nunca repetir uma citação no mesmo livro.
- O livro termina quando o leitor decide ou quando as 25 citações foram usadas.
- Não usar autor, capítulo, secção ou ordem do PDF em nenhum cálculo.

---

## 3. Interface (português de Portugal)

As palavras-chave aparecem sempre em inglês. Nos ecrãs de leitura e no livro, as citações aparecem em português (`text_pt`).

1. **Início:** título “[Un]Titled”, uma frase de instrução e as 24 palavras-chave em botões, por ordem alfabética.
2. **Leitura:**
   - em cima: progresso (“Citação N de 25”) e os botões “Voltar” e “Terminar livro”;
   - “Escolheste <palavra>”;
   - a citação em destaque;
   - por baixo, a nota bibliográfica;
   - as 3 palavras-chave da citação como botões, com o texto “Escolhe uma destas palavras para a próxima citação:”. Clicar numa leva à citação seguinte;
   - um painel recolhível “Porque apareceu esta citação?”, que mostra a fórmula e as primeiras 6 candidatas com o lugar da palavra (1.º/2.º/3.º), o autor, o início da citação e a percentagem.
3. **Não mostrar capítulos, secções nem índice** em lado nenhum: o livro é construído pelo leitor.
4. **Fim:** lista das citações pela ordem escolhida, cada uma com a sua nota, e os botões “Imprimir”, “Copiar livro”, “Continuar a ler” e “Novo livro”.

### Notas bibliográficas

Formato: `[n] Apelido, Nome. Ano. Título, Publicação`, ou seja, o campo `source`.

Numera as fontes pela ordem em que cada uma aparece pela primeira vez no livro do leitor. Uma fonte que se repete mantém o mesmo número. Não uses os números do PDF original.

### Versão para imprimir

- Página A5 (`@page { size: 148mm 210mm }`).
- **Capa:** “[Un]Titled”, o subtítulo “Perspetivas sobre a inteligência artificial e a prática criativa”, “O meu livro de citações”, o número de citações, a data e o percurso de palavras escolhidas (ex.: Agency → Commons → Labour).
- **Uma citação por página:** texto em PT, número da página, a palavra que levou até ela e a nota bibliográfica em rodapé, seguida de “(tradução nossa)”.
- **Última página:** “Referências”, com a lista numerada das fontes usadas.
- O botão “Imprimir” chama `window.print()`. O CSS de impressão esconde tudo exceto as páginas do livro.

---

## 4. Testes (`tests/motor.test.js`, com `node --test` ou Vitest)

Todos têm de passar:

1. **Labour, livro vazio:** as candidatas são as 5 citações com Labour: uma em 1.º lugar (P = 1.0/3.8 ≈ 26.3%), duas em 2.º (0.8/3.8 ≈ 21.1% cada) e duas em 3.º (0.6/3.8 ≈ 15.8% cada). Aparece a que tem Labour em 1.º lugar (Q21).
2. **Agency, livro vazio:** 3 citações com P = 1.0/4.2 (≈23.8%) e 2 com P = 0.6/4.2 (≈14.3%). A citação mostrada é uma das três com Agency em 1.º lugar.
3. **Invariante (3000 percursos aleatórios de 25 passos):** sempre que existe uma citação por ler com `k`, a citação mostrada tem o maior `W(k, q)` disponível.
4. **Sem repetições:** em qualquer percurso, as citações nunca se repetem e ao fim de 25 passos estão todas usadas.
5. **Caso sem saída:** depois de usadas todas as citações com uma palavra, escolher essa palavra devolve `direct = false` e uma citação válida.
6. **Contagem de livros:** contando todas as sequências distintas possíveis (incluindo todos os ramos de empate), há 25 livros de 1 citação, 80 de 2, 225 de 3, 639 de 4 e 1715 de 5. Estes valores são uma referência: se der diferente, explica-me porquê antes de alterar a lógica.

---

## 5. Entregáveis

- `scripts/parse.*` e `data/citacoes.json`, gerado e validado;
- `src/motor.js`, com comentários a explicar cada passo da fórmula;
- `index.html`, `src/app.js` e `src/style.css`;
- `tests/motor.test.js`, com os testes todos a passar;
- `README.md`, em português, com: como correr, a explicação da lógica com um exemplo numérico, e como alterar citações ou palavras-chave (editar o markdown e voltar a correr o parse).

## 6. Como trabalhar

- Avança por fases: dados → motor + testes → interface → impressão.
- No fim de cada fase, mostra-me o que fizeste e o resultado dos testes.
- Se alguma coisa nesta especificação for ambígua ou contraditória, pergunta antes de decidir.
- Não acrescentes regras ao modelo, por exemplo autor, aleatoriedade fora dos empates ou pesos extra, sem a minha aprovação.

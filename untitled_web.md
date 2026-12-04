# [Un]Titled — citações e palavras-chave

## Contexto

[Un]Titled — Perspectives on Artificial Intelligence and Creative Practice é um projeto sobre a inteligência artificial que hoje produz imagens, textos e obras, e sobre o que isso faz ao trabalho de quem cria. Reúne 25 citações de investigadores, artistas e designers (Pasquinelli, Zylinska, Grba, Ploin et al., Zeilinger, Lorusso, Hernández-Ramírez & Ferreira).

### A aplicação

Cada leitor compõe o seu próprio livro de citações. Não há índice nem capítulos fixos.

1. O leitor escolhe uma palavra-chave numa lista das 24 palavras únicas (25 citações × 3 palavras = 75, que dão 24 palavras diferentes).

2. O sistema mostra a citação mais provável para essa palavra.

3. Por baixo da citação aparecem as suas 3 palavras-chave; a que o leitor escolher decide a citação seguinte.

4. O leitor termina quando quiser (ou ao fim das 25) e imprime o livro, com uma nota bibliográfica por citação.

### O modelo

A única regra é a probabilidade, calculada só com as palavras-chave.

• Cada citação tem 3 palavras-chave por ordem de importância: 1.º = tema principal (peso 1.0), 2.º = ângulo (0.8), 3.º = complemento (0.6). Os pesos não são percentagens; são multiplicadores relativos à 1.ª palavra.

• Probabilidade de cada citação ainda por ler, dada a palavra escolhida k: P(q | k) = peso de k em q ÷ soma dos pesos de k em todas as citações por ler que têm k.

• Mostra-se sempre a citação com a probabilidade mais alta (primeiro onde k está em 1.º lugar, depois em 2.º, depois em 3.º).

• Empate: ganha a que partilha mais palavras-chave com as citações já lidas (memória do leitor; as mais recentes contam mais). Se o empate persistir, sorteio.

• Se já não houver citações por ler com k: a probabilidade passa a ser calculada pelas palavras que costumam aparecer junto com k nas mesmas citações.

• Nenhuma citação se repete no mesmo livro. Com estas regras existem cerca de 1 250 milhões de livros completos diferentes (≈ 5 000 milhões contando livros mais curtos).

### Palavras-chave

Em inglês; não têm de estar literalmente no texto, mas cada uma é justificada por um excerto da citação (indicado abaixo). Cada palavra liga pelo menos 2 citações.

Em cada citação indica-se, para cada palavra-chave, se ela aparece no texto original. Quando aparece, a palavra está sublinhada e a negrito na citação e na tradução. Quando não aparece, o excerto onde o conceito pode ser identificado está apenas sublinhado. Em ambos os casos, a indicação repete-se na lista abaixo de cada citação. Cada palavra-chave corresponde a uma parte diferente do texto, sem repetições.

Vocabulário (24): Agency, Anthropomorphism, Authorship, Automation, Bias, Collaboration, Commons, Craft, Creativity, Critique, Data, Designer, Future, Human, Hype, Imitation, Intelligence, Labour, Machine, Norm, Opacity, Ownership, Statistics, Value

### Notas bibliográficas

Numeradas pela ordem em que cada fonte aparece no livro do leitor (ex.: [1] Pasquinelli, Matteo. 2019. How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence, Spheres #5). As traduções portuguesas são nossas.

## As 25 citações

### Q01 — Zylinska, 2020

::: palavras-chave
Intelligence (1.º, 1.0) · Critique (2.º, 0.8) · Hype (3.º, 0.6)
:::

::: print
Print: I. [Un]Intelligent — What We Call Intelligence
:::

> Indeed, ‘so-called’ is one of these qualifiers that should be inserted into <u>most pronouncements about AI</u>, starting from the very notion of <u>**intelligence**</u> […]. It is because intelligence is actually something of a blind spot of the AI field, with its foundational concept either <u>taken for granted without too much interrogation</u> or moulded at will and then readjusted depending on the direction the research has taken.

::: traducao
De facto, «dita» é um daqueles qualificativos que deveriam ser inseridos na <u>maior parte das afirmações sobre a IA</u>, a começar pela própria noção de <u>**inteligência**</u> […]. Isto porque a inteligência é, na verdade, uma espécie de ponto cego do campo da IA: o seu conceito fundador é ou <u>tomado como garantido, sem grande questionamento</u>, ou moldado à vontade e depois reajustado consoante a direção que a investigação tomou.
:::

- Intelligence — no texto: <u>**“intelligence”**</u> / <u>**«inteligência»**</u>
- Critique — não aparece no texto; identificável em: <u>“taken for granted without too much interrogation”</u> / <u>«tomado como garantido, sem grande questionamento»</u>
- Hype — não aparece no texto; identificável em: <u>“most pronouncements about AI”</u> / <u>«maior parte das afirmações sobre a IA»</u>

::: nota
Zylinska, Joanna. 2020. AI Art: Machine Visions and Warped Dreams, Open Humanities Press
:::

### Q02 — Pasquinelli, 2019

::: palavras-chave
Statistics (1.º, 1.0) · Intelligence (2.º, 0.8) · Hype (3.º, 0.6)
:::

::: print
Print: I. [Un]Intelligent — Intelligence or Statistics?
:::

> Just scraping the surface of <u>AI marketing</u>, one finds a complex <u>**statistical**</u> construct to examine. How are these statistical models constructed? How accurate and reliable are they? What is the relation between statistical models and human <u>**intelligence**</u>? In fact, it would do good to reformulate the naive question ‘Can a machine think?’ into the theoretically sounder question ‘Can a statistical model think?’

::: traducao
Basta raspar a superfície do <u>marketing da IA</u> para encontrar um complexo construto <u>**estatístico**</u> a examinar. Como são construídos estes modelos estatísticos? Quão precisos e fiáveis são? Qual é a relação entre os modelos estatísticos e a <u>**inteligência**</u> humana? Na verdade, seria útil reformular a pergunta ingénua «Pode uma máquina pensar?» na pergunta, teoricamente mais sólida, «Pode um modelo estatístico pensar?»
:::

- Statistics — no texto: <u>**“statistical”**</u> / <u>**«estatístico»**</u>
- Intelligence — no texto: <u>**“intelligence”**</u> / <u>**«inteligência»**</u>
- Hype — não aparece no texto; identificável em: <u>“AI marketing”</u> / <u>«marketing da IA»</u>

::: nota
Pasquinelli, Matteo. 2019. How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence, Spheres #5
:::

### Q03 — Grba, 2021

::: palavras-chave
Hype (1.º, 1.0) · Future (2.º, 0.8) · Critique (3.º, 0.6)
:::

::: print
Print: I. [Un]Intelligent — Intelligence or Statistics?
:::

> All branches of the creative AI face a temptation to exploit the ideological authority of digital paradigm and heightened socioeconomic attention to the field. It sometimes leads to <u>overpromising or overstating</u> in AI science and business (prompting hyperbolic media reports), to manipulative strategies in AI art, to <u>dubious speculations about the AI’s capabilities</u> or consequences, and to extreme <u>**futuristic**</u> scenarios, either catastrophic or utopian.

::: traducao
Todos os ramos da IA criativa enfrentam a tentação de explorar a autoridade ideológica do paradigma digital e a crescente atenção socioeconómica dada ao campo. Isso leva por vezes a <u>prometer ou a afirmar em excesso</u> na ciência e nos negócios da IA (dando origem a notícias hiperbólicas nos media), a estratégias manipuladoras na arte com IA, a <u>especulações duvidosas sobre as capacidades</u> ou as consequências da IA e a cenários <u>**futuristas**</u> extremos, catastróficos ou utópicos.
:::

- Hype — não aparece no texto; identificável em: <u>“overpromising or overstating”</u> / <u>«prometer ou a afirmar em excesso»</u>
- Future — no texto: <u>**“futuristic”**</u> / <u>**«futuristas»**</u>
- Critique — não aparece no texto; identificável em: <u>“dubious speculations about the AI’s capabilities”</u> / <u>«especulações duvidosas sobre as capacidades»</u>

::: nota
Grba, Dejan. 2021. Brittle Opacity: Ambiguities of the Creative AI, 9th Conference on Computation, Communication, Aesthetics & X
:::

### Q04 — Pasquinelli, 2019

::: palavras-chave
Data (1.º, 1.0) · Bias (2.º, 0.8) · Labour (3.º, 0.6)
:::

::: print
Print: II. [Un]Neutral — Biases: of the World, of the Data, of the Algorithm
:::

> Machine intelligence is trained on vast datasets that are accumulated in ways <u>neither technically neutral or socially impartial</u>. Neutral <u>**data**</u> do not exist, as they are dependent on individual <u>**labour**</u>, personal data and social behaviours that accrue over long periods of time, from extended networks and diverse cultural taxonomies. Training data are probably the most important factor in the quality of the ‘intelligence’ that machine learning algorithms extract.

::: traducao
A inteligência das máquinas é treinada com vastos conjuntos de <u>**dados**</u> acumulados de formas que <u>não são tecnicamente neutras nem socialmente imparciais</u>. Não existem dados neutros, pois dependem do <u>**trabalho**</u> individual, de dados pessoais e de comportamentos sociais que se acumulam ao longo de longos períodos, a partir de redes extensas e de taxonomias culturais diversas. Os dados de treino são provavelmente o fator mais importante para a qualidade da «inteligência» que os algoritmos de aprendizagem automática extraem.
:::

- Data — no texto: <u>**“data”**</u> / <u>**«dados»**</u>
- Bias — não aparece no texto; identificável em: <u>“neither technically neutral or socially impartial”</u> / <u>«não são tecnicamente neutras nem socialmente imparciais»</u>
- Labour — no texto: <u>**“labour”**</u> / <u>**«trabalho»**</u>

::: nota
Pasquinelli, Matteo. 2019. How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence, Spheres #5
:::

### Q05 — Pasquinelli, 2023

::: palavras-chave
Bias (1.º, 1.0) · Labour (2.º, 0.8) · Automation (3.º, 0.6)
:::

::: print
Print: II. [Un]Neutral — Biases: of the World, of the Data, of the Algorithm
:::

> The class, gender, and racial <u>**bias**</u> that AI systems notoriously amplify should not only be considered a technical flaw, but an intrinsic discriminatory feature of <u>**automation**</u> in a capitalist context. The impact of AI bias is not limited to social oppression: it also leads to an implicit imposition of <u>**labour**</u> and knowledge hierarchies that reinforces the polarisation of skilled and unskilled workers in the job market.

::: traducao
Os <u>**enviesamentos**</u> de classe, de género e raciais que os sistemas de IA notoriamente amplificam não devem ser considerados apenas uma falha técnica, mas uma característica discriminatória intrínseca da <u>**automação**</u> num contexto capitalista. O impacto do enviesamento da IA não se limita à opressão social: leva também a uma imposição implícita de hierarquias de <u>**trabalho**</u> e de conhecimento que reforça a polarização entre trabalhadores qualificados e não qualificados no mercado de trabalho.
:::

- Bias — no texto: <u>**“bias”**</u> / <u>**«enviesamentos»**</u>
- Labour — no texto: <u>**“labour”**</u> / <u>**«trabalho»**</u>
- Automation — no texto: <u>**“automation”**</u> / <u>**«automação»**</u>

::: nota
Pasquinelli, Matteo. 2023. The Eye of the Master: A Social History of Artificial Intelligence, Verso
:::

### Q06 — Pasquinelli, 2019

::: palavras-chave
Opacity (1.º, 1.0) · Machine (2.º, 0.8) · Critique (3.º, 0.6)
:::

::: print
Print: II. [Un]Neutral — Seeing Like a Machine
:::

> Outside computer science, “black box” has become a generic metaphor to indicate the seeming complexity of AI systems as they can appear inscrutable and <u>**opaque**</u>, if not alien and out of control. Projects such as Explainable Artificial Intelligence, Interpretable Deep Learning and Heatmapping among other have demonstrated, however, that it is possible to <u>break into the “black box”</u> and to make its <u>obscure chain of computation</u> interpretable to the users.

::: traducao
Fora das ciências da computação, «caixa negra» tornou-se uma metáfora genérica para indicar a aparente complexidade dos sistemas de IA, que podem parecer inescrutáveis e <u>**opacos**</u>, quando não estranhos e fora de controlo. Projetos como a Inteligência Artificial Explicável, a Aprendizagem Profunda Interpretável e o Heatmapping, entre outros, demonstraram, no entanto, que é possível <u>abrir a «caixa negra»</u> e tornar a sua <u>obscura cadeia de computação</u> interpretável para os utilizadores.
:::

- Opacity — no texto: <u>**“opaque”**</u> / <u>**«opacos»**</u>
- Machine — não aparece no texto; identificável em: <u>“obscure chain of computation”</u> / <u>«obscura cadeia de computação»</u>
- Critique — não aparece no texto; identificável em: <u>“break into the “black box””</u> / <u>«abrir a «caixa negra»»</u>

::: nota
Pasquinelli, Matteo. 2019. How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence, Spheres #5
:::

### Q07 — Ploin et al. (citando Jake Elwes), 2022

::: palavras-chave
Opacity (1.º, 1.0) · Creativity (2.º, 0.8) · Machine (3.º, 0.6)
:::

::: print
Print: II. [Un]Neutral — Seeing Like a Machine
:::

> Right now, we are <u>teaching computers to see</u>, and then, for artists, reverse engineering that to <u>find hacks and poetry</u> in the way that we are teaching computers to see the world. I just think there is something a bit beyond there than just using a random system, although it might just be how complex the algorithm’s becoming. <u>It’s no longer interpretable</u>. (Jake Elwes)

::: traducao
Neste momento, estamos a <u>ensinar os computadores a ver</u> e depois, para os artistas, a fazer engenharia inversa disso para <u>encontrar truques e poesia</u> na forma como estamos a ensinar os computadores a ver o mundo. Acho que há ali algo um pouco para lá de simplesmente usar um sistema aleatório, embora talvez seja apenas a complexidade que o algoritmo está a ganhar. <u>Já não é interpretável</u>. (Jake Elwes)
:::

- Opacity — não aparece no texto; identificável em: <u>“It’s no longer interpretable”</u> / <u>«Já não é interpretável»</u>
- Creativity — não aparece no texto; identificável em: <u>“find hacks and poetry”</u> / <u>«encontrar truques e poesia»</u>
- Machine — não aparece no texto; identificável em: <u>“teaching computers to see”</u> / <u>«ensinar os computadores a ver»</u>

::: nota
Ploin, Anne, Rebecca Eynon, Isis Hjorth, and Michael A. Osborne. 2022. AI and the Arts: How Machine Learning Is Changing Artistic Work, Oxford Internet Institute
:::

### Q08 — Grba, 2021

::: palavras-chave
Anthropomorphism (1.º, 1.0) · Hype (2.º, 0.8) · Bias (3.º, 0.6)
:::

::: print
Print: II. [Un]Neutral — Anthropomorphism
:::

> <u>**Anthropomorphism**</u> is perhaps the creative AI’s most pronounced ambiguity. It is a tendency to <u>fictionalize the existing narrow AI as the artificial general intelligence</u> (AGI) charged with polar attributes (subjugation vs benevolence) rather than making better efforts to detect and correct in it a full spectrum of elusive human weaknesses, contradictions and <u>**biases**</u> that reflect in every technology […]. In various modes, it influences the work in creative AI and its cultural representation.

::: traducao
O <u>**antropomorfismo**</u> é talvez a ambiguidade mais marcada da IA criativa. É a tendência para <u>ficcionar a IA restrita que existe como uma inteligência artificial geral</u> (AGI) carregada de atributos extremos (subjugação versus benevolência), em vez de nos esforçarmos mais por detetar e corrigir nela todo o espectro de fraquezas, contradições e <u>**enviesamentos**</u> humanos, difíceis de apanhar, que se refletem em todas as tecnologias […]. De vários modos, influencia o trabalho na IA criativa e a sua representação cultural.
:::

- Anthropomorphism — no texto: <u>**“Anthropomorphism”**</u> / <u>**«antropomorfismo»**</u>
- Hype — não aparece no texto; identificável em: <u>“fictionalize the existing narrow AI as the artificial general intelligence”</u> / <u>«ficcionar a IA restrita que existe como uma inteligência artificial geral»</u>
- Bias — no texto: <u>**“biases”**</u> / <u>**«enviesamentos»**</u>

::: nota
Grba, Dejan. 2021. Brittle Opacity: Ambiguities of the Creative AI, 9th Conference on Computation, Communication, Aesthetics & X
:::

### Q09 — Hernández-Ramírez & Ferreira, 2024

::: palavras-chave
Anthropomorphism (1.º, 1.0) · Statistics (2.º, 0.8) · Machine (3.º, 0.6)
:::

::: print
Print: II. [Un]Neutral — Anthropomorphism
:::

> In text-to-image models, the process is similar, but instead of outputting text, <u>the model starts</u> with a canvas of visual noise (i.e., random pixels) and reorganizes it into a visual pattern that, <u>to a human, resembles what the prompt described</u>. Again, the model does not see or draw; it simply <u>calculates the likelihood</u> that a given set of pixels should be positioned alongside another.

::: traducao
Nos modelos de texto para imagem, o processo é semelhante, mas, em vez de produzir texto, <u>o modelo começa</u> com uma tela de ruído visual (isto é, píxeis aleatórios) e reorganiza-a num padrão visual que, <u>para um humano, se parece com o que o prompt descreveu</u>. Mais uma vez, o modelo não vê nem desenha; limita-se a <u>calcular a probabilidade</u> de um dado conjunto de píxeis dever ser colocado ao lado de outro.
:::

- Anthropomorphism — não aparece no texto; identificável em: <u>“to a human, resembles what the prompt described”</u> / <u>«para um humano, se parece com o que o prompt descreveu»</u>
- Statistics — não aparece no texto; identificável em: <u>“calculates the likelihood”</u> / <u>«calcular a probabilidade»</u>
- Machine — não aparece no texto; identificável em: <u>“the model starts”</u> / <u>«o modelo começa»</u>

::: nota
Hernández-Ramírez, Rodrigo, and João Batalheiro Ferreira. 2024. The Future End of Design Work, She Ji: The Journal of Design, Economics, and Innovation
:::

### Q10 — Pasquinelli, 2019

::: palavras-chave
Norm (1.º, 1.0) · Statistics (2.º, 0.8) · Bias (3.º, 0.6)
:::

::: print
Print: II. [Un]Neutral — Error, Norm and the New
:::

> In a technique called dimensionality reduction, for instance, <u>categories that show low variance</u> (i.e. whose values fluctuate only a little) are aggregated and eliminated to reduce calculation costs. Dimensionality reduction, then, leads to something that can be called category reduction, which is <u>the shrinking of cultural taxonomies</u> as well. Eventually, the effect of machine learning on world diversity is normalisation, that is, an equalisation of anomalies to an average <u>**norm**</u>.

::: traducao
Numa técnica chamada redução de dimensionalidade, por exemplo, as <u>categorias que mostram pouca variância</u> (isto é, cujos valores oscilam apenas um pouco) são agregadas e eliminadas para reduzir os custos de cálculo. A redução de dimensionalidade conduz, assim, a algo a que se pode chamar redução de categorias, que é também <u>o encolhimento das taxonomias culturais</u>. Em última análise, o efeito da aprendizagem automática sobre a diversidade do mundo é a normalização, ou seja, a equiparação das anomalias a uma <u>**norma**</u> média.
:::

- Norm — no texto: <u>**“norm”**</u> / <u>**«norma»**</u>
- Statistics — não aparece no texto; identificável em: <u>“categories that show low variance”</u> / <u>«categorias que mostram pouca variância»</u>
- Bias — não aparece no texto; identificável em: <u>“the shrinking of cultural taxonomies”</u> / <u>«o encolhimento das taxonomias culturais»</u>

::: nota
Pasquinelli, Matteo. 2019. How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence, Spheres #5
:::

### Q11 — Pasquinelli, 2019

::: palavras-chave
Imitation (1.º, 1.0) · Creativity (2.º, 0.8) · Statistics (3.º, 0.6)
:::

::: print
Print: III. [Un]Designer — The Machine: Creator or Instrument?
:::

> The trite question “Can AI make art?” should be reformulated in technical terms: Can AI create works that are not <u>**imitations**</u> of the past? Is AI able to extrapolate beyond the stylistic boundaries of the training data? The answer is: not really. The ‘<u>**creativity**</u>’ of machine learning is limited to the <u>detection of the old styles from the training data</u> and the subsequent random improvisation along such styles.

::: traducao
A pergunta banal «Pode a IA fazer arte?» deveria ser reformulada em termos técnicos: pode a IA criar obras que não sejam <u>**imitações**</u> do passado? É a IA capaz de extrapolar para lá dos limites estilísticos dos dados de treino? A resposta é: não propriamente. A «<u>**criatividade**</u>» da aprendizagem automática limita-se à <u>deteção dos estilos antigos presentes nos dados de treino</u> e à consequente improvisação aleatória ao longo desses estilos.
:::

- Imitation — no texto: <u>**“imitations”**</u> / <u>**«imitações»**</u>
- Creativity — no texto: <u>**“creativity”**</u> / <u>**«criatividade»**</u>
- Statistics — não aparece no texto; identificável em: <u>“detection of the old styles from the training data”</u> / <u>«deteção dos estilos antigos presentes nos dados de treino»</u>

::: nota
Pasquinelli, Matteo. 2019. How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence, Spheres #5
:::

### Q12 — Hernández-Ramírez & Ferreira, 2024

::: palavras-chave
Creativity (1.º, 1.0) · Imitation (2.º, 0.8) · Norm (3.º, 0.6)
:::

::: print
Print: III. [Un]Designer — The Machine: Creator or Instrument?
:::

> GenAI itself is not <u>**creative**</u>. Since it does not think and therefore lacks intentionality, it cannot generate many and varied original ideas through imagination, nor can carry them to completion. Furthermore, as it <u>merely remixes styles</u> based not on the careful logic of a genuine aesthetic judgment but on a mindless combination of <u>stereotypes and formulaic tropes</u>, that is why it is unlikely to serve as an effective source of inspiration for designers.

::: traducao
A IA generativa, em si, não é <u>**criativa**</u>. Como não pensa e, por isso, não tem intencionalidade, não consegue gerar ideias originais, numerosas e variadas, através da imaginação, nem levá-las até ao fim. Além disso, como <u>se limita a remisturar estilos</u> com base não na lógica cuidada de um verdadeiro juízo estético, mas numa combinação irrefletida de <u>estereótipos e de lugares-comuns formulaicos</u>, dificilmente servirá como fonte de inspiração eficaz para os designers.
:::

- Creativity — no texto: <u>**“creative”**</u> / <u>**«criativa»**</u>
- Imitation — não aparece no texto; identificável em: <u>“merely remixes styles”</u> / <u>«se limita a remisturar estilos»</u>
- Norm — não aparece no texto; identificável em: <u>“stereotypes and formulaic tropes”</u> / <u>«estereótipos e de lugares-comuns formulaicos»</u>

::: nota
Hernández-Ramírez, Rodrigo, and João Batalheiro Ferreira. 2024. The Future End of Design Work, She Ji: The Journal of Design, Economics, and Innovation
:::

### Q13 — Ploin et al. (citando Robbie Barrat), 2022

::: palavras-chave
Agency (1.º, 1.0) · Data (2.º, 0.8) · Craft (3.º, 0.6)
:::

::: print
Print: III. [Un]Designer — Human Agency: Craft, Judgement, Curation
:::

> You would have to <u>hard-code rules into the computer</u>, and the computer would execute those perfectly. But with neural networks, what happens is you're still feeding rules to the machine, but it happens through the <u>**dataset**</u>. <u>You choose</u> a dataset that conveys the rules that you want to get across, then you allow the machine to try and pick up those rules. (Robbie Barrat)

::: traducao
Antes, terias de <u>programar regras fixas no computador</u>, e o computador executá-las-ia na perfeição. Mas com as redes neuronais, o que acontece é que continuas a dar regras à máquina, só que isso acontece através do <u>**conjunto de dados**</u>. <u>Escolhes</u> um conjunto de dados que transmite as regras que queres passar e depois deixas que a máquina tente apreender essas regras. (Robbie Barrat)
:::

- Agency — não aparece no texto; identificável em: <u>“You choose”</u> / <u>«Escolhes»</u>
- Data — no texto: <u>**“dataset”**</u> / <u>**«conjunto de dados»**</u>
- Craft — não aparece no texto; identificável em: <u>“hard-code rules into the computer”</u> / <u>«programar regras fixas no computador»</u>

::: nota
Ploin, Anne, Rebecca Eynon, Isis Hjorth, and Michael A. Osborne. 2022. AI and the Arts: How Machine Learning Is Changing Artistic Work, Oxford Internet Institute
:::

### Q14 — Zylinska, 2020

::: palavras-chave
Collaboration (1.º, 1.0) · Machine (2.º, 0.8) · Human (3.º, 0.6)
:::

::: print
Print: III. [Un]Designer — Shared Agency
:::

> A post-humanist art history would see instead all art works, from cave paintings through to the works of so-called Great Masters and contemporary experiments with <u>all kinds of technologies</u>, as having been produced by <u>**human**</u> artists <u>in an assembly with a plethora of</u> nonhuman agents: drives, impulses, viruses, drugs, various organic and nonorganic substances and devices, as well as all sorts of networks – from mycelium through to the Internet.

::: traducao
Uma história da arte pós-humanista veria, pelo contrário, todas as obras de arte, das pinturas rupestres às obras dos chamados Grandes Mestres e às experiências contemporâneas com <u>todo o tipo de tecnologias</u>, como tendo sido produzidas por artistas <u>**humanos**</u> <u>em conjunto com uma infinidade de</u> agentes não humanos: pulsões, impulsos, vírus, drogas, várias substâncias e dispositivos orgânicos e inorgânicos, bem como todo o tipo de redes — do micélio à Internet.
:::

- Collaboration — não aparece no texto; identificável em: <u>“in an assembly with a plethora of”</u> / <u>«em conjunto com uma infinidade de»</u>
- Machine — não aparece no texto; identificável em: <u>“all kinds of technologies”</u> / <u>«todo o tipo de tecnologias»</u>
- Human — no texto: <u>**“human”**</u> / <u>**«humanos»**</u>

::: nota
Zylinska, Joanna. 2020. AI Art: Machine Visions and Warped Dreams, Open Humanities Press
:::

### Q15 — Zeilinger, 2021

::: palavras-chave
Agency (1.º, 1.0) · Collaboration (2.º, 0.8) · Human (3.º, 0.6)
:::

::: print
Print: III. [Un]Designer — Shared Agency
:::

> As I will argue, in such configurations expressive <u>**agency**</u> is located beyond the confines of the <u>**human**</u> artist, and <u>co-exists with them in productive, intra-actional entanglements</u> that integrate anthropos with computer hardware, software, algorithms, and other tools, crafts, or knowledge on which the artist relies. As will be seen, this discussion does not abandon the humanist subject entirely, but rather recalibrates it in relation to the ecologies in which it shares.

::: traducao
Como irei defender, nestas configurações a <u>**agência**</u> expressiva situa-se para lá dos limites do artista <u>**humano**</u> e <u>coexiste com ele em emaranhamentos produtivos e intra-ativos</u> que integram o anthropos com o hardware, o software, os algoritmos e outras ferramentas, ofícios ou saberes de que o artista depende. Como se verá, esta discussão não abandona por completo o sujeito humanista, antes o recalibra em relação às ecologias de que faz parte.
:::

- Agency — no texto: <u>**“agency”**</u> / <u>**«agência»**</u>
- Collaboration — não aparece no texto; identificável em: <u>“co-exists with them in productive, intra-actional entanglements”</u> / <u>«coexiste com ele em emaranhamentos produtivos e intra-ativos»</u>
- Human — no texto: <u>**“human”**</u> / <u>**«humano»**</u>

::: nota
Zeilinger, Martin. 2021. Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property, meson press
:::

### Q16 — Lorusso, 2017

::: palavras-chave
Designer (1.º, 1.0) · Value (2.º, 0.8) · Labour (3.º, 0.6)
:::

::: print
Print: III. [Un]Designer — What Is the Designer Worth?
:::

> “The thing that pisses me off the most is <u>the degradation of the intellectual role</u> of the <u>**designer**</u>.” This is what my friend tells me, as we listen to each other’s anguished outpourings replete with <u>VAT numbers, freelancing and short-term contracts</u>. And that made me wonder what constitutes that role, whether it actually existed, how it vanished and what replaced it.

::: traducao
«O que mais me irrita é <u>a degradação do papel intelectual</u> do <u>**designer**</u>.» É isto que o meu amigo me diz, enquanto ouvimos os desabafos angustiados um do outro, cheios de <u>números de contribuinte, trabalho freelance e contratos a prazo</u>. E isso fez-me pensar no que constitui esse papel, se alguma vez existiu de facto, como desapareceu e o que o substituiu.
:::

- Designer — no texto: <u>**“designer”**</u> / <u>**«designer»**</u>
- Value — não aparece no texto; identificável em: <u>“the degradation of the intellectual role”</u> / <u>«a degradação do papel intelectual»</u>
- Labour — não aparece no texto; identificável em: <u>“VAT numbers, freelancing and short-term contracts”</u> / <u>«números de contribuinte, trabalho freelance e contratos a prazo»</u>

::: nota
Lorusso, Silvio. 2017. What Design Can’t Do: Graphic Design between Automation, Relativism, Élite and Cognitariat, Entreprecariat
:::

### Q17 — Lorusso, 2017

::: palavras-chave
Automation (1.º, 1.0) · Designer (2.º, 0.8) · Norm (3.º, 0.6)
:::

::: print
Print: III. [Un]Designer — What Is the Designer Worth?
:::

> In his dystopian novel Player Piano (1952), Kurt Vonnegut depicts an almost completely <u>**automated**</u> society where it is sufficient to simply record the movements of a worker on a disk to ensure that the machine will endlessly repeat them with full accuracy. <u>When I open Word or InDesign</u>, I run into a similar situation, since the page, only apparently blank, already contains a series of design choices <u>registered in advance</u>, such as the margins’ width.

::: traducao
No seu romance distópico Player Piano (1952), Kurt Vonnegut descreve uma sociedade quase totalmente <u>**automatizada**</u>, onde basta gravar os movimentos de um trabalhador num disco para garantir que a máquina os repetirá infinitamente com total precisão. <u>Quando abro o Word ou o InDesign</u>, deparo-me com uma situação semelhante, já que a página, só aparentemente em branco, já contém uma série de escolhas de design <u>registadas de antemão</u>, como a largura das margens.
:::

- Automation — no texto: <u>**“automated”**</u> / <u>**«automatizada»**</u>
- Designer — não aparece no texto; identificável em: <u>“When I open Word or InDesign”</u> / <u>«Quando abro o Word ou o InDesign»</u>
- Norm — não aparece no texto; identificável em: <u>“registered in advance”</u> / <u>«registadas de antemão»</u>

::: nota
Lorusso, Silvio. 2017. What Design Can’t Do: Graphic Design between Automation, Relativism, Élite and Cognitariat, Entreprecariat
:::

### Q18 — Zeilinger, 2021

::: palavras-chave
Authorship (1.º, 1.0) · Ownership (2.º, 0.8) · Agency (3.º, 0.6)
:::

::: print
Print: IV. [Un]Credited — Who Signs?
:::

> I will argue that critical uses of AI in digital art can be ideally suited for disturbing conventional notions of <u>the singular, unified artist figure</u>, of the unique artwork, and of anthropocentric perspectives on creativity as such. AI art can thus speculate on critical reconfigurations of creative <u>**agency**</u>—and therefore also on the potential destabilization of intellectual property (IP) models that continue to rely on the integrity the human(ist) agent as creator and <u>**owner**</u>.

::: traducao
Defenderei que os usos críticos da IA na arte digital podem ser ideais para perturbar as noções convencionais da <u>figura do artista singular e unificado</u>, da obra de arte única e das perspetivas antropocêntricas sobre a própria criatividade. A arte com IA pode assim especular sobre reconfigurações críticas da <u>**agência**</u> criativa — e, por isso, também sobre a possível desestabilização dos modelos de propriedade intelectual (PI), que continuam a assentar na integridade do agente humano(ista) enquanto criador e <u>**proprietário**</u>.
:::

- Authorship — não aparece no texto; identificável em: <u>“the singular, unified artist figure”</u> / <u>«figura do artista singular e unificado»</u>
- Ownership — no texto: <u>**“owner”**</u> / <u>**«proprietário»**</u>
- Agency — no texto: <u>**“agency”**</u> / <u>**«agência»**</u>

::: nota
Zeilinger, Martin. 2021. Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property, meson press
:::

### Q19 — Zeilinger, 2021

::: palavras-chave
Imitation (1.º, 1.0) · Authorship (2.º, 0.8) · Creativity (3.º, 0.6)
:::

::: print
Print: IV. [Un]Credited — Original or Copy?
:::

> To my mind, influence, <u>**imitation**</u>, copying, and reusing are at the core of all artistic practice and (human) <u>**creativity**</u>. The lines between mimicry and mimesis are blurry, and the most fascinating works of art often emerge out of approaches that entail <u>appropriation, repetition, or iteration</u>. Such approaches are well established and highly visible in everything from digital remix culture and audio sampling to appropriation art and the collage arts of the earlier 20th century.

::: traducao
A meu ver, a influência, a <u>**imitação**</u>, a cópia e a reutilização estão no centro de toda a prática artística e da <u>**criatividade**</u> (humana). As fronteiras entre mimetismo e mimese são difusas, e as obras de arte mais fascinantes surgem muitas vezes de abordagens que implicam <u>apropriação, repetição ou iteração</u>. Estas abordagens estão bem estabelecidas e são muito visíveis em tudo, da cultura do remix digital e do sampling áudio à arte de apropriação e às artes da colagem do início do século XX.
:::

- Imitation — no texto: <u>**“imitation”**</u> / <u>**«imitação»**</u>
- Authorship — não aparece no texto; identificável em: <u>“appropriation, repetition, or iteration”</u> / <u>«apropriação, repetição ou iteração»</u>
- Creativity — no texto: <u>**“creativity”**</u> / <u>**«criatividade»**</u>

::: nota
Zeilinger, Martin. 2021. Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property, meson press
:::

### Q20 — Hernández-Ramírez & Ferreira, 2024

::: palavras-chave
Value (1.º, 1.0) · Labour (2.º, 0.8) · Ownership (3.º, 0.6)
:::

::: print
Print: IV. [Un]Credited — What the Machine Takes: Data and Labour
:::

> In both cases, <u>someone in the chain will benefit from someone else’s loss</u>. This outcome is partly due to <u>the nature of our economic system</u>, where such shifts are common, but also reflects a sentiment expressed in a popular quote circulating on social media: “The underlying purpose of AI is to allow wealth to access skill while <u>removing from the skilled the ability to access wealth</u>.”

::: traducao
Em ambos os casos, <u>alguém na cadeia beneficiará da perda de outra pessoa</u>. Este resultado deve-se em parte à <u>natureza do nosso sistema económico</u>, onde estas mudanças são comuns, mas reflete também um sentimento expresso numa citação popular que circula nas redes sociais: «O verdadeiro propósito da IA é permitir que a riqueza aceda à competência, <u>retirando aos competentes a possibilidade de aceder à riqueza</u>.»
:::

- Value — não aparece no texto; identificável em: <u>“the nature of our economic system”</u> / <u>«natureza do nosso sistema económico»</u>
- Labour — não aparece no texto; identificável em: <u>“removing from the skilled the ability to access wealth”</u> / <u>«retirando aos competentes a possibilidade de aceder à riqueza»</u>
- Ownership — não aparece no texto; identificável em: <u>“someone in the chain will benefit from someone else’s loss”</u> / <u>«alguém na cadeia beneficiará da perda de outra pessoa»</u>

::: nota
Hernández-Ramírez, Rodrigo, and João Batalheiro Ferreira. 2024. The Future End of Design Work, She Ji: The Journal of Design, Economics, and Innovation
:::

### Q21 — Hernández-Ramírez & Ferreira, 2024

::: palavras-chave
Labour (1.º, 1.0) · Data (2.º, 0.8) · Bias (3.º, 0.6)
:::

::: print
Print: IV. [Un]Credited — What the Machine Takes: Data and Labour
:::

> <u>**Data**</u> curation and content moderation are <u>extremely exploitative jobs</u> that are often outsourced to countries in the global south. Given the nature of their work — repeatedly viewing images and clicking classifications — these workers have little incentive to carry out culturally sensitive and aesthetically complex data curation. In other words, what GenAI models ultimately combine is the collective aggregate of commonplaces, stereotypes, and <u>**biases**</u> that dominate much of the internet.

::: traducao
A curadoria de <u>**dados**</u> e a moderação de conteúdos são <u>trabalhos extremamente explorados</u>, muitas vezes subcontratados a países do Sul global. Dada a natureza do seu trabalho — ver imagens repetidamente e clicar em classificações —, estes trabalhadores têm pouco incentivo para fazer uma curadoria de dados culturalmente sensível e esteticamente complexa. Por outras palavras, o que os modelos de IA generativa acabam por combinar é o agregado coletivo de lugares-comuns, estereótipos e <u>**enviesamentos**</u> que dominam grande parte da Internet.
:::

- Labour — não aparece no texto; identificável em: <u>“extremely exploitative jobs”</u> / <u>«trabalhos extremamente explorados»</u>
- Data — no texto: <u>**“Data”**</u> / <u>**«dados»**</u>
- Bias — no texto: <u>**“biases”**</u> / <u>**«enviesamentos»**</u>

::: nota
Hernández-Ramírez, Rodrigo, and João Batalheiro Ferreira. 2024. The Future End of Design Work, She Ji: The Journal of Design, Economics, and Innovation
:::

### Q22 — Zeilinger, 2021

::: palavras-chave
Commons (1.º, 1.0) · Ownership (2.º, 0.8) · Agency (3.º, 0.6)
:::

::: print
Print: IV. [Un]Credited — Whose Is It? From Copyright to the Commons
:::

> The disturbances caused by AI with regard to <u>**agency**</u> and <u>**ownership**</u> call for more than merely the relegation of AI outputs to the insecure cultural <u>**commons**</u> of the public domain, which is, in effect, just another resource pool for further private property enclosures: what is needed instead is a posthumanist cultural commons that is co-constituted and co-determined—in a spirit of unownability rather than of property-to-be—by the works and the workings of the posthumanist agential assemblage.

::: traducao
As perturbações causadas pela IA no que toca à <u>**agência**</u> e à <u>**propriedade**</u> exigem mais do que simplesmente relegar os produtos da IA para os <u>**comuns**</u> culturais inseguros do domínio público, que são, na prática, apenas mais uma reserva de recursos para novos cercamentos de propriedade privada: o que é necessário é, antes, uns comuns culturais pós-humanistas, coconstituídos e codeterminados — num espírito de inapropriabilidade e não de propriedade por vir — pelas obras e pelo funcionamento da montagem agencial pós-humanista.
:::

- Commons — no texto: <u>**“commons”**</u> / <u>**«comuns»**</u>
- Ownership — no texto: <u>**“ownership”**</u> / <u>**«propriedade»**</u>
- Agency — no texto: <u>**“agency”**</u> / <u>**«agência»**</u>

::: nota
Zeilinger, Martin. 2021. Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property, meson press
:::

### Q23 — Hernández-Ramírez & Ferreira, 2024

::: palavras-chave
Craft (1.º, 1.0) · Designer (2.º, 0.8) · Automation (3.º, 0.6)
:::

::: print
Print: V. [Un]Answered — What Cannot Be Automated
:::

> Design is a <u>**craft**</u>, in the broadest sense: the enduring human impulse to do a job well for its own sake. It requires deliberate practice, learning by doing, and <u>years of experience in a specific domain to achieve expertise and, eventually, mastery</u>. Design is also not magic; it is not a trick that can be summoned by <u>clicking a button or writing a clever prompt</u>. Design is hard work.

::: traducao
O design é um <u>**ofício**</u>, no sentido mais amplo: o impulso humano duradouro de fazer bem um trabalho pelo próprio trabalho. Exige prática deliberada, aprender fazendo e <u>anos de experiência num domínio específico para alcançar competência e, por fim, mestria</u>. O design também não é magia; não é um truque que se invoque com <u>um clique num botão ou com um prompt engenhoso</u>. O design é trabalho árduo.
:::

- Craft — no texto: <u>**“craft”**</u> / <u>**«ofício»**</u>
- Designer — não aparece no texto; identificável em: <u>“years of experience in a specific domain to achieve expertise and, eventually, mastery”</u> / <u>«anos de experiência num domínio específico para alcançar competência e, por fim, mestria»</u>
- Automation — não aparece no texto; identificável em: <u>“clicking a button or writing a clever prompt”</u> / <u>«um clique num botão ou com um prompt engenhoso»</u>

::: nota
Hernández-Ramírez, Rodrigo, and João Batalheiro Ferreira. 2024. The Future End of Design Work, She Ji: The Journal of Design, Economics, and Innovation
:::

### Q24 — Pasquinelli, 2023

::: palavras-chave
Agency (1.º, 1.0) · Automation (2.º, 0.8) · Commons (3.º, 0.6)
:::

::: print
Print: V. [Un]Answered — Reclaiming Agency
:::

> For instance, the proposal to hard-code ethical rules into AI and robots appears highly insufficient and incomplete because it does not directly address the broad political function of <u>**automation**</u> at their core. What is needed is neither techno-solutionism nor techno-pauperism, but instead a culture of invention, design and planning which <u>cares for communities and the collective</u>, and never entirely relinquishes <u>**agency**</u> and intelligence to automation. The first step of technopolitics is not technological but political.

::: traducao
Por exemplo, a proposta de programar regras éticas fixas na IA e nos robôs parece muito insuficiente e incompleta, porque não aborda diretamente a ampla função política da <u>**automação**</u> que está no seu centro. O que é necessário não é nem tecnossolucionismo nem tecnopauperismo, mas sim uma cultura de invenção, design e planeamento que <u>cuide das comunidades e do coletivo</u> e que nunca entregue por completo a <u>**agência**</u> e a inteligência à automação. O primeiro passo da tecnopolítica não é tecnológico, mas político.
:::

- Agency — no texto: <u>**“agency”**</u> / <u>**«agência»**</u>
- Automation — no texto: <u>**“automation”**</u> / <u>**«automação»**</u>
- Commons — não aparece no texto; identificável em: <u>“cares for communities and the collective”</u> / <u>«cuide das comunidades e do coletivo»</u>

::: nota
Pasquinelli, Matteo. 2023. The Eye of the Master: A Social History of Artificial Intelligence, Verso
:::

### Q25 — Grba, 2021

::: palavras-chave
Human (1.º, 1.0) · Creativity (2.º, 0.8) · Future (3.º, 0.6)
:::

::: print
Print: V. [Un]Answered — Final Question
:::

> Their contributive range spans between two horizons. One is shaped by providing veneer and cultural legitimization to the big game AI. Another one involves taking genuine risks for the cutting edge inventiveness by asking not just what the world of AI can do for me but also how can I, as a thinking <u>**human**</u>, meaningfully relate my <u>**creativity**</u> with AI <u>to incite new ideas in the intelligent world</u>.

::: traducao
O seu contributo estende-se entre dois horizontes. Um é definido por dar verniz e legitimação cultural ao grande jogo da IA. O outro implica correr riscos reais em nome de uma inventividade de vanguarda, perguntando não só o que o mundo da IA pode fazer por mim, mas também como posso eu, enquanto ser <u>**humano**</u> que pensa, relacionar de forma significativa a minha <u>**criatividade**</u> com a IA para <u>suscitar novas ideias no mundo inteligente</u>.
:::

- Human — no texto: <u>**“human”**</u> / <u>**«humano»**</u>
- Creativity — no texto: <u>**“creativity”**</u> / <u>**«criatividade»**</u>
- Future — não aparece no texto; identificável em: <u>“to incite new ideas in the intelligent world”</u> / <u>«suscitar novas ideias no mundo inteligente»</u>

::: nota
Grba, Dejan. 2021. Brittle Opacity: Ambiguities of the Creative AI, 9th Conference on Computation, Communication, Aesthetics & X
:::

## Referências completas

Grba, Dejan. 2021. “Brittle Opacity: Ambiguities of the Creative AI.” In *xCoAx 2021: 9th Conference on Computation, Communication, Aesthetics & X*, 235–260.

Hernández-Ramírez, Rodrigo, and João Batalheiro Ferreira. 2024. “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant.” *She Ji: The Journal of Design, Economics, and Innovation* 10 (4): 414–440. https://doi.org/10.1016/j.sheji.2024.11.002

Lorusso, Silvio. 2017. “What Design Can’t Do — Graphic Design between Automation, Relativism, Élite and Cognitariat.” *Entreprecariat*, February 27, 2017. https://networkcultures.org/entreprecariat/what-design-cant-do/

Pasquinelli, Matteo. 2019. “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence.” *Spheres: Journal for Digital Cultures*, no. 5 (Spectres of AI): 1–17.

Pasquinelli, Matteo. 2023. *The Eye of the Master: A Social History of Artificial Intelligence*. London: Verso, pp. 21, 252.

Ploin, Anne, Rebecca Eynon, Isis Hjorth, and Michael A. Osborne. 2022. *AI and the Arts: How Machine Learning Is Changing Artistic Work*. Oxford: Oxford Internet Institute, University of Oxford, pp. 35, 51.

Zeilinger, Martin. 2021. *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property*. Lüneburg: meson press, pp. 10, 15, 21, 157. https://doi.org/10.14619/1839

Zylinska, Joanna. 2020. *AI Art: Machine Visions and Warped Dreams*. London: Open Humanities Press, pp. 19, 54.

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

Segundo o Chicago Manual of Style (notas e bibliografia). Cada citação tem três blocos: `::: nota` (nota completa, com página), `::: nota-curta` (nota abreviada) e `::: bibliografia` (entrada da bibliografia da fonte). No livro do leitor, as notas são numeradas pela ordem de leitura; a primeira citação de cada fonte leva a nota completa e as seguintes a nota abreviada. A bibliografia é alfabética e só inclui as fontes usadas. `*…*` marca itálico. As traduções portuguesas são nossas.

## As 25 citações

### Q01 — Zylinska, 2020

::: palavras-chave
Intelligence (1.º, 1.0) · Critique (2.º, 0.8) · Hype (3.º, 0.6)
:::

::: print
Print: I. [Un]Intelligent — What We Call Intelligence
:::

> The resurfacing of the <u>hubristic narratives about human futures</u> spurred on by the latest AI research has been accompanied by <u>the excavation of the myth of the robot</u> (and its cousins, the android and the cyborg) as the human’s other, an <u>**intelligent**</u> companion who can always turn into an enemy – such as HAL 9000 from Space Odyssey or the killer robotic dog from season 4 of Black Mirror.

::: traducao
O ressurgimento das <u>narrativas arrogantes sobre o futuro humano</u>, impulsionadas pela mais recente investigação em IA, tem sido acompanhado pela <u>escavação do mito do robô</u> (e dos seus primos, o androide e o ciborgue) como o outro do humano, um companheiro <u>**inteligente**</u> que se pode sempre transformar num inimigo – como o HAL 9000 de Space Odyssey ou o cão robótico assassino da 4.ª temporada de Black Mirror.
:::

- Intelligence — no texto: <u>**“intelligent”**</u> / <u>**«inteligente»**</u>
- Critique — não aparece no texto; identificável em: <u>“the excavation of the myth of the robot”</u> / <u>«escavação do mito do robô»</u>
- Hype — não aparece no texto; identificável em: <u>“hubristic narratives about human futures”</u> / <u>«narrativas arrogantes sobre o futuro humano»</u>

::: nota
Joanna Zylinska, *AI Art: Machine Visions and Warped Dreams* (London: Open Humanities Press, 2020), 26.
:::

::: nota-curta
Zylinska, *AI Art*, 26.
:::

::: bibliografia
Zylinska, Joanna. *AI Art: Machine Visions and Warped Dreams*. London: Open Humanities Press, 2020.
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
Matteo Pasquinelli, “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence,” *Spheres: Journal for Digital Cultures*, no. 5 (2019): 4.
:::

::: nota-curta
Pasquinelli, “How a Machine Learns,” 4.
:::

::: bibliografia
Pasquinelli, Matteo. “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence.” *Spheres: Journal for Digital Cultures*, no. 5 (2019): 1–17.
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
Dejan Grba, “Brittle Opacity: Ambiguities of the Creative AI,” in *xCoAx 2021: Proceedings of the 9th Conference on Computation, Communication, Aesthetics & X* (2021), 245, https://2021.xcoax.org.
:::

::: nota-curta
Grba, “Brittle Opacity,” 245.
:::

::: bibliografia
Grba, Dejan. “Brittle Opacity: Ambiguities of the Creative AI.” In *xCoAx 2021: Proceedings of the 9th Conference on Computation, Communication, Aesthetics & X*, 235–60. 2021. https://2021.xcoax.org.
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
Matteo Pasquinelli, “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence,” *Spheres: Journal for Digital Cultures*, no. 5 (2019): 6–7.
:::

::: nota-curta
Pasquinelli, “How a Machine Learns,” 6–7.
:::

::: bibliografia
Pasquinelli, Matteo. “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence.” *Spheres: Journal for Digital Cultures*, no. 5 (2019): 1–17.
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
Matteo Pasquinelli, *The Eye of the Master: A Social History of Artificial Intelligence* (London: Verso, 2023), 21.
:::

::: nota-curta
Pasquinelli, *Eye of the Master*, 21.
:::

::: bibliografia
Pasquinelli, Matteo. *The Eye of the Master: A Social History of Artificial Intelligence*. London: Verso, 2023.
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
Matteo Pasquinelli, “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence,” *Spheres: Journal for Digital Cultures*, no. 5 (2019): 12–13.
:::

::: nota-curta
Pasquinelli, “How a Machine Learns,” 12–13.
:::

::: bibliografia
Pasquinelli, Matteo. “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence.” *Spheres: Journal for Digital Cultures*, no. 5 (2019): 1–17.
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
Jake Elwes, quoted in Anne Ploin et al., *AI and the Arts: How Machine Learning Is Changing Artistic Work* (Oxford: Oxford Internet Institute, University of Oxford, 2022), 51.
:::

::: nota-curta
Jake Elwes, quoted in Ploin et al., *AI and the Arts*, 51.
:::

::: bibliografia
Ploin, Anne, Rebecca Eynon, Isis Hjorth, and Michael A. Osborne. *AI and the Arts: How Machine Learning Is Changing Artistic Work*. Oxford: Oxford Internet Institute, University of Oxford, 2022.
:::

### Q08 — Grba, 2021

::: palavras-chave
Anthropomorphism (1.º, 1.0) · Hype (2.º, 0.8) · Bias (3.º, 0.6)
:::

::: print
Print: II. [Un]Neutral — Anthropomorphism
:::

> <u>**Anthropomorphism**</u> is perhaps the creative AI’s most pronounced ambiguity. It is a tendency to <u>fictionalize the existing narrow AI as the artificial general intelligence</u> (AGI) charged with polar attributes (subjugation vs benevolence) rather than making better efforts to detect and correct in it a full spectrum of elusive human weaknesses, contradictions and <u>**biases**</u> that reflect in every technology (Winner 1980; Lee 2018).

::: traducao
O <u>**antropomorfismo**</u> é talvez a ambiguidade mais marcada da IA criativa. É a tendência para <u>ficcionar a IA restrita que existe como uma inteligência artificial geral</u> (AGI) carregada de atributos extremos (subjugação versus benevolência), em vez de nos esforçarmos mais por detetar e corrigir nela todo o espectro de fraquezas, contradições e <u>**enviesamentos**</u> humanos, difíceis de apanhar, que se refletem em todas as tecnologias (Winner 1980; Lee 2018).
:::

- Anthropomorphism — no texto: <u>**“Anthropomorphism”**</u> / <u>**«antropomorfismo»**</u>
- Hype — não aparece no texto; identificável em: <u>“fictionalize the existing narrow AI as the artificial general intelligence”</u> / <u>«ficcionar a IA restrita que existe como uma inteligência artificial geral»</u>
- Bias — no texto: <u>**“biases”**</u> / <u>**«enviesamentos»**</u>

::: nota
Dejan Grba, “Brittle Opacity: Ambiguities of the Creative AI,” in *xCoAx 2021: Proceedings of the 9th Conference on Computation, Communication, Aesthetics & X* (2021), 240, https://2021.xcoax.org.
:::

::: nota-curta
Grba, “Brittle Opacity,” 240.
:::

::: bibliografia
Grba, Dejan. “Brittle Opacity: Ambiguities of the Creative AI.” In *xCoAx 2021: Proceedings of the 9th Conference on Computation, Communication, Aesthetics & X*, 235–60. 2021. https://2021.xcoax.org.
:::

### Q09 — Hernández-Ramírez & Ferreira, 2024

::: palavras-chave
Anthropomorphism (1.º, 1.0) · Hype (2.º, 0.8) · Machine (3.º, 0.6)
:::

::: print
Print: II. [Un]Neutral — Anthropomorphism
:::

> GenAI models have no concept of what the image represents, that is why they are notoriously inept at representing certain parts of the human body, such as hands. <u>Contrary to what is often implied by proponents of the technology</u>, <u>GenAI systems</u> do not understand what they are doing, nor do they comprehend the context in which they operate. GenAI models do not reason; <u>they do not experience anything whatsoever</u>.

::: traducao
Os modelos de IA generativa não têm qualquer noção do que a imagem representa; é por isso que são notoriamente incapazes de representar certas partes do corpo humano, como as mãos. <u>Ao contrário do que é muitas vezes sugerido pelos defensores da tecnologia</u>, os <u>sistemas de IA generativa</u> não compreendem o que estão a fazer, nem o contexto em que operam. Os modelos de IA generativa não raciocinam; <u>não experienciam absolutamente nada</u>.
:::

- Anthropomorphism — não aparece no texto; identificável em: <u>“they do not experience anything whatsoever”</u> / <u>«não experienciam absolutamente nada»</u>
- Hype — não aparece no texto; identificável em: <u>“Contrary to what is often implied by proponents of the technology”</u> / <u>«Ao contrário do que é muitas vezes sugerido pelos defensores da tecnologia»</u>
- Machine — não aparece no texto; identificável em: <u>“GenAI systems”</u> / <u>«sistemas de IA generativa»</u>

::: nota
Rodrigo Hernández-Ramírez and João Batalheiro Ferreira, “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant,” *She Ji: The Journal of Design, Economics, and Innovation* 10, no. 4 (2024): 430, https://doi.org/10.1016/j.sheji.2024.11.002.
:::

::: nota-curta
Hernández-Ramírez and Ferreira, “Future End of Design Work,” 430.
:::

::: bibliografia
Hernández-Ramírez, Rodrigo, and João Batalheiro Ferreira. “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant.” *She Ji: The Journal of Design, Economics, and Innovation* 10, no. 4 (2024): 414–40. https://doi.org/10.1016/j.sheji.2024.11.002.
:::

### Q10 — Pasquinelli, 2019

::: palavras-chave
Norm (1.º, 1.0) · Statistics (2.º, 0.8) · Bias (3.º, 0.6)
:::

::: print
Print: II. [Un]Neutral — Error, Norm and the New
:::

> Eventually, the effect of machine learning on world diversity is normalisation, that is, an equalisation of anomalies to an average <u>**norm**</u>. The technical term regression actually refers to the phenomenon of <u>regression towards the mean</u> that Francis Galton observed measuring the heights of people. Neural networks for facial recognition, for instance, show <u>a tendency to favour images of people with light skin colour</u>.

::: traducao
Em última análise, o efeito da aprendizagem automática sobre a diversidade do mundo é a normalização, isto é, a equalização das anomalias numa <u>**norma**</u> média. O termo técnico regressão refere-se, na verdade, ao fenómeno de <u>regressão para a média</u> que Francis Galton observou ao medir a altura das pessoas. As redes neuronais de reconhecimento facial, por exemplo, mostram <u>tendência para favorecer imagens de pessoas de pele clara</u>.
:::

- Norm — no texto: <u>**“norm”**</u> / <u>**«norma»**</u>
- Statistics — não aparece no texto; identificável em: <u>“regression towards the mean”</u> / <u>«regressão para a média»</u>
- Bias — não aparece no texto; identificável em: <u>“a tendency to favour images of people with light skin colour”</u> / <u>«tendência para favorecer imagens de pessoas de pele clara»</u>

::: nota
Matteo Pasquinelli, “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence,” *Spheres: Journal for Digital Cultures*, no. 5 (2019): 13.
:::

::: nota-curta
Pasquinelli, “How a Machine Learns,” 13.
:::

::: bibliografia
Pasquinelli, Matteo. “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence.” *Spheres: Journal for Digital Cultures*, no. 5 (2019): 1–17.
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
Matteo Pasquinelli, “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence,” *Spheres: Journal for Digital Cultures*, no. 5 (2019): 15.
:::

::: nota-curta
Pasquinelli, “How a Machine Learns,” 15.
:::

::: bibliografia
Pasquinelli, Matteo. “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence.” *Spheres: Journal for Digital Cultures*, no. 5 (2019): 1–17.
:::

### Q12 — Zylinska, 2020

::: palavras-chave
Creativity (1.º, 1.0) · Imitation (2.º, 0.8) · Norm (3.º, 0.6)
:::

::: print
Print: III. [Un]Designer — The Machine: Creator or Instrument?
:::

> For Aristotle, all art was mimetic, but mimesis, proceeding by addition and not just repetition, involved what we would today call a ‘remediation’ (Bolter and Grusin 2002) of nature. It was thus a form of <u>**creative**</u> engagement, although one that was not yet linked to the humanist notions of originality and genius. Unlike mimesis, ‘style transfer’ is <u>pure mimicry</u>: <u>a belaboured resemblance</u> which is also a masquerade.

::: traducao
Para Aristóteles, toda a arte era mimética, mas a mimese, procedendo por adição e não apenas por repetição, implicava aquilo a que hoje chamaríamos uma «remediação» (Bolter e Grusin 2002) da natureza. Era, assim, uma forma de envolvimento <u>**criativo**</u>, embora ainda não ligada às noções humanistas de originalidade e de génio. Ao contrário da mimese, a «transferência de estilo» é <u>puro mimetismo</u>: <u>uma semelhança laboriosa</u> que é também uma mascarada.
:::

- Creativity — no texto: <u>**“creative”**</u> / <u>**«criativo»**</u>
- Imitation — não aparece no texto; identificável em: <u>“pure mimicry”</u> / <u>«puro mimetismo»</u>
- Norm — não aparece no texto; identificável em: <u>“a belaboured resemblance”</u> / <u>«uma semelhança laboriosa»</u>

::: nota
Joanna Zylinska, *AI Art: Machine Visions and Warped Dreams* (London: Open Humanities Press, 2020), 50.
:::

::: nota-curta
Zylinska, *AI Art*, 50.
:::

::: bibliografia
Zylinska, Joanna. *AI Art: Machine Visions and Warped Dreams*. London: Open Humanities Press, 2020.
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
Robbie Barrat, quoted in Anne Ploin et al., *AI and the Arts: How Machine Learning Is Changing Artistic Work* (Oxford: Oxford Internet Institute, University of Oxford, 2022), 35.
:::

::: nota-curta
Robbie Barrat, quoted in Ploin et al., *AI and the Arts*, 35.
:::

::: bibliografia
Ploin, Anne, Rebecca Eynon, Isis Hjorth, and Michael A. Osborne. *AI and the Arts: How Machine Learning Is Changing Artistic Work*. Oxford: Oxford Internet Institute, University of Oxford, 2022.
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
Joanna Zylinska, *AI Art: Machine Visions and Warped Dreams* (London: Open Humanities Press, 2020), 54.
:::

::: nota-curta
Zylinska, *AI Art*, 54.
:::

::: bibliografia
Zylinska, Joanna. *AI Art: Machine Visions and Warped Dreams*. London: Open Humanities Press, 2020.
:::

### Q15 — Zeilinger, 2021

::: palavras-chave
Agency (1.º, 1.0) · Collaboration (2.º, 0.8) · Human (3.º, 0.6)
:::

::: print
Print: III. [Un]Designer — Shared Agency
:::

> How does <u>**human**</u> agency <u>relate to its algorithmic and machinic others</u>? What new horizons of critique become possible when creative <u>**agency**</u>, in its links to authorship and ownership, are rethought in and through AI, in speculative approximations of posthumanist agential assemblages whose works and workings push beyond anthropocentric and humanist ontologies of creativity and artfulness, intellectual property and cultural ownership?

::: traducao
Como se relaciona a agência <u>**humana**</u> <u>com os seus outros algorítmicos e maquínicos</u>? Que novos horizontes de crítica se tornam possíveis quando a <u>**agência**</u> criativa, nas suas ligações à autoria e à propriedade, é repensada na e através da IA, em aproximações especulativas de assemblagens agenciais pós-humanistas cujas obras e funcionamentos vão além de ontologias antropocêntricas e humanistas da criatividade e da arte, da propriedade intelectual e da propriedade cultural?
:::

- Agency — no texto: <u>**“agency”**</u> / <u>**«agência»**</u>
- Collaboration — não aparece no texto; identificável em: <u>“relate to its algorithmic and machinic others”</u> / <u>«com os seus outros algorítmicos e maquínicos»</u>
- Human — no texto: <u>**“human”**</u> / <u>**«humana»**</u>

::: nota
Martin Zeilinger, *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property* (Lüneburg: meson press, 2021), 15–16, https://doi.org/10.14619/1839.
:::

::: nota-curta
Zeilinger, *Tactical Entanglements*, 15–16.
:::

::: bibliografia
Zeilinger, Martin. *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property*. Lüneburg: meson press, 2021. https://doi.org/10.14619/1839.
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
Silvio Lorusso, “What Design Can’t Do: Graphic Design between Automation, Relativism, Élite and Cognitariat,” *Entreprecariat* (blog), February 27, 2017, https://networkcultures.org/entreprecariat/what-design-cant-do/.
:::

::: nota-curta
Lorusso, “What Design Can’t Do.”
:::

::: bibliografia
Lorusso, Silvio. “What Design Can’t Do: Graphic Design between Automation, Relativism, Élite and Cognitariat.” *Entreprecariat* (blog), February 27, 2017. https://networkcultures.org/entreprecariat/what-design-cant-do/.
:::

### Q17 — Lorusso, 2017

::: palavras-chave
Automation (1.º, 1.0) · Designer (2.º, 0.8) · Hype (3.º, 0.6)
:::

::: print
Print: III. [Un]Designer — What Is the Designer Worth?
:::

> Nowadays, the <u>**hype**</u> around <u>**automation**</u> is back to its record high thanks to the advances in artificial intelligence and to an ultra-cited 2013 study according to which 47% of the jobs currently performed in the US are put at risk by computerization. The study includes a ranking of about 700 professions ordered by probability of automation in ascending order. <u>Graphic design</u> occupies the 161st place. Not bad.

::: traducao
Hoje em dia, o <u>**hype**</u> em torno da <u>**automação**</u> está de volta ao seu máximo histórico, graças aos avanços da inteligência artificial e a um estudo de 2013, citadíssimo, segundo o qual 47% dos empregos atualmente exercidos nos EUA estão em risco devido à informatização. O estudo inclui uma classificação de cerca de 700 profissões, ordenadas por ordem crescente de probabilidade de automação. O <u>design gráfico</u> ocupa o 161.º lugar. Nada mau.
:::

- Automation — no texto: <u>**“automation”**</u> / <u>**«automação»**</u>
- Designer — não aparece no texto; identificável em: <u>“Graphic design”</u> / <u>«design gráfico»</u>
- Hype — no texto: <u>**“hype”**</u> / <u>**«hype»**</u>

::: nota
Silvio Lorusso, “What Design Can’t Do: Graphic Design between Automation, Relativism, Élite and Cognitariat,” *Entreprecariat* (blog), February 27, 2017, https://networkcultures.org/entreprecariat/what-design-cant-do/.
:::

::: nota-curta
Lorusso, “What Design Can’t Do.”
:::

::: bibliografia
Lorusso, Silvio. “What Design Can’t Do: Graphic Design between Automation, Relativism, Élite and Cognitariat.” *Entreprecariat* (blog), February 27, 2017. https://networkcultures.org/entreprecariat/what-design-cant-do/.
:::

### Q18 — Zeilinger, 2021

::: palavras-chave
Authorship (1.º, 1.0) · Ownership (2.º, 0.8) · Agency (3.º, 0.6)
:::

::: print
Print: IV. [Un]Credited — Who Signs?
:::

> Using AI art as my core subject of analysis and discussion, I want to consider what interventions can be staged in anthropocentric <u>**ownership**</u> models by rethinking <u>**agency**</u> in and through AI. I will argue that critical uses of AI in digital art can be ideally suited for disturbing conventional notions of <u>the singular, unified artist figure</u>, of the unique artwork, and of anthropocentric perspectives on creativity as such.

::: traducao
Tomando a arte com IA como objeto central de análise e discussão, quero considerar que intervenções podem ser encenadas nos modelos antropocêntricos de <u>**propriedade**</u>, repensando a <u>**agência**</u> na e através da IA. Defenderei que os usos críticos da IA na arte digital podem ser ideais para perturbar as noções convencionais da <u>figura do artista singular e unificado</u>, da obra de arte única e das perspetivas antropocêntricas sobre a criatividade enquanto tal.
:::

- Authorship — não aparece no texto; identificável em: <u>“the singular, unified artist figure”</u> / <u>«figura do artista singular e unificado»</u>
- Ownership — no texto: <u>**“ownership”**</u> / <u>**«propriedade»**</u>
- Agency — no texto: <u>**“agency”**</u> / <u>**«agência»**</u>

::: nota
Martin Zeilinger, *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property* (Lüneburg: meson press, 2021), 9–10, https://doi.org/10.14619/1839.
:::

::: nota-curta
Zeilinger, *Tactical Entanglements*, 9–10.
:::

::: bibliografia
Zeilinger, Martin. *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property*. Lüneburg: meson press, 2021. https://doi.org/10.14619/1839.
:::

### Q19 — Zeilinger, 2021

::: palavras-chave
Imitation (1.º, 1.0) · Authorship (2.º, 0.8) · Creativity (3.º, 0.6)
:::

::: print
Print: IV. [Un]Credited — Original or Copy?
:::

> To rethink <u>**authorship**</u> in AI contexts inevitably requires a reassessment of key assumptions concerning the nature of creative expression. To my mind, influence, <u>**imitation**</u>, copying, and reusing are at the core of all artistic practice and (human) <u>**creativity**</u>. The lines between mimicry and mimesis are blurry, and the most fascinating works of art often emerge out of approaches that entail appropriation, repetition, or iteration.

::: traducao
Repensar a <u>**autoria**</u> em contextos de IA exige inevitavelmente uma reavaliação de pressupostos fundamentais sobre a natureza da expressão criativa. A meu ver, a influência, a <u>**imitação**</u>, a cópia e a reutilização estão no centro de toda a prática artística e da <u>**criatividade**</u> (humana). As fronteiras entre mimetismo e mimese são difusas, e as obras de arte mais fascinantes surgem muitas vezes de abordagens que implicam apropriação, repetição ou iteração.
:::

- Imitation — no texto: <u>**“imitation”**</u> / <u>**«imitação»**</u>
- Authorship — no texto: <u>**“authorship”**</u> / <u>**«autoria»**</u>
- Creativity — no texto: <u>**“creativity”**</u> / <u>**«criatividade»**</u>

::: nota
Martin Zeilinger, *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property* (Lüneburg: meson press, 2021), 21, https://doi.org/10.14619/1839.
:::

::: nota-curta
Zeilinger, *Tactical Entanglements*, 21.
:::

::: bibliografia
Zeilinger, Martin. *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property*. Lüneburg: meson press, 2021. https://doi.org/10.14619/1839.
:::

### Q20 — Hernández-Ramírez & Ferreira, 2024

::: palavras-chave
Value (1.º, 1.0) · Labour (2.º, 0.8) · Automation (3.º, 0.6)
:::

::: print
Print: IV. [Un]Credited — What the Machine Takes: Data and Labour
:::

> Alice is the senior managing editor at a publishing house with no artistic training. Bob is a <u>freelance illustrator</u> who regularly creates book covers for Alice. Alice begins experimenting with Midjourney and finds the results good enough. She decides to have her younger assistant, Mallory — also not an illustrator — <u>generate the covers using Midjourney</u>. Concluding that <u>Bob’s fees are too high</u>, Alice terminates his contract.

::: traducao
A Alice é editora-executiva sénior numa editora e não tem formação artística. O Bob é um <u>ilustrador freelancer</u> que cria regularmente capas de livros para a Alice. A Alice começa a experimentar o Midjourney e acha os resultados suficientemente bons. Decide pedir à sua assistente mais nova, a Mallory — que também não é ilustradora —, que <u>gere as capas com o Midjourney</u>. Concluindo que <u>os honorários do Bob são demasiado altos</u>, a Alice rescinde-lhe o contrato.
:::

- Value — não aparece no texto; identificável em: <u>“Bob’s fees are too high”</u> / <u>«os honorários do Bob são demasiado altos»</u>
- Labour — não aparece no texto; identificável em: <u>“freelance illustrator”</u> / <u>«ilustrador freelancer»</u>
- Automation — não aparece no texto; identificável em: <u>“generate the covers using Midjourney”</u> / <u>«gere as capas com o Midjourney»</u>

::: nota
Rodrigo Hernández-Ramírez and João Batalheiro Ferreira, “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant,” *She Ji: The Journal of Design, Economics, and Innovation* 10, no. 4 (2024): 427, https://doi.org/10.1016/j.sheji.2024.11.002.
:::

::: nota-curta
Hernández-Ramírez and Ferreira, “Future End of Design Work,” 427.
:::

::: bibliografia
Hernández-Ramírez, Rodrigo, and João Batalheiro Ferreira. “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant.” *She Ji: The Journal of Design, Economics, and Innovation* 10, no. 4 (2024): 414–40. https://doi.org/10.1016/j.sheji.2024.11.002.
:::

### Q21 — Hernández-Ramírez & Ferreira, 2024

::: palavras-chave
Labour (1.º, 1.0) · Data (2.º, 0.8) · Bias (3.º, 0.6)
:::

::: print
Print: IV. [Un]Credited — What the Machine Takes: Data and Labour
:::

> While GenAI is very effective at remixing visual styles, its approach is based on stereotypes rather than archetypical features. For training foundation models, datasets must be curated and tagged by humans, and it is during this process that <u>**biases**</u> of all kinds, including aesthetic ones, are introduced. <u>**Data**</u> curation and content moderation are <u>extremely exploitative jobs</u> that are often outsourced to countries in the global south.

::: traducao
Embora a IA generativa seja muito eficaz a remisturar estilos visuais, a sua abordagem assenta em estereótipos e não em traços arquetípicos. Para treinar modelos de base, os conjuntos de dados têm de ser curados e etiquetados por humanos, e é durante esse processo que são introduzidos <u>**enviesamentos**</u> de todo o tipo, incluindo estéticos. A curadoria de <u>**dados**</u> e a moderação de conteúdos são <u>trabalhos de extrema exploração</u>, muitas vezes subcontratados a países do Sul global.
:::

- Labour — não aparece no texto; identificável em: <u>“extremely exploitative jobs”</u> / <u>«trabalhos de extrema exploração»</u>
- Data — no texto: <u>**“Data”**</u> / <u>**«dados»**</u>
- Bias — no texto: <u>**“biases”**</u> / <u>**«enviesamentos»**</u>

::: nota
Rodrigo Hernández-Ramírez and João Batalheiro Ferreira, “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant,” *She Ji: The Journal of Design, Economics, and Innovation* 10, no. 4 (2024): 431, https://doi.org/10.1016/j.sheji.2024.11.002.
:::

::: nota-curta
Hernández-Ramírez and Ferreira, “Future End of Design Work,” 431.
:::

::: bibliografia
Hernández-Ramírez, Rodrigo, and João Batalheiro Ferreira. “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant.” *She Ji: The Journal of Design, Economics, and Innovation* 10, no. 4 (2024): 414–40. https://doi.org/10.1016/j.sheji.2024.11.002.
:::

### Q22 — Zeilinger, 2021

::: palavras-chave
Commons (1.º, 1.0) · Ownership (2.º, 0.8) · Agency (3.º, 0.6)
:::

::: print
Print: IV. [Un]Credited — Whose Is It? From Copyright to the Commons
:::

> Following on from criticisms of the public domain as a type of cultural <u>**commons**</u> that remains constricted through its connection to <u>private property enclosures</u>, I suggest that a posthumanist cultural commons must satisfy at least two requirements: it has to exist beyond assumptions of the centrality of human <u>**agency**</u>; and it must be able to withstand the immediate and constant threat of being assimilated into anthropocentric IP enclosures.

::: traducao
Partindo das críticas ao domínio público enquanto tipo de <u>**comuns**</u> culturais que permanece limitado pela sua ligação aos <u>cercamentos da propriedade privada</u>, sugiro que uns comuns culturais pós-humanistas têm de cumprir pelo menos dois requisitos: têm de existir para lá dos pressupostos da centralidade da <u>**agência**</u> humana; e têm de conseguir resistir à ameaça imediata e constante de serem assimilados pelos cercamentos antropocêntricos da propriedade intelectual.
:::

- Commons — no texto: <u>**“commons”**</u> / <u>**«comuns»**</u>
- Ownership — não aparece no texto; identificável em: <u>“private property enclosures”</u> / <u>«cercamentos da propriedade privada»</u>
- Agency — no texto: <u>**“agency”**</u> / <u>**«agência»**</u>

::: nota
Martin Zeilinger, *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property* (Lüneburg: meson press, 2021), 169, https://doi.org/10.14619/1839.
:::

::: nota-curta
Zeilinger, *Tactical Entanglements*, 169.
:::

::: bibliografia
Zeilinger, Martin. *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property*. Lüneburg: meson press, 2021. https://doi.org/10.14619/1839.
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
Rodrigo Hernández-Ramírez and João Batalheiro Ferreira, “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant,” *She Ji: The Journal of Design, Economics, and Innovation* 10, no. 4 (2024): 434, https://doi.org/10.1016/j.sheji.2024.11.002.
:::

::: nota-curta
Hernández-Ramírez and Ferreira, “Future End of Design Work,” 434.
:::

::: bibliografia
Hernández-Ramírez, Rodrigo, and João Batalheiro Ferreira. “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant.” *She Ji: The Journal of Design, Economics, and Innovation* 10, no. 4 (2024): 414–40. https://doi.org/10.1016/j.sheji.2024.11.002.
:::

### Q24 — Pasquinelli, 2023

::: palavras-chave
Agency (1.º, 1.0) · Automation (2.º, 0.8) · Commons (3.º, 0.6)
:::

::: print
Print: V. [Un]Answered — Reclaiming Agency
:::

> What is at the core of the labour theory of <u>**automation**</u> is, ultimately, <u>a practice of social autonomy</u>. Technologies can be judged, contested, reappropriated, and reinvented only by moving into the matrix of the social relations that originally constituted them. Alternative technologies should be situated in these social relations, in a way not dissimilar to what <u>cooperative movements</u> have done in the past centuries.

::: traducao
O que está no centro da teoria laboral da <u>**automação**</u> é, em última análise, <u>uma prática de autonomia social</u>. As tecnologias só podem ser julgadas, contestadas, reapropriadas e reinventadas entrando na matriz das relações sociais que originalmente as constituíram. As tecnologias alternativas devem situar-se nessas relações sociais, de um modo não muito diferente do que os <u>movimentos cooperativos</u> fizeram nos séculos passados.
:::

- Agency — não aparece no texto; identificável em: <u>“a practice of social autonomy”</u> / <u>«uma prática de autonomia social»</u>
- Automation — no texto: <u>**“automation”**</u> / <u>**«automação»**</u>
- Commons — não aparece no texto; identificável em: <u>“cooperative movements”</u> / <u>«movimentos cooperativos»</u>

::: nota
Matteo Pasquinelli, *The Eye of the Master: A Social History of Artificial Intelligence* (London: Verso, 2023), 252.
:::

::: nota-curta
Pasquinelli, *Eye of the Master*, 252.
:::

::: bibliografia
Pasquinelli, Matteo. *The Eye of the Master: A Social History of Artificial Intelligence*. London: Verso, 2023.
:::

### Q25 — Grba, 2021

::: palavras-chave
Human (1.º, 1.0) · Creativity (2.º, 0.8) · Future (3.º, 0.6)
:::

::: print
Print: V. [Un]Answered — Final Question
:::

> <u>In a broader prospect for versatile and acceptable AI</u>, we need to empower our research, business enterprises and cultural incentives with a courageous and sincere look at ourselves. A constructive insight into <u>the creative AI’s ambiguities</u> requires a profound understanding of the intrinsic contradictions and inconsistencies of <u>**human**</u> mind, including those “protected” by our ignorance, arrogance, hypocrisy, vanity and delusions of self-importance.

::: traducao
<u>Numa perspetiva mais ampla de uma IA versátil e aceitável</u>, precisamos de dotar a nossa investigação, as nossas empresas e os nossos incentivos culturais de um olhar corajoso e sincero sobre nós próprios. Uma compreensão construtiva <u>das ambiguidades da IA criativa</u> exige um conhecimento profundo das contradições e incoerências intrínsecas da mente <u>**humana**</u>, incluindo as que são «protegidas» pela nossa ignorância, arrogância, hipocrisia, vaidade e delírios de autoimportância.
:::

- Human — no texto: <u>**“human”**</u> / <u>**«humana»**</u>
- Creativity — não aparece no texto; identificável em: <u>“the creative AI’s ambiguities”</u> / <u>«das ambiguidades da IA criativa»</u>
- Future — não aparece no texto; identificável em: <u>“In a broader prospect for versatile and acceptable AI”</u> / <u>«Numa perspetiva mais ampla de uma IA versátil e aceitável»</u>

::: nota
Dejan Grba, “Brittle Opacity: Ambiguities of the Creative AI,” in *xCoAx 2021: Proceedings of the 9th Conference on Computation, Communication, Aesthetics & X* (2021), 255, https://2021.xcoax.org.
:::

::: nota-curta
Grba, “Brittle Opacity,” 255.
:::

::: bibliografia
Grba, Dejan. “Brittle Opacity: Ambiguities of the Creative AI.” In *xCoAx 2021: Proceedings of the 9th Conference on Computation, Communication, Aesthetics & X*, 235–60. 2021. https://2021.xcoax.org.
:::

## Referências completas

Bibliografia segundo o Chicago Manual of Style (notas e bibliografia).

Grba, Dejan. “Brittle Opacity: Ambiguities of the Creative AI.” In *xCoAx 2021: Proceedings of the 9th Conference on Computation, Communication, Aesthetics & X*, 235–60. 2021. https://2021.xcoax.org.

Hernández-Ramírez, Rodrigo, and João Batalheiro Ferreira. “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant.” *She Ji: The Journal of Design, Economics, and Innovation* 10, no. 4 (2024): 414–40. https://doi.org/10.1016/j.sheji.2024.11.002.

Lorusso, Silvio. “What Design Can’t Do: Graphic Design between Automation, Relativism, Élite and Cognitariat.” *Entreprecariat* (blog), February 27, 2017. https://networkcultures.org/entreprecariat/what-design-cant-do/.

Pasquinelli, Matteo. *The Eye of the Master: A Social History of Artificial Intelligence*. London: Verso, 2023.

Pasquinelli, Matteo. “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence.” *Spheres: Journal for Digital Cultures*, no. 5 (2019): 1–17.

Ploin, Anne, Rebecca Eynon, Isis Hjorth, and Michael A. Osborne. *AI and the Arts: How Machine Learning Is Changing Artistic Work*. Oxford: Oxford Internet Institute, University of Oxford, 2022.

Zeilinger, Martin. *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property*. Lüneburg: meson press, 2021. https://doi.org/10.14619/1839.

Zylinska, Joanna. *AI Art: Machine Visions and Warped Dreams*. London: Open Humanities Press, 2020.

# [Un]Titled — quotations and keywords

The single source of the app's data: the 25 quotations, their keywords, notes and bibliography entries. `python3 scripts/parse.py` validates it and writes `data/`. How the app chooses the next quotation is described in the README.

## Keywords

In English. A keyword does not have to appear literally in the quotation, but each one is justified by a span of the original text, and each keyword links at least 2 quotations. Every quotation has 3 keywords in order of importance: 1st = main theme (weight 1.0), 2nd = angle (0.8), 3rd = complement (0.6).

When the keyword appears in the text, the word is underlined and bold; when it does not, the excerpt where the concept can be identified is only underlined. The list below each quotation repeats this. Each keyword corresponds to a different part of the text.

Vocabulary (24): Agency, Anthropomorphism, Authorship, Automation, Bias, Collaboration, Commons, Craft, Creativity, Critique, Data, Designer, Future, Human, Hype, Imitation, Intelligence, Labour, Machine, Norm, Opacity, Ownership, Statistics, Value

## Notes and bibliography

They follow the *Chicago Manual of Style*, 17th edition (notes and bibliography). Each quotation has a `::: note` block (only the author, the work and the year, without pages) and a `::: bibliography` block (the entry for its source). In the reader's book, notes are numbered in reading order; the bibliography is alphabetical, lists only the sources used and gives every entry in full. `*…*` marks italics.

The `::: print` blocks record each quotation's chapter and section in the printed edition; the app ignores them.

## The 25 quotations

### Q01 — Zylinska, 2020

::: keywords
Intelligence (1st, 1.0) · Critique (2nd, 0.8) · Hype (3rd, 0.6)
:::

::: print
Print: I. [Un]Intelligent — What We Call Intelligence
:::

> The resurfacing of the <u>hubristic narratives about human futures</u> spurred on by the latest AI research has been accompanied by <u>the excavation of the myth of the robot</u> (and its cousins, the android and the cyborg) as the human’s other, an <u>**intelligent**</u> companion who can always turn into an enemy – such as HAL 9000 from Space Odyssey or the killer robotic dog from season 4 of Black Mirror.

- Intelligence — in the text: <u>**“intelligent”**</u>
- Critique — not in the text; identifiable in: <u>“the excavation of the myth of the robot”</u>
- Hype — not in the text; identifiable in: <u>“hubristic narratives about human futures”</u>
::: note
Joanna Zylinska, *AI Art: Machine Visions and Warped Dreams*, 2020.
:::

::: bibliography
Zylinska, Joanna. *AI Art: Machine Visions and Warped Dreams*. London: Open Humanities Press, 2020.
:::

### Q02 — Pasquinelli, 2019

::: keywords
Statistics (1st, 1.0) · Intelligence (2nd, 0.8) · Hype (3rd, 0.6)
:::

::: print
Print: I. [Un]Intelligent — Intelligence or Statistics?
:::

> Just scraping the surface of <u>AI marketing</u>, one finds a complex <u>**statistical**</u> construct to examine. How are these statistical models constructed? How accurate and reliable are they? What is the relation between statistical models and human <u>**intelligence**</u>? In fact, it would do good to reformulate the naive question ‘Can a machine think?’ into the theoretically sounder question ‘Can a statistical model think?’

- Statistics — in the text: <u>**“statistical”**</u>
- Intelligence — in the text: <u>**“intelligence”**</u>
- Hype — not in the text; identifiable in: <u>“AI marketing”</u>
::: note
Matteo Pasquinelli, “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence,” 2019.
:::

::: bibliography
Pasquinelli, Matteo. “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence.” *Spheres: Journal for Digital Cultures*, no. 5 (2019): 1–17.
:::

### Q03 — Grba, 2021

::: keywords
Hype (1st, 1.0) · Future (2nd, 0.8) · Critique (3rd, 0.6)
:::

::: print
Print: I. [Un]Intelligent — Intelligence or Statistics?
:::

> All branches of the creative AI face a temptation to exploit the ideological authority of digital paradigm and heightened socioeconomic attention to the field. It sometimes leads to <u>overpromising or overstating</u> in AI science and business (prompting hyperbolic media reports), to manipulative strategies in AI art, to <u>dubious speculations about the AI’s capabilities</u> or consequences, and to extreme <u>**futuristic**</u> scenarios, either catastrophic or utopian [...].

- Hype — not in the text; identifiable in: <u>“overpromising or overstating”</u>
- Future — in the text: <u>**“futuristic”**</u>
- Critique — not in the text; identifiable in: <u>“dubious speculations about the AI’s capabilities”</u>
::: note
Dejan Grba, “Brittle Opacity: Ambiguities of the Creative AI,” 2021.
:::

::: bibliography
Grba, Dejan. “Brittle Opacity: Ambiguities of the Creative AI.” In *xCoAx 2021: Proceedings of the 9th Conference on Computation, Communication, Aesthetics & X*, 235–60. 2021.
:::

### Q04 — Pasquinelli, 2019

::: keywords
Data (1st, 1.0) · Bias (2nd, 0.8) · Labour (3rd, 0.6)
:::

::: print
Print: II. [Un]Neutral — Biases: of the World, of the Data, of the Algorithm
:::

> Machine intelligence is trained on vast datasets that are accumulated in ways <u>neither technically neutral or socially impartial</u>. Neutral <u>**data**</u> do not exist, as they are dependent on individual <u>**labour**</u>, personal data and social behaviours that accrue over long periods of time, from extended networks and diverse cultural taxonomies. Training data are probably the most important factor in the quality of the ‘intelligence’ that machine learning algorithms extract.

- Data — in the text: <u>**“data”**</u>
- Bias — not in the text; identifiable in: <u>“neither technically neutral or socially impartial”</u>
- Labour — in the text: <u>**“labour”**</u>
::: note
Matteo Pasquinelli, “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence,” 2019.
:::

::: bibliography
Pasquinelli, Matteo. “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence.” *Spheres: Journal for Digital Cultures*, no. 5 (2019): 1–17.
:::

### Q05 — Pasquinelli, 2023

::: keywords
Bias (1st, 1.0) · Labour (2nd, 0.8) · Automation (3rd, 0.6)
:::

::: print
Print: II. [Un]Neutral — Biases: of the World, of the Data, of the Algorithm
:::

> The class, gender, and racial <u>**bias**</u> that AI systems notoriously amplify should not only be considered a technical flaw, but an intrinsic discriminatory feature of <u>**automation**</u> in a capitalist context. The impact of AI bias is not limited to social oppression: it also leads to an implicit imposition of <u>**labour**</u> and knowledge hierarchies that reinforces the polarisation of skilled and unskilled workers in the job market.

- Bias — in the text: <u>**“bias”**</u>
- Labour — in the text: <u>**“labour”**</u>
- Automation — in the text: <u>**“automation”**</u>
::: note
Matteo Pasquinelli, *The Eye of the Master: A Social History of Artificial Intelligence*, 2023.
:::

::: bibliography
Pasquinelli, Matteo. *The Eye of the Master: A Social History of Artificial Intelligence*. London: Verso, 2023.
:::

### Q06 — Pasquinelli, 2019

::: keywords
Opacity (1st, 1.0) · Machine (2nd, 0.8) · Critique (3rd, 0.6)
:::

::: print
Print: II. [Un]Neutral — Seeing Like a Machine
:::

> Outside computer science, “black box” has become a generic metaphor to indicate the seeming complexity of AI systems as they can appear inscrutable and <u>**opaque**</u>, if not alien and out of control. Projects such as Explainable Artificial Intelligence, Interpretable Deep Learning and Heatmapping among other have demonstrated, however, that it is possible to <u>break into the “black box”</u> and to make its <u>obscure chain of computation</u> interpretable to the users.

- Opacity — in the text: <u>**“opaque”**</u>
- Machine — not in the text; identifiable in: <u>“obscure chain of computation”</u>
- Critique — not in the text; identifiable in: <u>“break into the “black box””</u>
::: note
Matteo Pasquinelli, “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence,” 2019.
:::

::: bibliography
Pasquinelli, Matteo. “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence.” *Spheres: Journal for Digital Cultures*, no. 5 (2019): 1–17.
:::

### Q07 — Ploin et al. (quoting Jake Elwes), 2022

::: keywords
Opacity (1st, 1.0) · Creativity (2nd, 0.8) · Machine (3rd, 0.6)
:::

::: print
Print: II. [Un]Neutral — Seeing Like a Machine
:::

> Right now, we are <u>teaching computers to see</u>, and then, for artists, reverse engineering that to <u>find hacks and poetry</u> in the way that we are teaching computers to see the world. I just think there is something a bit beyond there than just using a random system, although it might just be how complex the algorithm’s becoming. <u>It’s no longer interpretable</u>.

- Opacity — not in the text; identifiable in: <u>“It’s no longer interpretable”</u>
- Creativity — not in the text; identifiable in: <u>“find hacks and poetry”</u>
- Machine — not in the text; identifiable in: <u>“teaching computers to see”</u>
::: note
Jake Elwes, quoted in Anne Ploin et al., *AI and the Arts: How Machine Learning Is Changing Artistic Work*, 2022.
:::

::: bibliography
Ploin, Anne, Rebecca Eynon, Isis Hjorth, and Michael A. Osborne. *AI and the Arts: How Machine Learning Is Changing Artistic Work*. Oxford: Oxford Internet Institute, University of Oxford, 2022.
:::

### Q08 — Grba, 2021

::: keywords
Anthropomorphism (1st, 1.0) · Hype (2nd, 0.8) · Bias (3rd, 0.6)
:::

::: print
Print: II. [Un]Neutral — Anthropomorphism
:::

> <u>**Anthropomorphism**</u> is perhaps the creative AI’s most pronounced ambiguity. It is a tendency to <u>fictionalize the existing narrow AI as the artificial general intelligence</u> (AGI) charged with polar attributes (subjugation vs benevolence) rather than making better efforts to detect and correct in it a full spectrum of elusive human weaknesses, contradictions and <u>**biases**</u> that reflect in every technology (Winner 1980; Lee 2018).

- Anthropomorphism — in the text: <u>**“Anthropomorphism”**</u>
- Hype — not in the text; identifiable in: <u>“fictionalize the existing narrow AI as the artificial general intelligence”</u>
- Bias — in the text: <u>**“biases”**</u>
::: note
Dejan Grba, “Brittle Opacity: Ambiguities of the Creative AI,” 2021.
:::

::: bibliography
Grba, Dejan. “Brittle Opacity: Ambiguities of the Creative AI.” In *xCoAx 2021: Proceedings of the 9th Conference on Computation, Communication, Aesthetics & X*, 235–60. 2021.
:::

### Q09 — Hernández-Ramírez & Batalheiro Ferreira, 2024

::: keywords
Anthropomorphism (1st, 1.0) · Hype (2nd, 0.8) · Machine (3rd, 0.6)
:::

::: print
Print: II. [Un]Neutral — Anthropomorphism
:::

> GenAI models have no concept of what the image represents, that is why they are notoriously inept at representing certain parts of the human body, such as hands. <u>Contrary to what is often implied by proponents of the technology</u>, <u>GenAI systems</u> do not understand what they are doing, nor do they comprehend the context in which they operate. GenAI models do not reason; <u>they do not experience anything whatsoever</u>.

- Anthropomorphism — not in the text; identifiable in: <u>“they do not experience anything whatsoever”</u>
- Hype — not in the text; identifiable in: <u>“Contrary to what is often implied by proponents of the technology”</u>
- Machine — not in the text; identifiable in: <u>“GenAI systems”</u>
::: note
Rodrigo Hernández-Ramírez and João Batalheiro Ferreira, “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant,” 2024.
:::

::: bibliography
Hernández-Ramírez, Rodrigo, and João Batalheiro Ferreira. “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant.” *She Ji: The Journal of Design, Economics, and Innovation* 10, no. 4 (2024): 414–40.
:::

### Q10 — Pasquinelli, 2019

::: keywords
Norm (1st, 1.0) · Statistics (2nd, 0.8) · Bias (3rd, 0.6)
:::

::: print
Print: II. [Un]Neutral — Error, Norm and the New
:::

> Eventually, the effect of machine learning on world diversity is normalisation, that is, an equalisation of anomalies to an average <u>**norm**</u>. The technical term regression actually refers to the phenomenon of <u>regression towards the mean</u> that Francis Galton observed measuring the heights of people. Neural networks for facial recognition, for instance, show <u>a tendency to favour images of people with light skin colour</u>.

- Norm — in the text: <u>**“norm”**</u>
- Statistics — not in the text; identifiable in: <u>“regression towards the mean”</u>
- Bias — not in the text; identifiable in: <u>“a tendency to favour images of people with light skin colour”</u>
::: note
Matteo Pasquinelli, “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence,” 2019.
:::

::: bibliography
Pasquinelli, Matteo. “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence.” *Spheres: Journal for Digital Cultures*, no. 5 (2019): 1–17.
:::

### Q11 — Pasquinelli, 2019

::: keywords
Imitation (1st, 1.0) · Creativity (2nd, 0.8) · Statistics (3rd, 0.6)
:::

::: print
Print: III. [Un]Designer — The Machine: Creator or Instrument?
:::

> The trite question “Can AI make art?” should be reformulated in technical terms: Can AI create works that are not <u>**imitations**</u> of the past? Is AI able to extrapolate beyond the stylistic boundaries of the training data? The answer is: not really. The ‘<u>**creativity**</u>’ of machine learning is limited to the <u>detection of the old styles from the training data</u> and the subsequent random improvisation along such styles.

- Imitation — in the text: <u>**“imitations”**</u>
- Creativity — in the text: <u>**“creativity”**</u>
- Statistics — not in the text; identifiable in: <u>“detection of the old styles from the training data”</u>
::: note
Matteo Pasquinelli, “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence,” 2019.
:::

::: bibliography
Pasquinelli, Matteo. “How a Machine Learns and Fails: A Grammar of Error for Artificial Intelligence.” *Spheres: Journal for Digital Cultures*, no. 5 (2019): 1–17.
:::

### Q12 — Zylinska, 2020

::: keywords
Creativity (1st, 1.0) · Imitation (2nd, 0.8) · Norm (3rd, 0.6)
:::

::: print
Print: III. [Un]Designer — The Machine: Creator or Instrument?
:::

> For Aristotle, all art was mimetic, but mimesis, proceeding by addition and not just repetition, involved what we would today call a ‘remediation’ (Bolter and Grusin 2002) of nature. It was thus a form of <u>**creative**</u> engagement, although one that was not yet linked to the humanist notions of originality and genius. Unlike mimesis, ‘style transfer’ is <u>pure mimicry</u>: <u>a belaboured resemblance</u> which is also a masquerade.

- Creativity — in the text: <u>**“creative”**</u>
- Imitation — not in the text; identifiable in: <u>“pure mimicry”</u>
- Norm — not in the text; identifiable in: <u>“a belaboured resemblance”</u>
::: note
Joanna Zylinska, *AI Art: Machine Visions and Warped Dreams*, 2020.
:::

::: bibliography
Zylinska, Joanna. *AI Art: Machine Visions and Warped Dreams*. London: Open Humanities Press, 2020.
:::

### Q13 — Ploin et al. (quoting Robbie Barrat), 2022

::: keywords
Agency (1st, 1.0) · Data (2nd, 0.8) · Craft (3rd, 0.6)
:::

::: print
Print: III. [Un]Designer — Human Agency: Craft, Judgement, Curation
:::

> [...] If you wanted to make a generated landscape in the ‘70s, you would have to program it into the computer, draw ground on the bottom, draw trees in the middle, and draw sky on the top of the painting. You would have to <u>hard-code rules into the computer</u>, and the computer would execute those perfectly. But with neural networks, what happens is <u>you’re still feeding rules to the machine</u>, but it happens through the <u>**dataset**</u>. [...] (Robbie Barrat)

- Agency — not in the text; identifiable in: <u>“you’re still feeding rules to the machine”</u>
- Data — in the text: <u>**“dataset”**</u>
- Craft — not in the text; identifiable in: <u>“hard-code rules into the computer”</u>
::: note
Robbie Barrat, quoted in Anne Ploin et al., *AI and the Arts: How Machine Learning Is Changing Artistic Work*, 2022.
:::

::: bibliography
Ploin, Anne, Rebecca Eynon, Isis Hjorth, and Michael A. Osborne. *AI and the Arts: How Machine Learning Is Changing Artistic Work*. Oxford: Oxford Internet Institute, University of Oxford, 2022.
:::

### Q14 — Zylinska, 2020

::: keywords
Collaboration (1st, 1.0) · Machine (2nd, 0.8) · Human (3rd, 0.6)
:::

::: print
Print: III. [Un]Designer — Shared Agency
:::

> A post-humanist art history would see instead all art works, from cave paintings through to the works of so-called Great Masters and contemporary experiments with <u>all kinds of technologies</u>, as having been produced by <u>**human**</u> artists <u>in an assembly with a plethora of</u> nonhuman agents: drives, impulses, viruses, drugs, various organic and nonorganic substances and devices, as well as all sorts of networks – from mycelium through to the Internet.

- Collaboration — not in the text; identifiable in: <u>“in an assembly with a plethora of”</u>
- Machine — not in the text; identifiable in: <u>“all kinds of technologies”</u>
- Human — in the text: <u>**“human”**</u>
::: note
Joanna Zylinska, *AI Art: Machine Visions and Warped Dreams*, 2020.
:::

::: bibliography
Zylinska, Joanna. *AI Art: Machine Visions and Warped Dreams*. London: Open Humanities Press, 2020.
:::

### Q15 — Zeilinger, 2021

::: keywords
Agency (1st, 1.0) · Collaboration (2nd, 0.8) · Human (3rd, 0.6)
:::

::: print
Print: III. [Un]Designer — Shared Agency
:::

> How does <u>**human**</u> agency <u>relate to its algorithmic and machinic others</u>? What new horizons of critique become possible when creative <u>**agency**</u>, in its links to authorship and ownership, are rethought in and through AI, in speculative approximations of posthumanist agential assemblages whose works and workings push beyond anthropocentric and humanist ontologies of creativity and artfulness, intellectual property and cultural ownership?

- Agency — in the text: <u>**“agency”**</u>
- Collaboration — not in the text; identifiable in: <u>“relate to its algorithmic and machinic others”</u>
- Human — in the text: <u>**“human”**</u>
::: note
Martin Zeilinger, *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property*, 2021.
:::

::: bibliography
Zeilinger, Martin. *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property*. Lüneburg: meson press, 2021.
:::

### Q16 — Lorusso, 2017

::: keywords
Designer (1st, 1.0) · Value (2nd, 0.8) · Labour (3rd, 0.6)
:::

::: print
Print: III. [Un]Designer — What Is the Designer Worth?
:::

> “The thing that pisses me off the most is <u>the degradation of the intellectual role</u> of the <u>**designer**</u>.” This is what my friend tells me, as we listen to each other’s anguished outpourings replete with <u>VAT numbers, freelancing and short-term contracts</u>. And that made me wonder what constitutes that role, whether it actually existed, how it vanished and what replaced it.

- Designer — in the text: <u>**“designer”**</u>
- Value — not in the text; identifiable in: <u>“the degradation of the intellectual role”</u>
- Labour — not in the text; identifiable in: <u>“VAT numbers, freelancing and short-term contracts”</u>
::: note
Silvio Lorusso, “What Design Can’t Do: Graphic Design between Automation, Relativism, Élite and Cognitariat,” 2017.
:::

::: bibliography
Lorusso, Silvio. “What Design Can’t Do: Graphic Design between Automation, Relativism, Élite and Cognitariat.” *Entreprecariat* (blog), February 27, 2017.
:::

### Q17 — Lorusso, 2017

::: keywords
Automation (1st, 1.0) · Designer (2nd, 0.8) · Hype (3rd, 0.6)
:::

::: print
Print: III. [Un]Designer — What Is the Designer Worth?
:::

> Nowadays, the <u>**hype**</u> around <u>**automation**</u> is back to its record high thanks to the advances in artificial intelligence and to an ultra-cited 2013 study according to which 47% of the jobs currently performed in the US are put at risk by computerization. The study includes a ranking of about 700 professions ordered by probability of automation in ascending order. <u>Graphic design</u> occupies the 161st place. Not bad.

- Automation — in the text: <u>**“automation”**</u>
- Designer — not in the text; identifiable in: <u>“Graphic design”</u>
- Hype — in the text: <u>**“hype”**</u>
::: note
Silvio Lorusso, “What Design Can’t Do: Graphic Design between Automation, Relativism, Élite and Cognitariat,” 2017.
:::

::: bibliography
Lorusso, Silvio. “What Design Can’t Do: Graphic Design between Automation, Relativism, Élite and Cognitariat.” *Entreprecariat* (blog), February 27, 2017.
:::

### Q18 — Zeilinger, 2021

::: keywords
Authorship (1st, 1.0) · Ownership (2nd, 0.8) · Agency (3rd, 0.6)
:::

::: print
Print: IV. [Un]Credited — Who Signs?
:::

> Using AI art as my core subject of analysis and discussion, I want to consider what interventions can be staged in anthropocentric <u>**ownership**</u> models by rethinking <u>**agency**</u> in and through AI. I will argue that critical uses of AI in digital art can be ideally suited for disturbing conventional notions of <u>the singular, unified artist figure</u>, of the unique artwork, and of anthropocentric perspectives on creativity as such.

- Authorship — not in the text; identifiable in: <u>“the singular, unified artist figure”</u>
- Ownership — in the text: <u>**“ownership”**</u>
- Agency — in the text: <u>**“agency”**</u>
::: note
Martin Zeilinger, *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property*, 2021.
:::

::: bibliography
Zeilinger, Martin. *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property*. Lüneburg: meson press, 2021.
:::

### Q19 — Zeilinger, 2021

::: keywords
Imitation (1st, 1.0) · Authorship (2nd, 0.8) · Creativity (3rd, 0.6)
:::

::: print
Print: IV. [Un]Credited — Original or Copy?
:::

> To rethink <u>**authorship**</u> in AI contexts inevitably requires a reassessment of key assumptions concerning the nature of creative expression. To my mind, influence, <u>**imitation**</u>, copying, and reusing are at the core of all artistic practice and (human) <u>**creativity**</u>. The lines between mimicry and mimesis are blurry, and the most fascinating works of art often emerge out of approaches that entail appropriation, repetition, or iteration.

- Imitation — in the text: <u>**“imitation”**</u>
- Authorship — in the text: <u>**“authorship”**</u>
- Creativity — in the text: <u>**“creativity”**</u>
::: note
Martin Zeilinger, *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property*, 2021.
:::

::: bibliography
Zeilinger, Martin. *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property*. Lüneburg: meson press, 2021.
:::

### Q20 — Hernández-Ramírez & Batalheiro Ferreira, 2024

::: keywords
Value (1st, 1.0) · Labour (2nd, 0.8) · Automation (3rd, 0.6)
:::

::: print
Print: IV. [Un]Credited — What the Machine Takes: Data and Labour
:::

> Alice is the senior managing editor at a publishing house with no artistic training. Bob is a <u>freelance illustrator</u> who regularly creates book covers for Alice. Alice begins experimenting with Midjourney and finds the results good enough. She decides to have her younger assistant, Mallory — also not an illustrator — <u>generate the covers using Midjourney</u>. Concluding that <u>Bob’s fees are too high</u>, Alice terminates his contract.

- Value — not in the text; identifiable in: <u>“Bob’s fees are too high”</u>
- Labour — not in the text; identifiable in: <u>“freelance illustrator”</u>
- Automation — not in the text; identifiable in: <u>“generate the covers using Midjourney”</u>
::: note
Rodrigo Hernández-Ramírez and João Batalheiro Ferreira, “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant,” 2024.
:::

::: bibliography
Hernández-Ramírez, Rodrigo, and João Batalheiro Ferreira. “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant.” *She Ji: The Journal of Design, Economics, and Innovation* 10, no. 4 (2024): 414–40.
:::

### Q21 — Hernández-Ramírez & Batalheiro Ferreira, 2024

::: keywords
Labour (1st, 1.0) · Data (2nd, 0.8) · Bias (3rd, 0.6)
:::

::: print
Print: IV. [Un]Credited — What the Machine Takes: Data and Labour
:::

> While GenAI is very effective at remixing visual styles, its approach is based on stereotypes rather than archetypical features. For training foundation models, datasets must be curated and tagged by humans, and it is during this process that <u>**biases**</u> of all kinds, including aesthetic ones, are introduced. <u>**Data**</u> curation and content moderation are <u>extremely exploitative jobs</u> that are often outsourced to countries in the global south.

- Labour — not in the text; identifiable in: <u>“extremely exploitative jobs”</u>
- Data — in the text: <u>**“Data”**</u>
- Bias — in the text: <u>**“biases”**</u>
::: note
Rodrigo Hernández-Ramírez and João Batalheiro Ferreira, “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant,” 2024.
:::

::: bibliography
Hernández-Ramírez, Rodrigo, and João Batalheiro Ferreira. “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant.” *She Ji: The Journal of Design, Economics, and Innovation* 10, no. 4 (2024): 414–40.
:::

### Q22 — Zeilinger, 2021

::: keywords
Commons (1st, 1.0) · Ownership (2nd, 0.8) · Agency (3rd, 0.6)
:::

::: print
Print: IV. [Un]Credited — Whose Is It? From Copyright to the Commons
:::

> Following on from criticisms of the public domain as a type of cultural <u>**commons**</u> that remains constricted through its connection to <u>private property enclosures</u>, I suggest that a posthumanist cultural commons must satisfy at least two requirements: it has to exist beyond assumptions of the centrality of human <u>**agency**</u>; and it must be able to withstand the immediate and constant threat of being assimilated into anthropocentric IP enclosures.

- Commons — in the text: <u>**“commons”**</u>
- Ownership — not in the text; identifiable in: <u>“private property enclosures”</u>
- Agency — in the text: <u>**“agency”**</u>
::: note
Martin Zeilinger, *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property*, 2021.
:::

::: bibliography
Zeilinger, Martin. *Tactical Entanglements: AI Art, Creative Agency, and the Limits of Intellectual Property*. Lüneburg: meson press, 2021.
:::

### Q23 — Hernández-Ramírez & Batalheiro Ferreira, 2024

::: keywords
Craft (1st, 1.0) · Designer (2nd, 0.8) · Automation (3rd, 0.6)
:::

::: print
Print: V. [Un]Answered — What Cannot Be Automated
:::

> Design is a <u>**craft**</u>, in the broadest sense: the enduring human impulse to do a job well for its own sake. It requires deliberate practice, learning by doing, and <u>years of experience in a specific domain to achieve expertise and, eventually, mastery</u>. Design is also not magic; it is not a trick that can be summoned by <u>clicking a button or writing a clever prompt</u>. Design is hard work.

- Craft — in the text: <u>**“craft”**</u>
- Designer — not in the text; identifiable in: <u>“years of experience in a specific domain to achieve expertise and, eventually, mastery”</u>
- Automation — not in the text; identifiable in: <u>“clicking a button or writing a clever prompt”</u>
::: note
Rodrigo Hernández-Ramírez and João Batalheiro Ferreira, “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant,” 2024.
:::

::: bibliography
Hernández-Ramírez, Rodrigo, and João Batalheiro Ferreira. “The Future End of Design Work: A Critical Overview of Managerialism, Generative AI, and the Nature of Knowledge Work, and Why Craft Remains Relevant.” *She Ji: The Journal of Design, Economics, and Innovation* 10, no. 4 (2024): 414–40.
:::

### Q24 — Pasquinelli, 2023

::: keywords
Agency (1st, 1.0) · Automation (2nd, 0.8) · Commons (3rd, 0.6)
:::

::: print
Print: V. [Un]Answered — Reclaiming Agency
:::

> What is at the core of the labour theory of <u>**automation**</u> is, ultimately, <u>a practice of social autonomy</u>. Technologies can be judged, contested, reappropriated, and reinvented only by moving into the matrix of the social relations that originally constituted them. Alternative technologies should be situated in these social relations, in a way not dissimilar to what <u>cooperative movements</u> have done in the past centuries.

- Agency — not in the text; identifiable in: <u>“a practice of social autonomy”</u>
- Automation — in the text: <u>**“automation”**</u>
- Commons — not in the text; identifiable in: <u>“cooperative movements”</u>
::: note
Matteo Pasquinelli, *The Eye of the Master: A Social History of Artificial Intelligence*, 2023.
:::

::: bibliography
Pasquinelli, Matteo. *The Eye of the Master: A Social History of Artificial Intelligence*. London: Verso, 2023.
:::

### Q25 — Grba, 2021

::: keywords
Human (1st, 1.0) · Creativity (2nd, 0.8) · Future (3rd, 0.6)
:::

::: print
Print: V. [Un]Answered — Final Question
:::

> <u>In a broader prospect for versatile and acceptable AI</u>, we need to empower our research, business enterprises and cultural incentives with a courageous and sincere look at ourselves. A constructive insight into <u>the creative AI’s ambiguities</u> requires a profound understanding of the intrinsic contradictions and inconsistencies of <u>**human**</u> mind, including those “protected” by our ignorance, arrogance, hypocrisy, vanity and delusions of self-importance.

- Human — in the text: <u>**“human”**</u>
- Creativity — not in the text; identifiable in: <u>“the creative AI’s ambiguities”</u>
- Future — not in the text; identifiable in: <u>“In a broader prospect for versatile and acceptable AI”</u>
::: note
Dejan Grba, “Brittle Opacity: Ambiguities of the Creative AI,” 2021.
:::

::: bibliography
Grba, Dejan. “Brittle Opacity: Ambiguities of the Creative AI.” In *xCoAx 2021: Proceedings of the 9th Conference on Computation, Communication, Aesthetics & X*, 235–60. 2021.
:::

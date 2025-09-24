// script.js

// Novo array para armazenar o histórico do quiz para o PDF
const quizHistory = [];

// Array de perguntas do quiz de Português
const allQuestions = [
  {
    "id": "q1",
    "type": "multiple_choice",
    "pergunta": "Com base no título 'A velhinha contrabandista' e nas características gerais do gênero, qual das opções melhor descreve a provável abordagem da crônica?",
    "opcoes": [
      "Um relato histórico detalhado sobre um crime de contrabando.",
      "Uma reflexão crítica sobre a velhice e suas limitações.",
      "Uma narrativa curta, com toques de humor ou ironia, sobre um acontecimento cotidiano ou inusitado.",
      "Um manual de instruções sobre como realizar contrabando sem ser pego."
    ],
    "respostaCorreta": "Uma narrativa curta, com toques de humor ou ironia, sobre um acontecimento cotidiano ou inusitado.",
    "imagem": "",
    "feedbackCorreto": "Parabéns! A crônica tem como característica principal abordar temas do cotidiano de forma leve, muitas vezes com humor, ironia ou reflexão crítica. O título 'A velhinha contrabandista' já sugere um contraste (velhinha vs. contrabandista) que pode ser explorado de forma inusitada ou divertida.",
    "feedbackIncorreto": "Ops, essa não foi a resposta correta. O gênero crônica geralmente aborda temas do cotidiano de forma leve, com humor ou ironia. A opção correta descreve bem essa característica."
  },
  {
    "id": "q2",
    "type": "single_fill_in_the_blank",
    "pergunta": "Após a leitura da crônica 'A velhinha contrabandista', identifique o conflito principal da história e explique como ele é desenvolvido ao longo do texto.",
    "correctAnswer": "A desconfiança do fiscal em relação à velhinha e seu saco de areia, revelando o contrabando da lambreta.",
    "hint": "Pense na principal tensão que move a narrativa (fiscal vs. velhinha) e como ela se desenrola até a revelação final.",
    "imagem": "",
    "feedbackCorreto": "Excelente! Sua resposta demonstra compreensão. A resposta esperada abordava: O conflito principal reside na desconfiança do fiscal da alfândega em relação à velhinha, que passa diariamente com um saco suspeito. Ele se desenvolve através das repetidas abordagens do fiscal, a insistência da velhinha em dizer que leva apenas areia, até a sua confissão final de que o contrabando era a própria lambreta, e não o conteúdo do saco.",
    "feedbackIncorreto": "Ops! Embora o quiz avance, a resposta esperada para esta questão seria: O conflito principal reside na desconfiança do fiscal da alfândega e seu saco. Ele se desenvolve através da insistência do fiscal e da astúcia da velhinha, culminando na revelação surpreendente de que o contrabando era a própria lambreta.",
    "inputType": "textarea"
  },
  {
    "id": "q3",
    "type": "multiple_choice",
    "pergunta": "Qual é a principal função do personagem da 'velhinha' na crônica 'A velhinha contrabandista'?",
    "opcoes": [
      "Representar a inocência e a fragilidade da terceira idade.",
      "Ser um mero obstáculo para os fiscais da alfândega.",
      "Provocar a reflexão sobre preconceitos ou sobre a natureza humana, muitas vezes através de uma situação inusitada.",
      "Demonstrar as consequências negativas do crime."
    ],
    "respostaCorreta": "Provocar a reflexão sobre preconceitos ou sobre a natureza humana, muitas vezes através de uma situação inusitada.",
    "imagem": "",
    "feedbackCorreto": "Isso mesmo! Personagens centrais em crônicas frequentemente servem como um espelho para questões sociais, preconceitos ou comportamentos humanos, utilizando situações banais ou surpreendentes para fazer o leitor pensar.",
    "feedbackIncorreto": "A velhinha, com seu contraste 'velhinha contrabandista', provoca reflexão sobre preconceitos e a natureza humana, usando uma situação inusitada para fazer o leitor pensar. A opção correta é c)."
  },
  {
    "id": "q4",
    "type": "single_fill_in_the_blank",
    "pergunta": "Se a crônica 'A velhinha contrabandista' apresenta uma reviravolta ou um final surpreendente, descreva-o e comente o efeito que ele causa no leitor.",
    "correctAnswer": "A velhinha revela que o contrabando não era a areia, mas a lambreta, causando surpresa e humor.",
    "hint": "Lembre-se do que o fiscal esperava encontrar e o que realmente era o objeto do contrabando. Qual foi a reação final do leitor?",
    "imagem": "",
    "feedbackCorreto": "Excelente! Sua resposta demonstra compreensão. A resposta esperada abordava: A reviravolta ocorre quando a velhinha finalmente revela ao fiscal que o contrabando não era o que estava no saco (a areia), mas sim a lambreta que ela usava para passar diariamente. Isso causa no leitor um sentimento de surpresa e humor, pois a expectativa era de que o contrabando estivesse escondido, e não 'à vista', desafiando a lógica comum e os estereótipos.",
    "feedbackIncorreto": "Ops! Embora o quiz avance, a resposta esperada para esta questão seria: A reviravolta ocorre quando a velhinha revela que o contrabando não era o conteúdo do saco, mas sim a lambreta. Esse final inesperado gera surpresa e humor no leitor, quebrando a expectativa.",
    "inputType": "textarea"
  },
  {
    "id": "q5",
    "type": "multiple_choice",
    "pergunta": "Qual elemento da tira se assemelha à provável ironia ou humor da crônica 'A velhinha contrabandista'?",
    "opcoes": [
      "A linguagem formal utilizada pelos personagens.",
      "A situação cotidiana que se resolve de forma previsível.",
      "A quebra de expectativa ou o contraste entre a aparência e a realidade.",
      "O cenário urbano onde a ação acontece."
    ],
    "respostaCorreta": "A quebra de expectativa ou o contraste entre a aparência e a realidade.",
    "imagem": "imagem_01.png",
    "feedbackCorreto": "Acertou! Tanto na tira quanto na crônica, o humor ou a ironia frequentemente surgem da diferença entre o que se espera de uma situação ou personagem e o que realmente acontece, ou seja, da quebra de expectativa.",
    "feedbackIncorreto": "O humor na crônica e em tiras frequentemente vem da quebra de expectativa ou do contraste entre a aparência e a realidade, subvertendo o que se esperava."
  },
  {
    "id": "q6",
    "type": "multi_part_fill_in_the_blank",
    "pergunta": "Na frase 'A velhinha era muito astuta e sagaz, sempre com um sorriso gentil no rosto enrugado.', identifique todos os adjetivos e classifique-os quanto à sua formação (simples ou composto) e quanto à flexão de gênero (biforme ou uniforme).",
    "parts": [
      {"label": "a) Astuta:", "correctAnswer": "Simples, Biforme", "hint": "Um radical, duas formas (feminino/masculino).", "inputType": "text"},
      {"label": "b) Sagaz:", "correctAnswer": "Simples, Uniforme", "hint": "Um radical, uma forma para ambos os gêneros.", "inputType": "text"},
      {"label": "c) Gentil:", "correctAnswer": "Simples, Uniforme", "hint": "Um radical, uma forma para ambos os gêneros.", "inputType": "text"},
      {"label": "d) Enrugado:", "correctAnswer": "Simples, Biforme", "hint": "Um radical, duas formas (feminino/masculino).", "inputType": "text"}
    ],
    "imagem": "",
    "feedbackCorreto": "Todas as suas classificações estão corretas!",
    "feedbackIncorreto": "Revise suas classificações. As respostas esperadas eram: a) Simples, Biforme; b) Simples, Uniforme; c) Simples, Uniforme; d) Simples, Biforme."
  },
  {
    "id": "q7",
    "type": "multiple_choice",
    "pergunta": "Em 'O velho casarão azul-turquesa abrigava muitos segredos.', o adjetivo destacado é classificado como:",
    "opcoes": [
      "Simples e biforme",
      "Composto e uniforme",
      "Primitivo e biforme",
      "Derivado e uniforme"
    ],
    "respostaCorreta": "Composto e uniforme",
    "imagem": "",
    "feedbackCorreto": "Correto! 'Azul-turquesa' é um adjetivo composto por ter dois radicais ('azul' + 'turquesa'). É uniforme porque mantém a mesma forma para o masculino e o feminino (o casarão azul-turquesa, a casa azul-turquesa).",
    "feedbackIncorreto": "O adjetivo 'azul-turquesa' é composto (dois radicais) e uniforme (não muda para masculino/feminino). A opção correta é b)."
  },
  {
    "id": "q8",
    "type": "multi_part_fill_in_the_blank",
    "pergunta": "Transforme os substantivos abaixo em adjetivos derivados correspondentes:",
    "parts": [
      {"label": "a) Dúvida:", "correctAnswer": "Duvidoso", "hint": "Pense no adjetivo que descreve algo cheio de dúvida.", "inputType": "text"},
      {"label": "b) Medo:", "correctAnswer": "Medroso", "hint": "Quem sente medo é...", "inputType": "text"},
      {"label": "c) Brasil:", "correctAnswer": "Brasileiro", "hint": "O adjetivo que indica nacionalidade.", "inputType": "text"},
      {"label": "d) Cuidado:", "correctAnswer": "Cuidadoso", "hint": "Quem tem muito cuidado é...", "inputType": "text"}
    ],
    "imagem": "",
    "feedbackCorreto": "Excelente! Todas as suas transformações estão corretas!",
    "feedbackIncorreto": "Revise suas transformações. As respostas esperadas eram: a) Duvidoso; b) Medroso; c) Brasileiro; d) Cuidadoso."
  },
  {
    "id": "q9",
    "type": "multiple_choice",
    "pergunta": "O adjetivo 'feliz' é classificado como:",
    "opcoes": [
      "Biforme",
      "Composto",
      "Derivado",
      "Uniforme"
    ],
    "respostaCorreta": "Uniforme",
    "imagem": "",
    "feedbackCorreto": "Isso mesmo! O adjetivo 'feliz' mantém a mesma forma tanto para o masculino ('o homem feliz') quanto para o feminino ('a mulher feliz'). Adjetivos uniformes têm uma única forma para ambos os gêneros.",
    "feedbackIncorreto": "O adjetivo 'feliz' é uniforme, pois mantém a mesma forma para o masculino e o feminino. A opção correta é d)."
  },
  {
    "id": "q10",
    "type": "multi_part_fill_in_the_blank",
    "pergunta": "Classifique os adjetivos sublinhados quanto ao seu grau (comparativo ou superlativo) e, se for superlativo, especifique se é absoluto (analítico ou sintético) ou relativo:",
    "parts": [
      {"label": "a) Ela era mais esperta que qualquer guarda.", "correctAnswer": "Comparativo de Superioridade", "hint": "Há uma comparação entre dois elementos.", "inputType": "text"},
      {"label": "b) A mercadoria estava caríssima.", "correctAnswer": "Superlativo Absoluto Sintético", "hint": "Intensidade máxima com sufixo (-íssima).", "inputType": "text"},
      {"label": "c) Aquele era o produto menos procurado do mercado.", "correctAnswer": "Superlativo Relativo de Inferioridade", "hint": "Intensidade em relação a um grupo, indicando 'o menos'.", "inputType": "text"},
      {"label": "d) Ela estava muito nervosa.", "correctAnswer": "Superlativo Absoluto Analítico", "hint": "Intensidade máxima com advérbio ('muito').", "inputType": "text"}
    ],
    "imagem": "",
    "feedbackCorreto": "Excelente! Todas as suas classificações de grau estão corretas!",
    "feedbackIncorreto": "Revise suas classificações. As respostas esperadas eram: a) Comparativo de Superioridade; b) Superlativo Absoluto Sintético; c) Superlativo Relativo de Inferioridade; d) Superlativo Absoluto Analítico."
  },
  {
    "id": "q11",
    "type": "multiple_choice",
    "pergunta": "Qual das frases abaixo apresenta um adjetivo pátrio?",
    "opcoes": [
      "Aquele homem trabalhador construiu sua casa.",
      "O café brasileiro é famoso mundialmente.",
      "Ela comprou um vestido novo.",
      "As crianças felizes brincavam no parque."
    ],
    "respostaCorreta": "O café brasileiro é famoso mundialmente.",
    "imagem": "",
    "feedbackCorreto": "Correto! Adjetivos pátrios são aqueles que indicam a origem ou nacionalidade de uma pessoa ou coisa. 'Brasileiro' indica a origem do café.",
    "feedbackIncorreto": "Adjetivos pátrios são aqueles que indicam a origem ou nacionalidade. 'Brasileiro' é o exemplo correto de adjetivo pátrio. A opção correta é b)."
  },
  {
    "id": "q12",
    "type": "single_fill_in_the_blank",
    "pergunta": "Crie uma frase utilizando um adjetivo composto e um adjetivo derivado. Sublinhe ambos.",
    "correctAnswer": "A menina de olhos verde-claros usava um vestido florido.",
    "hint": "Lembre-se: adjetivo composto tem dois radicais (ex: azul-claro) e adjetivo derivado se forma a partir de outra palavra (ex: florido de flor).",
    "imagem": "",
    "feedbackCorreto": "Excelente! Sua frase contém um adjetivo composto e um derivado. Exemplo similar: 'A menina de olhos verde-claros usava um vestido florido.'",
    "feedbackIncorreto": "Ops! Embora o quiz avance, a resposta esperada para esta questão seria uma frase contendo um adjetivo composto (ex: 'verde-claros') e um adjetivo derivado (ex: 'florido').",
    "inputType": "textarea"
  },
  {
    "id": "q13",
    "type": "multi_part_fill_in_the_blank",
    "pergunta": "Com base na crônica 'A velhinha contrabandista', complete as análises abaixo:",
    "parts": [
      {"label": "a) O texto fala sobre (resuma, com suas palavras, a história lida):", "correctAnswer": "A história de uma velhinha que contrabandeava a lambreta, disfarçada com um saco de areia e enganando o fiscal.", "hint": "Qual era a trama principal envolvendo a velhinha e o fiscal?", "inputType": "textarea"},
      {"label": "b) Trata-se de uma crônica de (humor, suspense, terror ou drama?):", "correctAnswer": "Humor", "hint": "Qual o principal efeito que a crônica busca no leitor?", "inputType": "text"},
      {"label": "c) Um dos recursos para provocar o riso é a quebra de expectativa, pois o leitor espera que...", "correctAnswer": "a velhinha estivesse escondendo algo valioso no saco", "hint": "O que o fiscal e o leitor imaginavam que estava sendo contrabandeado?", "inputType": "textarea"},
      {"label": "...mas, no final da história, descobre que...", "correctAnswer": "o contrabando era a própria lambreta que ela usava para passar.", "hint": "Qual foi a revelação surpreendente no final?", "inputType": "textarea"},
      {"label": "d) A linguagem usada pelos personagens é (formal ou informal?) e exemplifique:", "correctAnswer": "Informal, como em 'Que diabo a senhora leva nesse saco?' ou 'É só areia, uai!'", "hint": "Observe o tone dos diálogos, se há gírias ou expressões coloquiais.","inputType": "textarea"}
    ],
    "imagem": "",
    "feedbackCorreto": "Excelente! Suas análises da crônica estão corretas!",
    "feedbackIncorreto": "Revise suas análises. As respostas esperadas abordavam: a) O resumo da história da velhinha e a lambreta; b) Crônica de Humor; c) A quebra de expectativa era sobre o conteúdo do saco, mas era a lambreta; d) Linguagem informal com exemplos como 'Que diabo...', 'uai!'."
  },
  {
    "id": "q14",
    "type": "multiple_choice",
    "pergunta": "Considerando o enredo típico de uma crônica como 'A velhinha contrabandista', qual seria uma provável crítica social ou reflexão que o autor poderia querer transmitir?",
    "opcoes": [
      "A ineficácia das leis de combate ao contrabando.",
      "A sabedoria dos idosos em lidar com situações adversas.",
      "A dualidade da natureza humana e a facilidade de julgar pelas aparências.",
      "A importância de seguir estritamente as regras em qualquer situação."
    ],
    "respostaCorreta": "A dualidade da natureza humana e a facilidade de julgar pelas aparências.",
    "imagem": "",
    "feedbackCorreto": "Correto! Muitas crônicas, especialmente as que exploram personagens 'inusitados', usam a situação para criticar preconceitos, a superficialidade dos julgamentos ou para mostrar que a realidade pode ser mais complexa do que parece.",
    "feedbackIncorreto": "A crônica frequentemente usa personagens ou situações 'inusitadas' como a 'velhinha contrabandista' para refletir sobre preconceitos, julgamentos superficiais e a complexidade da natureza humana. A opção correta é c)."
  },
  {
    "id": "q15",
    "type": "multi_part_fill_in_the_blank",
    "pergunta": "No trecho 'O fiscal a abordou e perguntou: 'Que diabo a senhora leva nesse saco?' A velhinha, sábia e tranquila, respondeu com um sorriso.', identifique e classifique os pronomes presentes e a que pessoas do discurso eles se referem.",
    "parts": [
      {"label": "a) 'a' (em 'a abordou'):", "correctAnswer": "Pronome pessoal oblíquo, terceira pessoa do singular, referente à 'velhinha'.", "hint": "Substitui um substantivo e se refere a quem?", "inputType": "text"},
      {"label": "b) 'senhora':", "correctAnswer": "Pronome de tratamento, terceira pessoa do discurso.", "hint": "Usado para se dirigir a alguém com formalidade/respeito.", "inputType": "text"},
      {"label": "c) 'nesse':", "correctAnswer": "Pronome demonstrativo (em + esse), terceira pessoa, indicando posição.", "hint": "Indica a posição de algo no espaço ou tempo.", "inputType": "text"}
    ],
    "imagem": "",
    "feedbackCorreto": "Excelente! Identificação e classificação dos pronomes corretas!",
    "feedbackIncorreto": "Ops! Revise a identificação e classificação dos pronomes. As respostas esperadas eram: a) 'a' (pessoal oblíquo, 3ª p. singular, velhinha); b) 'senhora' (tratamento, 3ª p. discurso); c) 'nesse' (demonstrativo, 3ª p.)."
  },
  {
    "id": "q16",
    "type": "multi_part_fill_in_the_blank",
    "pergunta": "Observe a imagem e o trecho a seguir (imagine o trecho descrevendo Dona Carolina de 'Anarquistas, graças a Deus'). Analise os adjetivos presentes:",
    "parts": [
      {"label": "a) Na primeira frase, que adjetivos fariam referência a dona Carolina?", "correctAnswer": "(Ex: forte, gentil)", "hint": "Pense em qualidades que a descreveriam.", "inputType": "text"},
      {"label": "b) Que adjetivo composto haveria no trecho e a que substantivo ele se referiria?", "correctAnswer": "(Ex: verde-oliva, olhos)", "hint": "Procure adjetivos com hífen.", "inputType": "text"},
      {"label": "c) Que adjetivo indicaria uma opinião particular da produtora do relato sobre dona Carolina, e a que substantivo ele se ligaria?", "correctAnswer": "(Ex: admirável, mulher)", "hint": "Procure um adjetivo que exprima um juízo de valor.", "inputType": "text"}
    ],
    "imagem": "imagem_03.png",
    "feedbackCorreto": "Sua resposta demonstra compreensão da análise textual e visual esperada!",
    "feedbackIncorreto": "Ops! Embora o quiz avance, a resposta esperada para esta questão dependeria da análise do trecho do livro que seria exibido. O feedback geral para análise seria a identificação de adjetivos simples, compostos e opinativos que descrevem Dona Carolina."
  },
  {
    "id": "q17",
    "type": "multi_part_fill_in_the_blank",
    "pergunta": "Leia a tira (imagem) e responda:",
    "parts": [
      {"label": "a) Por que Hagar empregou o artigo definido 'o' para se referir ao castelo e o artigo indefinido 'um' para se referir ao mágico?", "correctAnswer": "'o' indica algo conhecido/específico; 'um' indica algo novo/genérico.", "hint": "Qual a diferença entre artigo definido e indefinido?", "inputType": "textarea"},
      {"label": "b) Releia a fala de Hagar. Como ele chegou a essa conclusão a respeito do dono do castelo? Justifique sua resposta.", "correctAnswer": "Hagar observou a ausência de paredes e teto, o que indica que o castelo não está em boas condições, inferindo que o dono é um péssimo construtor.", "hint": "O que Hagar vê ou diz que o leva a essa conclusão?", "inputType": "textarea"}
    ],
    "imagem": "imagem_04.png",
    "feedbackCorreto": "Sua análise da tira e dos artigos está correta!",
    "feedbackIncorreto": "Ops! Embora o quiz avance, a resposta esperada para esta questão seria: a) O artigo definido 'o' indica que o castelo já é conhecido ou específico, enquanto 'um' para o mágico sugere que ele é introduzido pela primeira vez ou é genérico. b) A conclusão de Hagar deve ser justificada pela leitura da sequência da tira e da interação visual."
  },
  {
    "id": "q18",
    "type": "multi_part_fill_in_the_blank",
    "pergunta": "Leia a tira a seguir (imagem) e analise:",
    "parts": [
      {"label": "a) Qual atitude de Nate incomoda os colegas?", "correctAnswer": "Sua atitude desagradável / mal-humorada / chata.", "hint": "Qual o comportamento negativo de Nate?", "inputType": "text"},
      {"label": "b) O que os meninos propõem como tentativa de mudança?", "correctAnswer": "Eles tentam animá-lo / fazê-lo sorrir.", "hint": "Qual a solução sugerida pelos amigos?", "inputType": "text"},
      {"label": "c) Essa tentativa promove mudança no comportamento de Nate? Explique.", "correctAnswer": "Não, ele permanece mal-humorado, mostrando a dificuldade de mudar hábitos.", "hint": "Nate muda ou não? Por quê?", "inputType": "textarea"},
      {"label": "d) Qual é a interjeição utilizada no final da tira e com que intenção ela é empregada?", "correctAnswer": "A interjeição deve expressar frustração/resignação dos amigos.", "hint": "Qual o sentimento final dos amigos?", "inputType": "text"},
      {"label": "e) Crie uma fala para os meninos que pudesse ser usada no lugar da interjeição.", "correctAnswer": "(Ex: 'Desistimos!' ou 'Não tem jeito mesmo!')", "hint": "Pense em uma frase que expresse o mesmo sentimento.", "inputType": "text"}
    ],
    "imagem": "imagem_05.png",
    "feedbackCorreto": "Sua interpretação da tira está correta!",
    "feedbackIncorreto": "Ops! Embora o quiz avance, a resposta esperada para esta questão dependeria da interpretação da tira. Revise a identificação da atitude incômoda de Nate, a solução proposta, se ela funcionou e o que a interjeição final realmente significa."
  },
  {
    "id": "q19",
    "type": "multi_part_fill_in_the_blank",
    "pergunta": "Leia a tira a seguir (imagem) e responda:",
    "parts": [
      {"label": "a) Qual a palavra utilizada pelo pai de Armandinho para se referir a si mesmo?", "correctAnswer": "'eu'", "hint": "Como a pessoa que fala se refere a si mesma?", "inputType": "text"},
      {"label": "b) O que o pai imagina que pode causar estranheza ao filho?", "correctAnswer": "O pai imagina que Armandinho não entenda por que ele se refere a si mesmo no presente.", "hint": "O que o pai tenta explicar para o filho?", "inputType": "textarea"},
      {"label": "c) Na pergunta de Armandinho, no último quadro, a que se refere a palavra 'ele'?", "correctAnswer": "À pessoa do pai (como se fosse outra pessoa).", "hint": "Armandinho usa 'ele' para se referir a quem?", "inputType": "text"},
      {"label": "d) Explique o efeito de sentido usado pelo uso da palavra 'ele' nessa pergunta.", "correctAnswer": "Cria humor e estranheza, pois Armandinho usa 'ele' para se referir ao pai presente, como se fosse um terceiro, questionando a lógica do pai.", "hint": "O que torna a pergunta de Armandinho engraçada ou confusa?", "inputType": "textarea"},
      {"label": "e) Comparando o assunto tratado no poema 'Infância' e na tira, o que esses dois textos têm em comum?", "correctAnswer": "Ambos abordam a perspectiva infantil e a forma como as crianças enxergam o mundo/a linguagem, muitas vezes de forma literal ou questionadora.", "hint": "Qual o tema central que liga os dois, pensando no universo infantil?", "inputType": "textarea"}
    ],
    "imagem": "imagem_06.png",
    "feedbackCorreto": "Sua análise da tira está correta!",
    "feedbackIncorreto": "Ops! Embora o quiz avance, a resposta esperada para esta questão dependeria da interpretação da tira. Revise a fala do pai e de Armandinho, prestando atenção aos pronomes e seus referentes, e como isso cria o humor."
  },
  {
    "id": "q20",
    "type": "multi_part_fill_in_the_blank",
    "pergunta": "Leia a tira a seguir (imagem) e analise:",
    "parts": [
      {"label": "a) Na tira, o humor está relacionado a um...? Que relação é essa?", "correctAnswer": "O humor está relacionado à relação inusitada entre o cão e o humano, onde o cão tem poderes mágicos.", "hint": "Qual o elemento surpreendente ou engraçado na interação?", "inputType": "textarea"},
      {"label": "b) O cão usa dois pronomes para fazer referência a si mesmo. Classifique-os quanto à pessoa do discurso.", "correctAnswer": "'Eu' (pronome pessoal reto, 1ª pessoa do singular) e 'me' (pronome pessoal oblíquo, 1ª pessoa do singular).", "hint": "Quais pronomes o cão usa para falar dele? A qual pessoa do discurso eles pertencem?", "inputType": "text"},
      {"label": "c) Reescreva as falas da tira usando pronomes da terceira pessoa. Faça as alterações necessárias para que as falas se adaptem.", "correctAnswer": "(Ex: 'Ele [o cão] me disse... O que ele pensa?')", "hint": "Imagine que outra pessoa está descrevendo a cena do cão.", "inputType": "textarea"}
    ],
    "imagem": "imagem_07.png",
    "feedbackCorreto": "Sua interpretação da tira e análise gramatical estão corretas!",
    "feedbackIncorreto": "Ops! Embora o quiz avance, a resposta esperada para esta questão seria: a) O humor da tira (relação inusitada entre cão e seu 'dono', cão mágico). b) 'Eu', 'me' (1ª pessoa do singular). c) Reescrita das falas com 3ª pessoa."
  },
  {
    "id": "q21",
    "type": "multi_part_fill_in_the_blank",
    "pergunta": "Leia esta tira (imagem) e responda:",
    "parts": [
      {"label": "a) Jon e Garfield têm uma relação distante ou de proximidade?", "correctAnswer": "De proximidade, apesar das brigas e sarcasmo.", "hint": "Como eles se tratam no dia a dia?", "inputType": "text"},
      {"label": "b) Qual é o termo que Garfield utiliza para se referir a Jon na tira?", "correctAnswer": "Normalmente 'Jon' ou termos irônicos/pejorativos (Ex: 'humano', 'otário').", "hint": "Como Garfield chama Jon?", "inputType": "text"},
      {"label": "c) Em um dos quadrinhos da tira, Jon utiliza a expressão 'a gente' em lugar de um pronome pessoal do caso reto. Que pronome é esse?", "correctAnswer": "'Nós'", "hint": "Qual pronome significa 'eu e outras pessoas'?", "inputType": "text"},
      {"label": "d) Que tipo de registro predomina na tira: formal ou informal? Dê exemplos.", "correctAnswer": "Informal. Exemplos: Uso de gírias, 'a gente', expressões coloquiais.", "hint": "Como é a linguagem utilizada pelos personagens?", "inputType": "textarea"},
      {"label": "e) Qual é a relação entre esse tipo de registro e a situação de comunicação apresentada na tira?", "correctAnswer": "A informalidade reflete a relação de proximidade e humor entre os personagens, típica de tiras cômicas.", "hint": "Por que eles falam assim? Qual o gênero da tira?", "inputType": "textarea"}
    ],
    "imagem": "imagem_08.png",
    "feedbackCorreto": "Sua análise da tira está correta!",
    "feedbackIncorreto": "Ops! Embora o quiz avance, a resposta esperada para esta questão dependeria da interpretação da tira. Revise a relação entre Jon e Garfield, o termo que ele usa, o que 'a gente' substitui e a predominância do registro informal."
  }
];

let questions = []; // Array que irá armazenar as perguntas embaralhadas
let currentQuestionIndex = 0;
let score = 0;

// Variáveis que serão inicializadas após o DOM carregar
let startScreen;
let quizScreen;
let resultScreen;
let questionCounterElement;
let scoreCounterElement;
let questionTextElement;
let questionImageElement;
let optionsContainer;
let fillInTheBlankContainer; // Container para os inputs dinâmicos
let hintButton;
let hintTextContainer;       // Container para as dicas
let feedbackArea;
let feedbackTextElement;
let nextButton;
let checkAnswerButton;
let finalScoreElement;
let restartButton;
let feedbackGifElement;
let generatePdfButton;

// Array para armazenar referências aos inputs/textareas de preenchimento da questão atual
let currentFillInInputs = [];


// --- FUNÇÕES AUXILIARES ---

// Função para embaralhar um array (Fisher-Yates shuffle)
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]]; // Troca os elementos de posição
  }
}

// --- FUNÇÕES PRINCIPAIS DO QUIZ ---

function startGame() {
    console.log("Game started.");
    // Embaralha todas as questões no início do jogo
    questions = [...allQuestions]; // Cria uma cópia para não alterar o array original
    shuffleArray(questions);

    quizHistory.length = 0; // Limpa o histórico do quiz ao iniciar um novo jogo

    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    currentQuestionIndex = 0;
    score = 0;
    scoreCounterElement.textContent = score; // Zera o contador de pontos ao reiniciar
    loadQuestion();
}

function loadQuestion() {
    console.log("Loading question:", currentQuestionIndex);
    // Esconde todos os elementos de feedback, botões e campos de entrada para a nova questão
    feedbackGifElement.classList.add('hidden');
    feedbackTextElement.classList.add('hidden');
    nextButton.classList.add('hidden');
    // checkAnswerButton.classList.add('hidden'); // Será tratado especificamente abaixo
    feedbackArea.classList.add('hidden');
    feedbackArea.classList.remove('correct-feedback', 'incorrect-feedback');
    // hintButton.classList.add('hidden'); // Será tratado especificamente abaixo
    hintTextContainer.classList.add('hidden'); // Esconde o container de dicas
    hintTextContainer.innerHTML = ''; // Limpa o conteúdo das dicas
    
    // --- INÍCIO DA CORREÇÃO: Reabilitar botões para a nova questão ---
    checkAnswerButton.disabled = false;
    hintButton.disabled = false;
    // --- FIM DA CORREÇÃO ---

    // Limpa as opções e os inputs de preenchimento
    optionsContainer.innerHTML = '';
    fillInTheBlankContainer.innerHTML = ''; // Limpa o container de inputs dinâmicos
    currentFillInInputs = []; // Limpa o array de referências aos inputs

    // Verifica se ainda há perguntas
    if (currentQuestionIndex < questions.length) {
        const currentQuestion = questions[currentQuestionIndex];
        questionTextElement.textContent = currentQuestion.pergunta;

        // Limpa e exibe a imagem da pergunta (se houver)
        if (currentQuestion.imagem) {
            questionImageElement.src = 'assets/images/' + currentQuestion.imagem;
            questionImageElement.classList.remove('hidden');
        } else {
            questionImageElement.classList.add('hidden');
            questionImageElement.src = ''; // Limpa o src da imagem
        }

        // Renderiza com base no tipo da questão
        if (currentQuestion.type === "multiple_choice") {
            console.log("Rendering multiple_choice question.");
            optionsContainer.classList.remove('hidden');
            fillInTheBlankContainer.classList.add('hidden'); // Esconde o container de preenchimento
            checkAnswerButton.classList.add('hidden'); // Garante que o botão de verificar esteja escondido
            hintButton.classList.add('hidden'); // Esconde o botão de dica para múltipla escolha

            const shuffledOptions = [...currentQuestion.opcoes];
            shuffleArray(shuffledOptions);

            shuffledOptions.forEach(opcao => {
                const button = document.createElement('button');
                button.textContent = opcao;
                button.classList.add('option-button');
                button.disabled = false;
                button.addEventListener('click', () => selectOption(opcao));
                optionsContainer.appendChild(button);
            });

        } else if (currentQuestion.type === "single_fill_in_the_blank") {
            console.log("Rendering single_fill_in_the_blank question.");
            optionsContainer.classList.add('hidden');
            fillInTheBlankContainer.classList.remove('hidden'); // Mostra o container de preenchimento
            checkAnswerButton.classList.remove('hidden'); // Mostra o botão de verificar
            hintButton.classList.remove('hidden'); // Mostra o botão de dica

            const textarea = document.createElement('textarea');
            textarea.id = 'fill-in-the-blank-input-0'; // ID único para o único input
            textarea.classList.add('text-input');
            textarea.placeholder = 'Digite sua resposta aqui...';
            textarea.rows = 4;
            fillInTheBlankContainer.appendChild(textarea);
            currentFillInInputs.push(textarea); // Adiciona ao array de referências

            // Ativa o event listener para o botão de verificar resposta
            checkAnswerButton.removeEventListener('click', checkFillInTheBlankAnswer);
            checkAnswerButton.addEventListener('click', checkFillInTheBlankAnswer);

        } else if (currentQuestion.type === "multi_part_fill_in_the_blank") {
            console.log("Rendering multi_part_fill_in_the_blank question.");
            optionsContainer.classList.add('hidden');
            fillInTheBlankContainer.classList.remove('hidden'); // Mostra o container de preenchimento
            checkAnswerButton.classList.remove('hidden'); // Mostra o botão de verificar
            hintButton.classList.remove('hidden'); // Mostra o botão de dica

            currentQuestion.parts.forEach((part, index) => {
                const partDiv = document.createElement('div');
                partDiv.classList.add('multi-part-item');

                const label = document.createElement('label');
                label.textContent = part.label;
                partDiv.appendChild(label);

                const inputElement = document.createElement(part.inputType === 'textarea' ? 'textarea' : 'input');
                if (part.inputType === 'text') {
                    inputElement.type = 'text';
                }
                inputElement.id = `fill-in-the-blank-input-${index}`;
                inputElement.classList.add('text-input');
                inputElement.placeholder = 'Digite sua resposta aqui...';
                if (part.inputType === 'textarea') {
                    inputElement.rows = 2; // Rows padrão para textarea em multi-part
                }
                partDiv.appendChild(inputElement);
                fillInTheBlankContainer.appendChild(partDiv);
                currentFillInInputs.push(inputElement); // Adiciona ao array de referências
            });

            // Ativa o event listener para o botão de verificar resposta
            checkAnswerButton.removeEventListener('click', checkFillInTheBlankAnswer);
            checkAnswerButton.addEventListener('click', checkFillInTheBlankAnswer);
        }

        updateQuestionCounter();
    } else {
        // Se todas as perguntas foram respondidas, mostra o resultado final
        console.log("All questions answered, showing result.");
        showResult();
    }
}

function selectOption(selectedAnswer) {
    console.log("Option selected:", selectedAnswer);
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = (selectedAnswer === currentQuestion.respostaCorreta);

    // Desabilita todos os botões após uma seleção
    Array.from(optionsContainer.children).forEach(button => {
        if (button.tagName === 'BUTTON') {
            button.disabled = true;
            if (button.textContent === selectedAnswer) {
                button.classList.add('selected');
            }
            if (button.textContent === currentQuestion.respostaCorreta) {
                button.classList.add('correct');
            }
        }
    });

    if (isCorrect) {
        score++;
        scoreCounterElement.textContent = score;
    }

    showFeedback(isCorrect, selectedAnswer); // Passa a resposta do usuário
}

function checkFillInTheBlankAnswer() {
    console.log("Verificar Resposta button clicked for fill-in-the-blank.");
    const currentQuestion = questions[currentQuestionIndex];
    let isCorrectOverall = true;
    let userAnswers = [];
    let correctAnswers = [];
    let feedbackMessages = [];

    // Desabilita todos os inputs/textareas e o botão de verificar após a resposta
    currentFillInInputs.forEach(input => input.disabled = true);
    checkAnswerButton.disabled = true;
    hintButton.disabled = true;

    if (currentQuestion.type === "single_fill_in_the_blank") {
        console.log("Checking single_fill_in_the_blank answer.");
        const userAnswer = currentFillInInputs[0].value.trim();
        const correct = (userAnswer.toLowerCase() === currentQuestion.correctAnswer.toLowerCase());
        isCorrectOverall = correct;
        userAnswers.push(userAnswer);
        correctAnswers.push(currentQuestion.correctAnswer);
        feedbackMessages.push(correct ? currentQuestion.feedbackCorreto : currentQuestion.feedbackIncorreto);

    } else if (currentQuestion.type === "multi_part_fill_in_the_blank") {
        console.log("Checking multi_part_fill_in_the_blank answer.");
        currentQuestion.parts.forEach((part, index) => {
            const userAnswer = currentFillInInputs[index].value.trim();
            const correct = (userAnswer.toLowerCase() === part.correctAnswer.toLowerCase());
            userAnswers.push(userAnswer);
            correctAnswers.push(part.correctAnswer);
            if (!correct) {
                isCorrectOverall = false; // Se qualquer parte estiver incorreta, a questão toda é incorreta para o score
            }
            feedbackMessages.push(`${part.label} Sua resposta: "${userAnswer}". Correta: "${part.correctAnswer}".`);
        });
        // Feedback geral para multi_part
        if (isCorrectOverall) {
            feedbackMessages = [currentQuestion.feedbackCorreto]; // This overwrites all individual part messages if all are correct
        } else {
            feedbackMessages.unshift(currentQuestion.feedbackIncorreto); // This prepends general incorrect feedback to individual part messages
        }
    }

    if (isCorrectOverall) { // Apenas incrementa o score se a questão for totalmente correta
        score++;
        scoreCounterElement.textContent = score;
    }
    console.log("checkFillInTheBlankAnswer finished, calling showFeedback. isCorrectOverall:", isCorrectOverall);
    showFeedback(isCorrectOverall, userAnswers.join('; '), feedbackMessages.join('<br>')); // Une as respostas para o histórico e feedbacks para exibição
}

function showHint() {
    console.log("Hint button clicked.");
    const currentQuestion = questions[currentQuestionIndex];
    hintTextContainer.innerHTML = ''; // Limpa dicas anteriores
    
    if (currentQuestion.type === "single_fill_in_the_blank" && currentQuestion.hint) {
        const hintP = document.createElement('p');
        hintP.textContent = "Dica: " + currentQuestion.hint;
        hintTextContainer.appendChild(hintP);
        hintTextContainer.classList.remove('hidden');
        hintButton.disabled = true;
    } else if (currentQuestion.type === "multi_part_fill_in_the_blank") {
        currentQuestion.parts.forEach((part, index) => {
            if (part.hint) {
                const hintP = document.createElement('p');
                hintP.textContent = `${part.label} Dica: ${part.hint}`;
                hintTextContainer.appendChild(hintP);
            }
        });
        if (hintTextContainer.innerHTML !== '') { // Só mostra se houver dicas
            hintTextContainer.classList.remove('hidden');
            hintButton.disabled = true;
        }
    }
}


function showFeedback(isCorrect, userAnswer, specificFeedback = null) {
    console.log("showFeedback called. isCorrect:", isCorrect, "userAnswer:", userAnswer, "specificFeedback:", specificFeedback);
    const currentQuestion = questions[currentQuestionIndex];
    let feedbackMessage = specificFeedback || (isCorrect ? currentQuestion.feedbackCorreto : currentQuestion.feedbackIncorreto);
    let gifSrc = isCorrect ? 'assets/gifs/correct.gif' : 'assets/gifs/incorrect.gif';

    feedbackGifElement.src = gifSrc;
    feedbackGifElement.classList.remove('hidden');

    feedbackArea.classList.remove('hidden');
    feedbackTextElement.innerHTML = feedbackMessage; // Usar innerHTML para permitir <br>
    feedbackTextElement.classList.remove('hidden');

    if (isCorrect) {
        feedbackArea.classList.add('correct-feedback');
        feedbackArea.classList.remove('incorrect-feedback');
    } else {
        feedbackArea.classList.add('incorrect-feedback');
        feedbackArea.classList.remove('correct-feedback');
    }

    console.log("Attempting to show next button.");
    // logs para debug
    console.log("Antes de remover 'hidden' do nextButton. Classes:", nextButton.classList);
    nextButton.classList.remove('hidden'); // This is the line that makes the button visible
    console.log("Depois de remover 'hidden' do nextButton. Classes:", nextButton.classList);
    
    console.log("Next button should be visible now.");

    // Registra a resposta para o histórico
    quizHistory.push({
        id: currentQuestion.id,
        type: currentQuestion.type,
        question: currentQuestion.pergunta,
        userAnswer: userAnswer,
        correctAnswer: (currentQuestion.type === "multiple_choice" || currentQuestion.type === "single_fill_in_the_blank") ? currentQuestion.correctAnswer : currentQuestion.parts.map(p => p.correctAnswer).join('; '),
        isCorrect: isCorrect,
        feedback: feedbackMessage,
        hintProvided: hintTextContainer.innerHTML !== '' ? hintTextContainer.innerHTML : 'Nenhuma',
        imageUrl: currentQuestion.imagem ? 'assets/images/' + currentQuestion.imagem : 'N/A'
    });
}

function nextQuestion() {
    console.log("Next Question button clicked.");
    currentQuestionIndex++;
    loadQuestion();
}

function showResult() {
    console.log("Showing final result.");
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    finalScoreElement.textContent = score;
}

function restartQuiz() {
    console.log("Restarting quiz.");
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    currentQuestionIndex = 0;
    score = 0;
    scoreCounterElement.textContent = score;
    feedbackTextElement.classList.add('hidden');
    nextButton.classList.add('hidden');
    feedbackGifElement.classList.add('hidden');
    feedbackArea.classList.add('hidden');
    feedbackArea.classList.remove('correct-feedback', 'incorrect-feedback');
    
    // Certifica-se de que os inputs da última questão não fiquem desabilitados ao reiniciar
    currentFillInInputs.forEach(input => input.disabled = false); // Reabilita inputs
    checkAnswerButton.disabled = false;   // Reabilita o botão para o próximo jogo
    hintButton.disabled = false;          // Reabilita o botão de dica
    hintTextContainer.classList.add('hidden');
    hintTextContainer.innerHTML = '';
}

function updateQuestionCounter() {
    questionCounterElement.textContent = `${currentQuestionIndex + 1}/${questions.length}`;
}

// NOVO: Função placeholder para gerar o PDF
function generatePdfReport() {
    console.log("Gerando relatório em PDF com as seguintes informações:", quizHistory);
    alert("Funcionalidade de geração de PDF será implementada na próxima etapa!");
    // Aqui você integraria uma biblioteca como jsPDF ou pdfmake
    // e usaria o array quizHistory para montar o conteúdo do PDF.
}


// O código dentro deste bloco só será executado DEPOIS que todo o HTML da página for carregado
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM content loaded. Initializing elements...");
    
    startScreen = document.getElementById('start-screen');
    quizScreen = document.getElementById('quiz-screen');
    resultScreen = document.getElementById('result-screen');
    questionCounterElement = document.getElementById('question-counter');
    scoreCounterElement = document.getElementById('score-counter');
    questionTextElement = document.getElementById('question-text');
    questionImageElement = document.getElementById('question-image');
    optionsContainer = document.getElementById('options-container');

    // Inicializa os novos elementos
    fillInTheBlankContainer = document.getElementById('fill-in-the-blank-container');
    hintButton = document.getElementById('hint-button');
    hintTextContainer = document.getElementById('hint-text-container');

    feedbackArea = document.getElementById('feedback-area');
    feedbackTextElement = document.getElementById('feedback-text');
    nextButton = document.getElementById('next-button');
    checkAnswerButton = document.getElementById('check-answer-button');
    finalScoreElement = document.getElementById('final-score');
    restartButton = document.getElementById('restart-button');
    feedbackGifElement = document.getElementById('feedback-gif');
    generatePdfButton = document.getElementById('generate-pdf-button');

    // Adicione os Event Listeners
    document.getElementById('start-button').addEventListener('click', startGame);
    nextButton.addEventListener('click', nextQuestion);
    restartButton.addEventListener('click', restartQuiz);
    hintButton.addEventListener('click', showHint);
    generatePdfButton.addEventListener('click', generatePdfReport);

    console.log("Script.js carregado. Quiz pronto para iniciar com novas funcionalidades!");
});
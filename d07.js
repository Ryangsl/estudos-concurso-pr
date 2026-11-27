/* Dia 7: Raciocínio Lógico. Edital 4/2026, Anexo II, item 1.2. Conteúdo original e resumido. */
window.CURSO.add(7, {
  blocos: [
    {
      id: "d7b1", min: 7, cod: "1.2 (lógica proposicional)",
      titulo: "Proposições, conectivos e tabela-verdade",
      pontos: [
        "<b>Proposição</b> é uma sentença declarativa que pode ser julgada <b>verdadeira (V)</b> ou <b>falsa (F)</b>. Não são proposições: perguntas, ordens, exclamações e sentenças abertas (com variável, como 'x + 3 = 10').",
        "<b>Conectivos</b>: <b>~p</b> (não p: inverte o valor); <b>p ∧ q</b> (e: só é V se as duas forem V); <b>p ∨ q</b> (ou: só é F se as duas forem F); <b>p → q</b> (se p, então q: só é F quando p é V e q é F); <b>p ↔ q</b> (se e somente se: V quando os valores são iguais); <b>p ⊻ q</b> (ou exclusivo: V quando os valores são diferentes).",
        "<b>Tabela-verdade</b>: com n proposições simples, há 2ⁿ linhas (2 proposições = 4 linhas, 3 = 8 linhas). <b>Tautologia</b> é sempre V; <b>contradição</b> é sempre F; <b>contingência</b> tem V e F.",
        "<b>Leitura prática</b>: 'p → q' é uma promessa. Só é quebrada (F) se o antecedente acontece e o consequente não."
      ],
      cai: [
        "A condicional só é falsa em V → F.",
        "'Ou' (inclusivo) só é falso se ambas forem falsas.",
        "Pergunta, ordem e sentença aberta não são proposições."
      ],
      macete: "E: tudo V. Ou: tudo F para falhar. Se..então: falha só em V→F."
    },
    {
      id: "d7b2", min: 8, cod: "1.2 (negação e equivalências)",
      titulo: "Negação, equivalências e quantificadores",
      pontos: [
        "<b>Negação</b>: ~(p ∧ q) = ~p ∨ ~q e ~(p ∨ q) = ~p ∧ ~q (Leis de De Morgan). <b>Negação da condicional</b>: ~(p → q) = p ∧ ~q (mantém o primeiro, troca o 'se' por 'e' e nega o segundo).",
        "<b>Equivalências da condicional</b>: p → q ≡ <b>~q → ~p</b> (contrapositiva) ≡ <b>~p ∨ q</b>. Cuidado: a recíproca (q → p) e a inversa (~p → ~q) <b>não</b> são equivalentes.",
        "<b>Quantificadores</b>: 'todo' (∀), 'algum' ou 'existe' (∃), 'nenhum'. <b>Negações</b>: nega 'Todo A é B' → 'Algum A não é B'; nega 'Algum A é B' → 'Nenhum A é B'; nega 'Nenhum A é B' → 'Algum A é B'.",
        "<b>Dupla negação</b>: ~(~p) = p. <b>Negar 'maior que'</b> vira 'menor ou igual a'. <b>Negar 'sempre'</b> vira 'em algum momento não'."
      ],
      cai: [
        "A negação de 'todos' NÃO é 'nenhum'. É 'algum não'.",
        "Contrapositiva é equivalente. Recíproca e inversa não são.",
        "De Morgan: troca E por OU e nega cada parte."
      ],
      macete: "Condicional: ~q → ~p (contrapositiva). Negação: mantém o primeiro E nega o segundo."
    },
    {
      id: "d7b3", min: 7, cod: "1.2 (argumentos e conjuntos)",
      titulo: "Argumentos, silogismos e diagramas de conjuntos",
      pontos: [
        "<b>Argumento</b> é um conjunto de premissas que levam a uma conclusão. É <b>válido</b> quando, sendo as premissas verdadeiras, a conclusão necessariamente é verdadeira. Validade não depende de a conclusão ser verdadeira no mundo real.",
        "<b>Regras clássicas válidas</b>: <b>modus ponens</b> (p → q; p ⊢ q); <b>modus tollens</b> (p → q; ~q ⊢ ~p); <b>silogismo hipotético</b> (p → q; q → r ⊢ p → r). <b>Falácias</b>: afirmação do consequente (p → q; q ⊢ p) e negação do antecedente (p → q; ~p ⊢ ~q).",
        "<b>Diagramas lógicos</b>: 'Todo A é B' = A dentro de B; 'Algum A é B' = interseção não vazia; 'Nenhum A é B' = conjuntos disjuntos.",
        "<b>Conjuntos</b>: n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Comece sempre preenchendo a interseção e depois as partes exclusivas."
      ],
      cai: [
        "Argumento válido não significa conclusão verdadeira.",
        "Afirmar o consequente é falácia clássica.",
        "Em problemas de conjuntos, comece pela interseção."
      ],
      macete: "Válido: ponens e tollens. Falácia: afirmar o consequente e negar o antecedente."
    },
    {
      id: "d7b4", min: 6, cod: "1.2 (sequências e raciocínio)",
      titulo: "Sequências, padrões e problemas de lógica",
      pontos: [
        "<b>Sequências</b>: veja a diferença entre termos (P.A., soma constante), a razão entre termos (P.G., multiplicação constante), quadrados, cubos, Fibonacci (cada termo soma os dois anteriores) e alternância de duas sequências intercaladas.",
        "<b>Verdade e mentira</b>: suponha uma afirmação verdadeira e teste as consequências até achar contradição. Use tabelas para organizar dados (pessoa × atributo) e elimine possibilidades.",
        "<b>Datas e calendário</b>: use o resto da divisão por 7 para dias da semana. <b>Ordem e posição</b>: desenhe uma linha e posicione os dados conhecidos antes dos demais."
      ],
      cai: [
        "Teste P.A. (diferença) e P.G. (razão) antes de qualquer outra ideia.",
        "Problemas de mentira: teste uma hipótese por vez."
      ],
      macete: "Sequência: diferença, razão, intercalação. Mentira: suponha e teste."
    },
    {
      id: "d7b5", min: 6, cod: "1.2 (razão, proporção e porcentagem)",
      titulo: "Razão, proporção, regra de três e porcentagem",
      pontos: [
        "<b>Razão</b> é a divisão entre duas grandezas (a/b). <b>Proporção</b> é a igualdade entre duas razões. Para dividir um total em partes proporcionais a 2 e 3, o total tem 5 partes: cada parte vale total ÷ 5.",
        "<b>Regra de três simples</b>: <b>direta</b> (as duas grandezas crescem juntas) multiplica em cruz; <b>inversa</b> (uma cresce, a outra diminui, como operários × dias) inverte uma das razões. <b>Composta</b>: compare cada grandeza com a incógnita (direta ou inversa).",
        "<b>Porcentagem</b>: x% de N = (x/100) × N. <b>Aumento</b> de x%: multiplica por (1 + x/100). <b>Desconto</b> de x%: multiplica por (1 − x/100). Aumentos ou descontos sucessivos <b>não se somam</b>: multiplique os fatores.",
        "<b>Média aritmética</b>: soma ÷ quantidade. <b>Média ponderada</b>: soma dos valores × pesos ÷ soma dos pesos."
      ],
      cai: [
        "Regra de três: identifique se é direta ou inversa antes de calcular.",
        "Descontos sucessivos: multiplique os fatores, não some as taxas.",
        "'Fração do total' e 'parte proporcional' pedem a soma das partes."
      ],
      macete: "Mais operários, menos dias: inversa. Desconto: multiplica por 1 menos a taxa."
    },
    {
      id: "d7b6", min: 6, cod: "1.2 (contagem e probabilidade)",
      titulo: "Contagem e probabilidade básica",
      pontos: [
        "<b>Princípio multiplicativo</b>: se uma tarefa tem etapas independentes com m, n e p possibilidades, o total é m × n × p. <b>Princípio aditivo</b>: alternativas exclusivas somam-se.",
        "<b>Permutação</b>: ordenar n elementos distintos = n! (3! = 6). <b>Arranjo</b>: a ordem importa. <b>Combinação</b>: a ordem não importa (escolher comissão). Pergunta-chave: trocar a ordem gera outro resultado?",
        "<b>Probabilidade</b> = casos favoráveis ÷ casos possíveis (entre 0 e 1). <b>Evento complementar</b>: P(não A) = 1 − P(A). Eventos independentes: P(A e B) = P(A) × P(B). Eventos mutuamente exclusivos: P(A ou B) = P(A) + P(B)."
      ],
      cai: [
        "Ordem importa? Arranjo. Ordem não importa? Combinação.",
        "'Pelo menos um' costuma ser resolvido pelo complementar (1 − nenhum)."
      ],
      macete: "E multiplica, OU soma. Pelo menos um = 1 menos nenhum."
    }
  ],
  exercicios: [
    {
      id: "d7e1", titulo: "É proposição?",
      instr: "Classifique cada sentença.",
      opcoes: ["É proposição", "Não é proposição"],
      itens: [
        { t: "Curitiba é a capital do Paraná.", c: 0, e: "Declarativa e verdadeira, logo é proposição." },
        { t: "Que horas são?", c: 1, e: "Pergunta não é proposição, pois não pode ser V ou F." },
        { t: "x + 3 = 10", c: 1, e: "Sentença aberta: depende do valor de x, não tem valor lógico definido." },
        { t: "5 é maior que 8.", c: 0, e: "É uma proposição falsa. Ser falsa não a descaracteriza." },
        { t: "Feche a porta.", c: 1, e: "Ordem (imperativa) não é proposição." }
      ]
    },
    {
      id: "d7e2", titulo: "Tabela-verdade",
      instr: "Considere p verdadeira (V) e q falsa (F). Qual é o valor de cada expressão?",
      opcoes: ["Verdadeira", "Falsa"],
      itens: [
        { t: "p ∧ q", c: 1, e: "V e F dá F: o 'e' exige as duas verdadeiras." },
        { t: "p ∨ q", c: 0, e: "V ou F dá V: basta uma verdadeira." },
        { t: "p → q", c: 1, e: "V → F é o único caso falso da condicional." },
        { t: "p ↔ q", c: 1, e: "Valores diferentes tornam a bicondicional falsa." },
        { t: "~q → p", c: 0, e: "~q é V e p é V, logo V → V é V." }
      ]
    },
    {
      id: "d7e3", titulo: "Cálculos rápidos",
      instr: "Escolha o resultado correto de cada item.",
      opcoes: ["10", "15", "20", "24", "30"],
      itens: [
        { t: "25% de 80 =", c: 2, e: "0,25 × 80 = 20." },
        { t: "3 cadernos custam R$ 12. Quanto custam 6 cadernos? (R$)", c: 3, e: "Regra de três direta: o dobro de cadernos custa o dobro, R$ 24." },
        { t: "Dividir 75 em partes proporcionais a 2 e 3. Qual é a menor parte?", c: 4, e: "Total de 5 partes, 75 ÷ 5 = 15 cada. A menor parte é 2 × 15 = 30." },
        { t: "50% de 30 =", c: 1, e: "Metade de 30 é 15." },
        { t: "Média aritmética de 8, 10 e 12.", c: 0, e: "(8 + 10 + 12) ÷ 3 = 10." }
      ]
    }
  ],
  quiz: [
    {
      p: "A negação da proposição 'Todos os servidores chegaram cedo' é:",
      o: ["Nenhum servidor chegou cedo.", "Algum servidor não chegou cedo.", "Todos os servidores chegaram tarde.", "Algum servidor chegou cedo.", "Nem todos chegaram tarde."],
      c: 1,
      e: "A negação de 'todo A é B' é 'algum A não é B'. Não é 'nenhum', pois basta um contraexemplo."
    },
    {
      p: "A condicional 'p → q' é FALSA quando:",
      o: ["p é falsa e q é falsa.", "p é falsa e q é verdadeira.", "p e q são verdadeiras.", "p é verdadeira e q é falsa.", "p e q têm valores diferentes."],
      c: 3,
      e: "A condicional só é falsa no caso V → F."
    },
    {
      p: "Seis agentes processam 120 processos em um dia. Mantido o ritmo, quantos processos 9 agentes processam em um dia?",
      o: ["180", "150", "160", "200", "240"],
      c: 0,
      e: "Regra de três direta: 120 ÷ 6 = 20 por agente. 9 × 20 = 180."
    },
    {
      p: "Um produto de R$ 250,00 recebe desconto de 20%. O preço final é:",
      o: ["R$ 170,00", "R$ 180,00", "R$ 190,00", "R$ 230,00", "R$ 200,00"],
      c: 4,
      e: "20% de 250 = 50, e 250 − 50 = 200. Também: 250 × 0,8 = 200."
    },
    {
      p: "Qual é o próximo termo da sequência 2, 6, 18, 54, ...?",
      o: ["108", "126", "162", "216", "180"],
      c: 2,
      e: "É uma P.G. de razão 3. 54 × 3 = 162."
    },
    {
      p: "É equivalente à condicional 'Se chove, então a rua molha':",
      o: ["Se a rua molha, então chove.", "Se não chove, então a rua não molha.", "Chove e a rua não molha.", "Se a rua não molha, então não chove.", "A rua molha e não chove."],
      c: 3,
      e: "A contrapositiva (~q → ~p) é equivalente à condicional original. A recíproca e a inversa não são."
    },
    {
      p: "Uma urna tem 3 bolas azuis e 2 vermelhas. A probabilidade de sortear, ao acaso, uma bola azul é:",
      o: ["2/5", "3/5", "1/2", "3/2", "1/3"],
      c: 1,
      e: "Casos favoráveis ÷ casos possíveis = 3/5."
    },
    {
      p: "Em um grupo de 30 pessoas, 18 leem o jornal A e 15 leem o jornal B. Todas leem pelo menos um deles. Quantas leem os dois?",
      o: ["3", "5", "12", "15", "18"],
      c: 0,
      e: "n(A ∪ B) = 30 = 18 + 15 − n(A ∩ B), logo n(A ∩ B) = 3."
    }
  ],
  gloss: [
    { t: "Proposição", d: "Sentença declarativa que pode ser julgada verdadeira ou falsa.", a: "Raciocínio Lógico" },
    { t: "Tautologia", d: "Proposição composta que é sempre verdadeira, qualquer que seja o valor das simples.", a: "Raciocínio Lógico" },
    { t: "Contradição", d: "Proposição composta que é sempre falsa.", a: "Raciocínio Lógico" },
    { t: "Condicional", d: "Proposição 'se p, então q'. Só é falsa quando p é V e q é F.", a: "Raciocínio Lógico" },
    { t: "Contrapositiva", d: "Para 'p → q', é '~q → ~p'. É equivalente à original.", a: "Raciocínio Lógico" },
    { t: "Leis de De Morgan", d: "Regras de negação: ~(p ∧ q) = ~p ∨ ~q e ~(p ∨ q) = ~p ∧ ~q.", a: "Raciocínio Lógico" },
    { t: "Modus ponens", d: "Se p → q e p é verdadeira, então q. É um argumento válido.", a: "Raciocínio Lógico" },
    { t: "Modus tollens", d: "Se p → q e ~q, então ~p. É um argumento válido.", a: "Raciocínio Lógico" },
    { t: "Falácia", d: "Raciocínio inválido que parece válido, como afirmar o consequente.", a: "Raciocínio Lógico" },
    { t: "Progressão geométrica", d: "Sequência em que cada termo é o anterior multiplicado por uma razão constante.", a: "Raciocínio Lógico" },
    { t: "Regra de três inversa", d: "Quando uma grandeza aumenta e a outra diminui. Inverte-se uma das razões.", a: "Raciocínio Lógico" },
    { t: "Evento complementar", d: "Ocorre quando o evento A não acontece. P(não A) = 1 − P(A).", a: "Raciocínio Lógico" }
  ]
});

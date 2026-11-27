/* Dia 3: Poderes (CF arts. 44 a 75), responsabilidade dos agentes, improbidade e LINDB. Edital 4/2026: 1.4.4, 1.4.5, 1.4.9 e 2.2.7. */
window.CURSO.add(3, {
  blocos: [
    {
      id: "d3b1", min: 6, cod: "1.4.4 (arts. 44 a 52)",
      titulo: "Congresso Nacional, Câmara e Senado",
      pontos: [
        "<b>Art. 44</b>: o Poder Legislativo é exercido pelo <b>Congresso Nacional</b>, composto pela <b>Câmara dos Deputados</b> e pelo <b>Senado Federal</b>. A legislatura dura 4 anos. <b>Atenção</b>: o edital cobra os arts. 44 a 75. O Poder Executivo começa só no art. 76 e não entra.",
        "<b>Câmara</b> (art. 45): representantes do <b>povo</b>, eleitos pelo sistema <b>proporcional</b>, com mandato de 4 anos. O número de Deputados por Estado e pelo DF é proporcional à população, com mínimo de 8 e máximo de 70.",
        "<b>Senado</b> (art. 46): representantes dos <b>Estados e do DF</b>, eleitos pelo sistema <b>majoritário</b>. São 3 Senadores por Estado e pelo DF, com mandato de <b>8 anos</b>, renovação a cada 4 anos alternadamente por 1/3 e 2/3 e dois suplentes cada.",
        "<b>Quórum geral</b> (art. 47): salvo disposição em contrário, as deliberações são tomadas por <b>maioria dos votos</b>, presente a <b>maioria absoluta</b> dos membros (maioria simples).",
        "<b>Competências</b>. Art. 48 (com sanção do Presidente): leis sobre tributos, orçamento, organização administrativa etc. Art. 49 (<b>exclusiva</b> do Congresso, sem sanção, por decreto legislativo): resolver sobre tratados internacionais, sustar atos do Executivo que exorbitem do poder regulamentar, julgar as contas do Presidente da República.",
        "<b>Câmara</b> (art. 51): autorizar, por <b>2/3</b>, a instauração de processo contra o Presidente, o Vice e os Ministros. <b>Senado</b> (art. 52): <b>processar e julgar</b> o Presidente e o Vice nos crimes de responsabilidade, bem como Ministros do STF, o PGR e o AGU. A condenação exige <b>2/3</b> do Senado e implica perda do cargo e <b>inabilitação por 8 anos</b> para função pública.",
        "<b>Art. 50</b>: Câmara, Senado e comissões podem convocar Ministros de Estado; a ausência sem justificativa é crime de responsabilidade."
      ],
      cai: [
        "Câmara = povo, proporcional, 4 anos. Senado = Estados, majoritário, 8 anos.",
        "Câmara autoriza (2/3), Senado julga (2/3). A prova troca os papéis.",
        "Decreto legislativo e resolução não passam por sanção ou veto."
      ],
      macete: "Câmara acusa, Senado julga. Senado: 8 anos, renova 1/3 e 2/3."
    },
    {
      id: "d3b2", min: 5, cod: "1.4.4 (arts. 53 a 56)",
      titulo: "Imunidades, vedações e perda do mandato",
      pontos: [
        "<b>Imunidade material</b> (art. 53, caput): Deputados e Senadores são invioláveis, civil e penalmente, por quaisquer de suas <b>opiniões, palavras e votos</b>.",
        "<b>Imunidade formal</b>: desde a expedição do diploma, só podem ser presos em <b>flagrante de crime inafiançável</b>. Os autos vão à Casa em até <b>24 horas</b>, e ela decide sobre a prisão pela maioria de seus membros. São julgados pelo <b>STF</b>.",
        "<b>Vedações</b> (art. 54): desde a diplomação, firmar contrato com pessoa jurídica de direito público, autarquia, empresa pública ou concessionária de serviço público (salvo cláusulas uniformes) e aceitar cargo de que seja demissível <i>ad nutum</i>. Desde a posse, ser proprietário ou diretor de empresa que goze de favor decorrente de contrato com pessoa jurídica de direito público.",
        "<b>Perda do mandato</b> (art. 55): infringir as vedações; <b>procedimento incompatível com o decoro parlamentar</b>; faltar a mais de 1/3 das sessões ordinárias (sem licença ou missão autorizada); perder ou ter suspensos os direitos políticos; decisão da Justiça Eleitoral; condenação criminal transitada em julgado. Em certos casos a perda é decidida pela Casa, por <b>maioria absoluta</b>.",
        "<b>Art. 56</b>: não perde o mandato o parlamentar investido em cargo de Ministro de Estado, Governador de Território, Secretário de Estado, do DF, de Território ou de Prefeitura de Capital, ou chefe de missão diplomática temporária."
      ],
      cai: [
        "Imunidade material cobre opiniões, palavras e votos. Não protege crimes comuns sem relação com o mandato.",
        "Prisão de parlamentar: só flagrante de crime inafiançável, e a Casa decide por maioria dos membros."
      ],
      macete: "Material = fala e voto. Formal = prisão e processo."
    },
    {
      id: "d3b3", min: 8, cod: "1.4.4 (arts. 59 a 69)",
      titulo: "Processo legislativo",
      pontos: [
        "<b>Art. 59</b>: o processo legislativo compreende emendas à Constituição, <b>leis complementares</b>, <b>leis ordinárias</b>, <b>leis delegadas</b>, <b>medidas provisórias</b>, <b>decretos legislativos</b> e <b>resoluções</b>.",
        "<b>Iniciativa</b> (art. 61): qualquer Deputado ou Senador, comissão, Presidente da República, STF, Tribunais Superiores, Procurador-Geral da República e <b>cidadãos</b>. A iniciativa popular exige 1% do eleitorado nacional, distribuído em pelo menos 5 Estados, com não menos de 0,3% dos eleitores de cada um.",
        "<b>Iniciativa privativa do Presidente</b> (art. 61, § 1º): efetivo das Forças Armadas; criação de cargos e aumento de remuneração na administração direta e autárquica; regime jurídico e provimento de cargos de servidores da União; organização administrativa e criação e extinção de Ministérios.",
        "<b>Quórum</b>: lei ordinária por maioria simples; <b>lei complementar</b> por <b>maioria absoluta</b> (art. 69). Lei ordinária não pode tratar de matéria reservada à complementar.",
        "<b>Sanção e veto</b> (art. 66): o Presidente tem <b>15 dias úteis</b> para sancionar ou vetar. O veto pode ser total ou parcial (parcial só sobre texto integral de artigo, parágrafo, inciso ou alínea) e deve ser fundamentado: <b>inconstitucionalidade</b> ou <b>contrariedade ao interesse público</b>. O <b>silêncio</b> é <b>sanção tácita</b>. O veto é apreciado em sessão conjunta e só cai pela <b>maioria absoluta</b> dos Deputados e dos Senadores.",
        "<b>Medida provisória</b> (art. 62): em caso de <b>relevância e urgência</b>, o Presidente adota MP com força de lei. Vale por <b>60 dias</b>, prorrogável <b>uma vez</b> por igual período. Se não for convertida em lei nesse prazo, perde a eficácia desde a edição. É vedada em matérias como nacionalidade, cidadania, direitos políticos, direito eleitoral, direito penal, processual penal e processual civil.",
        "<b>Lei delegada</b> (art. 68): elaborada pelo Presidente, com delegação do Congresso por <b>resolução</b>. Não cabe delegação sobre matérias reservadas à lei complementar, atos de competência exclusiva do Congresso ou das Casas, e direitos individuais, nacionalidade, cidadania e direitos políticos."
      ],
      cai: [
        "Prazo do veto: 15 dias úteis. Prazo da MP: 60 + 60 dias.",
        "Derrubar veto: maioria absoluta de Deputados e Senadores, em sessão conjunta. Lei complementar: maioria absoluta.",
        "Emenda constitucional não é sancionada nem vetada."
      ],
      macete: "Veto: 15 dias úteis, cai por maioria absoluta. MP: 60 + 60."
    },
    {
      id: "d3b4", min: 4, cod: "1.4.4 (arts. 70 a 75)",
      titulo: "Fiscalização contábil, financeira e orçamentária",
      pontos: [
        "<b>Art. 70</b>: a fiscalização contábil, financeira, orçamentária, operacional e patrimonial é exercida pelo <b>controle externo</b>, a cargo do Congresso Nacional, com o <b>auxílio do Tribunal de Contas</b>, e pelo <b>controle interno</b> de cada Poder. Presta contas qualquer pessoa, física ou jurídica, pública ou privada, que utilize, arrecade, guarde, gerencie ou administre dinheiros, bens e valores públicos.",
        "<b>Art. 71, Tribunal de Contas da União</b>: emite <b>parecer prévio</b> sobre as contas anuais do Presidente (60 dias); <b>julga</b> as contas dos administradores públicos; aprecia a legalidade de admissões de pessoal (exceto cargos em comissão) e de aposentadorias e pensões; faz inspeções e auditorias; aplica sanções e multas; fixa prazo para corrigir ilegalidades e pode <b>sustar</b> atos impugnados. Decisões que imputem débito ou multa têm eficácia de título executivo.",
        "<b>Art. 74, controle interno</b>: avaliar o cumprimento das metas do plano plurianual e a execução dos orçamentos, comprovar a legalidade e os resultados da gestão e apoiar o controle externo. Quem tomar conhecimento de irregularidade deve dar ciência ao Tribunal de Contas, sob pena de responsabilidade solidária. <b>Qualquer cidadão</b>, partido, associação ou sindicato pode denunciar irregularidades ao Tribunal de Contas.",
        "<b>Art. 75</b>: as regras do TCU aplicam-se, no que couber, aos Tribunais de Contas dos Estados e do DF e aos Tribunais ou Conselhos de Contas dos Municípios."
      ],
      cai: [
        "O Tribunal de Contas <b>auxilia</b> o Legislativo e não faz parte do Judiciário.",
        "O parecer sobre as contas do Presidente é <b>prévio</b>. O julgamento final das contas do Presidente é do Congresso."
      ],
      macete: "Externo = Legislativo + Tribunal de Contas. Interno = cada Poder fiscaliza a si mesmo."
    },
    {
      id: "d3b5", min: 4, cod: "2.2.7",
      titulo: "Responsabilidade dos agentes públicos",
      pontos: [
        "O agente público pode responder em <b>três esferas</b>: <b>civil</b> (reparar dano), <b>penal</b> (crimes funcionais como peculato, concussão, corrupção passiva e prevaricação) e <b>administrativa</b> (penalidades disciplinares). As instâncias são, em regra, <b>independentes</b>.",
        "<b>Exceções</b>: a absolvição criminal que reconhece a <b>inexistência do fato</b> ou a <b>negativa de autoria</b> repercute nas outras esferas. A absolvição por falta de provas não impede a punição administrativa.",
        "O Estado responde <b>objetivamente</b> pelos danos que seus agentes causarem a terceiros (CF, art. 37, § 6º) e tem <b>ação regressiva</b> contra o agente que agiu com dolo ou culpa. O agente não responde diretamente perante a vítima nessa via.",
        "O art. 37, § 4º, prevê para a improbidade: suspensão dos direitos políticos, perda da função, indisponibilidade dos bens e ressarcimento ao erário, sem prejuízo da ação penal."
      ],
      cai: [
        "Instâncias independentes, salvo inexistência do fato ou negativa de autoria.",
        "Responsabilidade do Estado: objetiva. Do agente (regresso): subjetiva."
      ],
      macete: "Três esferas: Civil, Penal, Administrativa (CPA). Independentes, com duas exceções na absolvição."
    },
    {
      id: "d3b6", min: 9, cod: "1.4.5",
      titulo: "Improbidade administrativa (Leis 8.429/1992 e 14.230/2021)",
      pontos: [
        "<b>Conceito</b>: a improbidade é a conduta <b>dolosa</b> tipificada nos arts. 9º, 10 e 11. Desde a Lei 14.230/2021, o <b>dolo</b> (vontade livre e consciente de alcançar o resultado ilícito, não bastando a voluntariedade) é indispensável. A modalidade <b>culposa</b> foi extinta. A mera perda patrimonial por atividade econômica não é improbidade sem ato doloso.",
        "<b>Sujeitos</b>: <b>agente público</b> (político, servidor e todo aquele que exerce função, mesmo sem remuneração) e o <b>terceiro</b> que induza ou concorra dolosamente. O <b>sucessor</b> responde até o limite da herança (art. 8º). Os agentes políticos também se sujeitam à lei.",
        "<b>Art. 9º, enriquecimento ilícito</b>: auferir vantagem patrimonial indevida em razão do cargo, como receber propina, usar bens públicos em proveito próprio ou receber comissão. <b>Art. 10, prejuízo ao erário</b>: ação ou omissão dolosa que cause perda patrimonial, desvio, apropriação, malbaratamento ou dilapidação de bens (por exemplo, frustrar licitação ou superfaturar). <b>Art. 11, violação dos princípios</b>: o rol de condutas é <b>taxativo</b> (por exemplo, revelar segredo funcional, frustrar a licitude de concurso, deixar de prestar contas, nepotismo e promoção pessoal em publicidade oficial).",
        "<b>Sanções</b> (art. 12), aplicadas de forma proporcional, cumulativa ou não. Art. 9º: perda de bens acrescidos, perda da função, suspensão dos direitos políticos até <b>14 anos</b>, multa igual ao valor do acréscimo e proibição de contratar com o poder público até <b>14 anos</b>. Art. 10: suspensão até <b>12 anos</b>, multa igual ao valor do dano e proibição até <b>12 anos</b>. Art. 11: multa de até <b>24 vezes</b> a remuneração e proibição de contratar até <b>4 anos</b>.",
        "<b>Ação</b>: segue o rito comum. Podem propor o <b>Ministério Público</b> e a <b>pessoa jurídica interessada</b> (o STF afastou a exclusividade do MP, ADIs 7042 e 7043). A lei admite o <b>acordo de não persecução civil</b>. <b>Prescrição</b>: <b>8 anos</b> contados da ocorrência do fato (ou da cessação da permanência). A prescrição intercorrente é tema em disputa no STF, então memorize o prazo de 8 anos.",
        "<b>Independência</b>: a improbidade não afasta a responsabilização penal, civil e administrativa. O ressarcimento ao erário nas ações de ressarcimento fundadas em ato doloso é imprescritível, conforme entendimento do STF."
      ],
      cai: [
        "Culpa não gera mais improbidade. Pergunte sempre: houve dolo?",
        "Art. 9º = enriquece, art. 10 = causa prejuízo, art. 11 = fere princípios. As sanções do art. 11 são as mais leves e não incluem suspensão de direitos políticos.",
        "Números: 14 (art. 9º), 12 (art. 10), 24 vezes a remuneração e 4 anos (art. 11), 8 anos de prescrição."
      ],
      macete: "9 = ganha (14 anos), 10 = perde o erário (12 anos), 11 = fere princípio (24 remunerações e 4 anos)."
    },
    {
      id: "d3b7", min: 4, cod: "1.4.9",
      titulo: "LINDB, arts. 20 a 30",
      pontos: [
        "<b>Art. 20</b>: nas esferas administrativa, controladora e judicial, não se decide com base em <b>valores jurídicos abstratos</b> sem considerar as <b>consequências práticas</b>. A motivação deve demonstrar a necessidade e a adequação da medida. <b>Art. 21</b>: a decisão que decretar invalidação de ato ou contrato deve indicar de modo expresso suas <b>consequências jurídicas e administrativas</b>.",
        "<b>Art. 22</b>: na interpretação de normas sobre gestão pública consideram-se os <b>obstáculos e as dificuldades reais do gestor</b> e as exigências das políticas públicas. <b>Art. 23</b>: decisão que estabelecer interpretação nova sobre norma de conteúdo indeterminado deve prever <b>regime de transição</b>. <b>Art. 24</b>: a revisão de atos já concluídos considera as orientações gerais da época.",
        "<b>Art. 26</b>: para eliminar irregularidade, incerteza jurídica ou situação contenciosa, a autoridade pode celebrar <b>compromisso</b> com os interessados, com oitiva do órgão jurídico e, se for o caso, consulta pública. <b>Art. 27</b>: a decisão pode impor compensação por benefícios indevidos ou prejuízos anormais ou injustos. <b>Art. 28</b>: o agente público <b>responde pessoalmente</b> por suas decisões ou opiniões técnicas em caso de <b>dolo ou erro grosseiro</b>.",
        "<b>Art. 29</b>: a edição de atos normativos por autoridade administrativa pode ser precedida de <b>consulta pública</b>. <b>Art. 30</b>: as autoridades devem atuar para aumentar a <b>segurança jurídica</b> na aplicação das normas, por meio de regulamentos, súmulas administrativas e respostas a consultas, que têm caráter vinculante em relação ao órgão."
      ],
      cai: [
        "Art. 28: dolo ou erro grosseiro (culpa simples não basta).",
        "Art. 20: consequências práticas. Art. 21: indicar consequências da invalidação."
      ],
      macete: "20 = consequências práticas, 22 = realidade do gestor, 28 = dolo ou erro grosseiro."
    }
  ],
  exercicios: [
    {
      id: "d3e1", titulo: "Quem faz o quê no processo legislativo e no controle?",
      instr: "Escolha o órgão responsável por cada ato.",
      opcoes: ["Câmara dos Deputados", "Senado Federal", "Tribunal de Contas", "Presidente da República", "Congresso Nacional (sessão conjunta)"],
      itens: [
        { t: "Autorizar, por 2/3, a instauração de processo contra o Presidente da República.", c: 0, e: "Art. 51, I: a Câmara autoriza (juízo de admissibilidade)." },
        { t: "Processar e julgar o Presidente da República nos crimes de responsabilidade.", c: 1, e: "Art. 52, I: o Senado julga, com condenação por 2/3." },
        { t: "Emitir parecer prévio sobre as contas anuais do Presidente.", c: 2, e: "Art. 71, I: o Tribunal de Contas emite parecer prévio. Quem julga é o Congresso." },
        { t: "Sancionar ou vetar um projeto de lei em 15 dias úteis.", c: 3, e: "Art. 66: sanção ou veto do Presidente." },
        { t: "Apreciar o veto e derrubá-lo por maioria absoluta.", c: 4, e: "Art. 66, § 4º: sessão conjunta, maioria absoluta de Deputados e Senadores." }
      ]
    },
    {
      id: "d3e2", titulo: "Improbidade: em que artigo se enquadra?",
      instr: "Classifique a conduta, considerando a Lei 8.429/1992 com a redação da Lei 14.230/2021.",
      opcoes: ["Enriquecimento ilícito (art. 9º)", "Prejuízo ao erário (art. 10)", "Violação de princípios (art. 11)", "Não é improbidade"],
      itens: [
        { t: "O fiscal recebe dinheiro do dono da obra para ignorar irregularidades.", c: 0, e: "Vantagem patrimonial indevida em razão do cargo: art. 9º." },
        { t: "O gestor, intencionalmente, superfatura um contrato e causa perda patrimonial ao município.", c: 1, e: "Ação dolosa que causa perda patrimonial: art. 10." },
        { t: "O servidor revela, de propósito, segredo que conhece em razão do cargo.", c: 2, e: "Revelar fato sigiloso é conduta típica do art. 11." },
        { t: "O gestor, por descuido e sem qualquer intenção, causa prejuízo ao órgão.", c: 3, e: "Sem dolo não há improbidade. A modalidade culposa foi extinta pela Lei 14.230/2021." },
        { t: "A estatal tem prejuízo por uma decisão empresarial legítima, sem dolo.", c: 3, e: "A mera perda patrimonial decorrente da atividade econômica não é improbidade, salvo ato doloso." }
      ]
    },
    {
      id: "d3e3", titulo: "Prazos e números do dia",
      instr: "Associe cada situação ao número correto.",
      opcoes: ["4 anos", "8 anos", "12 anos", "14 anos", "15 dias úteis"],
      itens: [
        { t: "Mandato de Deputado Federal.", c: 0, e: "4 anos (legislatura). O de Senador é de 8 anos." },
        { t: "Prescrição da ação de improbidade (art. 23), a partir do fato.", c: 1, e: "8 anos, unificados pela Lei 14.230/2021." },
        { t: "Suspensão máxima dos direitos políticos no caso do art. 10 (prejuízo ao erário).", c: 2, e: "Até 12 anos." },
        { t: "Suspensão máxima dos direitos políticos no caso do art. 9º (enriquecimento ilícito).", c: 3, e: "Até 14 anos." },
        { t: "Prazo do Presidente para sancionar ou vetar um projeto.", c: 4, e: "15 dias úteis; o silêncio é sanção tácita." }
      ]
    }
  ],
  quiz: [
    {
      p: "Os Senadores são eleitos pelo sistema majoritário e têm mandato de:",
      o: ["4 anos.", "6 anos.", "8 anos.", "10 anos.", "12 anos."],
      c: 2,
      e: "Art. 46: três Senadores por Estado e pelo DF, mandato de 8 anos, com renovação de 4 em 4 anos por 1/3 e 2/3."
    },
    {
      p: "Desde a expedição do diploma, os membros do Congresso Nacional só podem ser presos:",
      o: ["Em flagrante de crime inafiançável, com remessa dos autos à Casa em 24 horas.", "Mediante ordem de qualquer juiz.", "Em qualquer flagrante de crime.", "Apenas após o trânsito em julgado de sentença, nunca em flagrante.", "Por ordem do Presidente da Casa."],
      c: 0,
      e: "Art. 53, § 2º: só em flagrante de crime inafiançável. A Casa decide sobre a prisão pela maioria de seus membros."
    },
    {
      p: "O veto presidencial a um projeto de lei poderá ser rejeitado:",
      o: ["Por maioria simples da Câmara.", "Por 2/3 do Senado.", "Apenas pelo Supremo Tribunal Federal.", "Por 3/5 dos membros de cada Casa.", "Por maioria absoluta dos Deputados e Senadores, em sessão conjunta."],
      c: 4,
      e: "Art. 66, § 4º: o veto só é derrubado pela maioria absoluta dos Deputados e Senadores, em sessão conjunta."
    },
    {
      p: "A medida provisória perde a eficácia, desde a edição, se não for convertida em lei no prazo de:",
      o: ["30 dias, prorrogável por mais 30.", "45 dias, não prorrogável.", "60 dias, prorrogável uma vez por igual período.", "90 dias, prorrogável por mais 90.", "120 dias, sem prorrogação."],
      c: 2,
      e: "Art. 62, § 3º: vigência de 60 dias, prorrogável uma vez por igual período."
    },
    {
      p: "Após a Lei 14.230/2021, a configuração de ato de improbidade administrativa exige:",
      o: ["Apenas a ilegalidade do ato.", "Apenas a existência de prejuízo ao erário.", "Culpa, ainda que leve.", "Dolo do agente.", "Condenação criminal prévia."],
      c: 3,
      e: "As condutas dos arts. 9º, 10 e 11 devem ser dolosas. A modalidade culposa foi extinta."
    },
    {
      p: "Para o ato de improbidade que atenta contra os princípios da Administração (art. 11), a Lei 8.429/1992 prevê:",
      o: ["Suspensão dos direitos políticos por até 14 anos.", "Multa civil de até 24 vezes a remuneração e proibição de contratar por até 4 anos.", "Perda dos bens e suspensão dos direitos políticos por 12 anos.", "Apenas advertência.", "Prisão administrativa."],
      c: 1,
      e: "Art. 12, III: multa civil de até 24 vezes a remuneração do agente e proibição de contratar com o poder público por até 4 anos."
    },
    {
      p: "Nos termos da LINDB (art. 28), o agente público responde pessoalmente por suas decisões ou opiniões técnicas em caso de:",
      o: ["Dolo ou erro grosseiro.", "Culpa leve.", "Qualquer erro.", "Mera divergência de interpretação.", "Decisão contrária à opinião de outro órgão."],
      c: 0,
      e: "Art. 28 da LINDB: dolo ou erro grosseiro."
    },
    {
      p: "A absolvição criminal do servidor repercute na esfera administrativa quando reconhecer:",
      o: ["Falta de provas.", "A insuficiência de provas para condenar.", "A prescrição.", "A inexistência do fato ou a negativa de autoria.", "Qualquer fundamento, pois as instâncias são dependentes."],
      c: 3,
      e: "As instâncias são independentes, exceto quando a sentença penal absolutória reconhece a inexistência do fato ou a negativa de autoria."
    }
  ],
  gloss: [
    { t: "Decreto legislativo", d: "Ato do Congresso Nacional sobre matéria de sua competência exclusiva (art. 49). Não passa por sanção ou veto.", a: "Direito Constitucional" },
    { t: "Sanção", d: "Aprovação do projeto de lei pelo Chefe do Executivo. Pode ser expressa ou tácita (silêncio em 15 dias úteis).", a: "Direito Constitucional" },
    { t: "Veto", d: "Recusa do Presidente a um projeto de lei, por inconstitucionalidade ou contrariedade ao interesse público. Cai por maioria absoluta em sessão conjunta.", a: "Direito Constitucional" },
    { t: "Medida provisória", d: "Ato do Presidente, com força de lei, em caso de relevância e urgência. Vale por 60 dias, prorrogável uma vez por igual período.", a: "Direito Constitucional" },
    { t: "Imunidade material", d: "Inviolabilidade civil e penal dos parlamentares por opiniões, palavras e votos.", a: "Direito Constitucional" },
    { t: "Controle externo", d: "Fiscalização exercida pelo Legislativo com auxílio do Tribunal de Contas (CF, art. 71).", a: "Direito Constitucional" },
    { t: "Controle interno", d: "Fiscalização que cada Poder faz sobre seus próprios atos e contas (CF, art. 74).", a: "Direito Constitucional" },
    { t: "Improbidade administrativa", d: "Conduta dolosa de agente público ou terceiro tipificada nos arts. 9º (enriquecimento), 10 (prejuízo ao erário) e 11 (violação de princípios) da Lei 8.429/1992.", a: "Improbidade" },
    { t: "Dolo", d: "Vontade livre e consciente de alcançar o resultado ilícito. Após a Lei 14.230/2021, é indispensável na improbidade.", a: "Improbidade" },
    { t: "Acordo de não persecução civil", d: "Ajuste previsto na Lei 8.429/1992 para resolver a improbidade sem sentença, com ressarcimento e condições.", a: "Improbidade" },
    { t: "Erro grosseiro", d: "Erro manifesto, evidente e inescusável. Junto com o dolo, é requisito para responsabilizar pessoalmente o agente (LINDB, art. 28).", a: "LINDB" },
    { t: "Regime de transição", d: "Regra que permite o cumprimento proporcional, equânime e eficiente de novo dever ou condicionamento (LINDB, art. 23).", a: "LINDB" }
  ]
});

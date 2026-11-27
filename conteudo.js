/* Conteúdo do curso. Fonte: Edital Normativo nº 4/2026 – PMC (Anexo II, cargo Agente Administrativo). */
window.CURSO = {
  prova: { data: "2026-12-13", questoes: 40, alternativas: 5, horas: 4, minimo: 60, ptsQuestao: 2.5 },
  inicio: "2026-11-26",

  areas: [
    { id: "esp", nome: "Conhecimentos Específicos", q: 20, pts: 50, dias: [1, 2, 4, 5] },
    { id: "pt", nome: "Língua Portuguesa", q: 5, pts: 12.5, dias: [6] },
    { id: "rl", nome: "Raciocínio Lógico", q: 5, pts: 12.5, dias: [7] },
    { id: "inf", nome: "Noções de Informática", q: 5, pts: 12.5, dias: [8] },
    { id: "leg", nome: "Legislação", q: 5, pts: 12.5, dias: [2, 3, 4, 5] }
  ],



  mapa: [
    { cod: "2.1", assunto: "Fundamentos da Administração Pública: princípios, organização, PODC, processos, ambiente de trabalho, pessoas e orçamento", dia: 1, min: 22 },
    { cod: "2.2.1 a 2.2.4", assunto: "Atos administrativos, bens públicos, serviços públicos e Lei 14.133/2021 (licitações)", dia: 1, min: 18 },
    { cod: "1.4.4 e 2.3", assunto: "Constituição: princípios fundamentais, direitos e garantias, poder constituinte, hierarquia, interpretação, Estado (arts. 18, 19, 29, 30) e Administração Pública (arts. 37 a 41)", dia: 2, min: 40 },
    { cod: "1.4.4, 1.4.5, 2.2.7, 1.4.9", assunto: "Poderes (CF arts. 44 a 75), responsabilidade dos agentes públicos, improbidade (Leis 8.429/1992 e 14.230/2021) e LINDB (arts. 20 a 30)", dia: 3, min: 40 },
    { cod: "1.4.1 a 1.4.3, 2.2.5, 2.2.6", assunto: "Lei Orgânica de Curitiba, Lei 7.671/1991, Estatuto 1.656/1958 com processo disciplinar e Lei 16.466/2024 (processo administrativo)", dia: 4, min: 40 },
    { cod: "2.4, 1.4.6 a 1.4.8, 1.4.10, 2.5", assunto: "Ética e atendimento (Leis 13.460/2017 e 10.048/2000), LAI, ECA, LGPD, arquivologia (Lei 8.159/1991) e redação oficial", dia: 5, min: 40 },
    { cod: "1.1", assunto: "Língua Portuguesa (12 tópicos do edital)", dia: 6, min: 40 },
    { cod: "1.2", assunto: "Raciocínio Lógico (19 tópicos do edital)", dia: 7, min: 40 },
    { cod: "1.3", assunto: "Noções de Informática (14 tópicos do edital) e revisão final", dia: 8, min: 40 }
  ],



  dias: [
    /* ===================== DIA 1 ===================== */
    {
      n: 1,
      liberado: true,
      titulo: "Administração Pública e Direito Administrativo",
      area: "Conhecimentos Específicos",
      resumo: "Princípios, organização do Estado, PODC, processo administrativo, pessoas, orçamento, atos, bens, serviços e licitações.",
      tempo: { aula: 40, exercicio: 10, quiz: 10 },
      blocos: [
        {
          id: "d1b1", min: 8, cod: "2.1.1",
          titulo: "Fundamentos: princípios e organização da Administração",
          pontos: [
            "<b>Administração Pública</b> é o conjunto de órgãos, agentes e entidades que exercem a função administrativa. No sentido <i>subjetivo</i> é quem executa; no sentido <i>objetivo</i> é a atividade (serviço público, poder de polícia, fomento).",
            "<b>Princípios expressos (CF, art. 37, caput)</b>: <b>L</b>egalidade (o agente só faz o que a lei autoriza; o particular faz o que a lei não proíbe), <b>I</b>mpessoalidade (sem favoritismo; vedada a promoção pessoal em publicidade oficial, art. 37, §1º), <b>M</b>oralidade (ética, boa-fé, probidade), <b>P</b>ublicidade (transparência; sigilo só quando imprescindível à segurança da sociedade e do Estado) e <b>E</b>ficiência (melhor resultado com economia; EC 19/1998).",
            "<b>Outros princípios que caem muito</b>: supremacia e indisponibilidade do interesse público, razoabilidade, proporcionalidade, motivação, segurança jurídica, finalidade, continuidade do serviço público, contraditório e ampla defesa, e autotutela (Súmulas 346 e 473 do STF).",
            "<b>Administração direta</b>: os próprios entes (União, Estados, DF e Municípios) e seus órgãos, sem personalidade jurídica própria. Exemplo: as secretarias municipais.",
            "<b>Administração indireta</b>: entidades com personalidade jurídica própria, vinculadas ao ente. São as <b>autarquias</b> (direito público, criadas por lei), as <b>fundações públicas</b>, as <b>empresas públicas</b> (capital 100% público) e as <b>sociedades de economia mista</b> (S.A., maioria do capital votante público). O item 3.2 do edital lista exemplos reais onde você pode ser lotado, como a Fundação de Ação Social e o Instituto de Previdência dos Servidores do Município.",
            "<b>Centralização</b>: o Estado presta o serviço pelos próprios órgãos. <b>Descentralização</b>: o serviço passa para outra pessoa jurídica (outorga por lei ou delegação por contrato/ato). <b>Desconcentração</b>: distribuição de competências entre órgãos da mesma pessoa jurídica, com hierarquia.",
            "<b>Hierarquia</b> é a subordinação dentro da mesma pessoa jurídica: ordenar, fiscalizar, rever atos, delegar e avocar. Entre a administração direta e as entidades da indireta não há hierarquia, há supervisão (controle finalístico)."
          ],
          cai: [
            "Troca clássica: descentralização (outra pessoa jurídica) × desconcentração (órgãos da mesma pessoa).",
            "Razoabilidade não está escrita no art. 37. É princípio implícito na CF e expresso na Lei 9.784/1999.",
            "Autarquia é criada por lei. Empresa pública, sociedade de economia mista e fundação privada dependem de lei que autorize a criação."
          ],
          macete: "LIMPE = Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência."
        },
        {
          id: "d1b2", min: 7, cod: "2.1.2 a 2.1.4",
          titulo: "PODC, processo administrativo e ambiente de trabalho",
          pontos: [
            "<b>Planejamento</b>: define objetivos e o caminho para alcançá-los. Nível estratégico (longo prazo, cúpula), tático (médio prazo, departamentos) e operacional (curto prazo, tarefas).",
            "<b>Organização</b>: estrutura, divisão do trabalho, responsabilidades e recursos (organograma, departamentalização).",
            "<b>Direção</b>: liderar, motivar, comunicar e coordenar pessoas. <b>Controle</b>: medir resultados, comparar com o padrão e corrigir desvios. O ciclo <b>PDCA</b> resume isso: Plan (planejar), Do (executar), Check (verificar), Act (agir).",
            "<b>Processo × procedimento</b>: processo é o conjunto de atos coordenados que leva a uma decisão; procedimento é o rito pelo qual esses atos se sucedem. A lei geral é a Lei 9.784/1999 (federal). Em Curitiba vale a Lei Municipal 16.466/2024, que entra no Dia 2.",
            "<b>Princípios do processo administrativo</b>: legalidade, finalidade, motivação, razoabilidade, proporcionalidade, moralidade, ampla defesa, contraditório, segurança jurídica, interesse público e eficiência.",
            "<b>Fases</b>: instauração (de ofício ou a pedido), instrução (provas, pareceres, consultas), defesa ou manifestação do interessado, relatório, decisão motivada e recurso, quando cabível.",
            "<b>Modalidades (classificação clássica)</b>: de expediente (tramitação rotineira, como protocolo e arquivamento), de outorga (licenças e autorizações), de controle (prestação de contas) e punitivo ou disciplinar (apuração de infrações).",
            "<b>Ambiente de trabalho (5S)</b>: Seiri (utilização: descartar o desnecessário), Seiton (ordenação: cada coisa no seu lugar), Seiso (limpeza), Seiketsu (padronização e saúde) e Shitsuke (disciplina). Complementam: ergonomia, gestão visual e organização do fluxo de documentos e do material de expediente."
          ],
          cai: [
            "Se a questão fala em medir, comparar e corrigir, é Controle. Se fala em liderar e motivar, é Direção.",
            "5S: a prova costuma dar uma situação (etiquetar pastas, descartar papéis) e pedir qual senso ela representa."
          ],
          macete: "5S = Utilizar, Ordenar, Limpar, Padronizar, Disciplinar."
        },
        {
          id: "d1b3", min: 7, cod: "2.1.5 e 2.1.6",
          titulo: "Gestão de pessoas e orçamento público",
          pontos: [
            "<b>Subsistemas de gestão de pessoas</b>: agregar (recrutamento e seleção), aplicar (desenho de cargos e avaliação de desempenho), recompensar (remuneração e benefícios), desenvolver (treinamento e capacitação) e manter (saúde, segurança e qualidade de vida).",
            "<b>Motivação</b>: Maslow (fisiológicas, segurança, sociais, estima e autorrealização). Herzberg: fatores higiênicos evitam a insatisfação; fatores motivacionais geram satisfação.",
            "<b>Liderança</b>: estilo autocrático (decide sozinho), democrático (decide com o grupo) e liberal (deixa fazer). <b>Avaliação de desempenho</b> compara o esperado com o realizado e devolve feedback. No serviço público, a estabilidade vem após 3 anos de efetivo exercício (CF, art. 41), com avaliação especial de desempenho.",
            "<b>Instrumentos do orçamento (CF, art. 165, iniciativa do Executivo)</b>: <b>PPA</b> (diretrizes, objetivos e metas de médio prazo; 4 anos, do 2º ano de um mandato ao 1º do seguinte), <b>LDO</b> (metas e prioridades; orienta a LOA; anual) e <b>LOA</b> (estima a receita e fixa a despesa; anual).",
            "<b>Princípios orçamentários</b>: unidade, universalidade (todas as receitas e despesas), anualidade, exclusividade (a LOA só trata de orçamento), legalidade, publicidade, equilíbrio e não afetação (receita de impostos não é vinculada a despesa específica, salvo exceções).",
            "<b>Estágios da despesa (Lei 4.320/1964)</b>: <b>empenho</b> (reserva a dotação e cria a obrigação de pagar), <b>liquidação</b> (verifica se o credor cumpriu: entrega, nota fiscal, medição) e <b>pagamento</b> (saída do dinheiro). Não se faz despesa sem prévio empenho.",
            "<b>Receita</b>: previsão, lançamento, arrecadação e recolhimento. <b>Despesa corrente</b> mantém a máquina (pessoal, custeio). <b>Despesa de capital</b> forma patrimônio (obras, equipamentos).",
            "<b>Créditos adicionais</b>: suplementar (reforça dotação que já existe), especial (despesa sem dotação específica) e extraordinário (urgência e imprevisibilidade, como calamidade pública)."
          ],
          cai: [
            "Empenhar não é pagar. A ordem é sempre empenho, liquidação, pagamento.",
            "LDO orienta a elaboração da LOA. PPA é o planejamento de 4 anos."
          ],
          macete: "E-L-P = Empenho, Liquidação, Pagamento."
        },
        {
          id: "d1b4", min: 7, cod: "2.2.1",
          titulo: "Atos administrativos",
          pontos: [
            "<b>Conceito</b>: manifestação unilateral de vontade da Administração, sob regime de direito público, que cria, modifica, extingue ou declara direitos e deveres.",
            "<b>Elementos (requisitos de validade)</b>: <b>C</b>ompetência, <b>F</b>inalidade, <b>F</b>orma, <b>M</b>otivo e <b>O</b>bjeto. Competência, finalidade e forma são sempre vinculados. Motivo e objeto podem ser discricionários (mérito: conveniência e oportunidade).",
            "<b>Atributos</b>: presunção de legitimidade (vale até prova em contrário), imperatividade (impõe obrigações sem concordância do particular), autoexecutoriedade (executa sem ordem judicial, quando a lei permite ou há urgência) e tipicidade (o ato corresponde a um tipo previsto em lei).",
            "<b>Vinculado × discricionário</b>: no vinculado a lei fixa todos os requisitos (exemplo: licença). No discricionário há margem de escolha dentro da lei (exemplo: autorização e permissão).",
            "<b>Espécies</b>: normativos (decretos, regulamentos, instruções normativas), ordinatórios (portarias, circulares, ordens de serviço, ofícios), negociais (licença, autorização, permissão, homologação), enunciativos (certidões, atestados, pareceres) e punitivos (multa, interdição).",
            "<b>Licença × autorização × permissão</b>: a licença é vinculada e definitiva. Autorização e permissão são discricionárias e precárias.",
            "<b>Extinção</b>: <b>anulação</b> (ilegalidade; efeitos retroativos; feita pela Administração ou pelo Judiciário), <b>revogação</b> (conveniência e oportunidade; só a Administração; efeitos para frente; respeita direito adquirido), <b>cassação</b> (o beneficiário descumpriu as condições) e <b>caducidade</b> (norma nova torna o ato incompatível).",
            "<b>Convalidação</b> conserta vício sanável (competência não exclusiva e forma não essencial). Vícios de finalidade, motivo e objeto não se convalidam.",
            "<b>Teoria dos motivos determinantes</b>: o motivo declarado vincula o ato. Se for falso ou inexistente, o ato é nulo. <b>Motivação</b> é indicar fatos e fundamentos jurídicos, obrigatória nos atos que neguem ou limitem direitos (Lei 9.784/1999, art. 50).",
            "A Administração tem 5 anos para anular atos favoráveis ao administrado, salvo má-fé (Lei 9.784/1999, art. 54)."
          ],
          cai: [
            "Anulação × revogação: quem faz, por qual motivo e com quais efeitos. É a pergunta mais repetida do tema.",
            "Desvio de finalidade é vício de finalidade e não se convalida.",
            "A licença não é precária. Autorização e permissão são."
          ],
          macete: "CFFMO = \"Chefe Fala Firme, Manda Obedecer\" (Competência, Finalidade, Forma, Motivo, Objeto)."
        },
        {
          id: "d1b5", min: 5, cod: "2.2.2 e 2.2.3",
          titulo: "Bens públicos e serviços públicos",
          pontos: [
            "<b>Bens públicos (Código Civil, art. 98)</b>: os do domínio nacional pertencentes a pessoas jurídicas de direito público interno (União, Estados, DF, Municípios, autarquias e fundações públicas de direito público).",
            "<b>Classificação (art. 99)</b>: <b>uso comum do povo</b> (ruas, praças, rios, praias), <b>uso especial</b> (prédios e terrenos destinados a serviço público: escolas, unidades de saúde, repartições) e <b>dominicais</b> (patrimônio disponível, sem destinação pública: terrenos vagos, imóveis desocupados).",
            "<b>Características</b>: inalienabilidade condicionada (bens afetados só saem do patrimônio depois da desafetação; dominicais podem ser alienados com interesse público justificado, avaliação prévia e, em regra, licitação), impenhorabilidade (a execução contra a Fazenda segue o regime de precatórios), imprescritibilidade (não se adquirem por usucapião) e não onerabilidade (não servem de penhor ou hipoteca).",
            "<b>Afetação</b> é dar destinação pública ao bem. <b>Desafetação</b> é retirá-la, em geral por lei ou ato do Executivo.",
            "<b>Uso privativo por particular</b>: autorização de uso (precária, no interesse do particular), permissão de uso (precária) e concessão de uso (contrato, com prazo e licitação).",
            "<b>Serviço público</b> é a atividade material de interesse coletivo prestada pelo Estado, direta ou por delegatários (concessão, permissão), sob regime de direito público.",
            "<b>Gerais (uti universi)</b>: indivisíveis, beneficiam a coletividade, custeados por impostos (segurança pública, limpeza de ruas). <b>Individuais (uti singuli)</b>: divisíveis, usuário identificável, remunerados por taxa ou tarifa (água, energia).",
            "<b>Serviço adequado (Lei 8.987/1995, art. 6º, §1º)</b>: regularidade, continuidade, eficiência, segurança, atualidade, generalidade, cortesia e modicidade das tarifas.",
            "<b>Continuidade</b>: o serviço não pode parar, mas a interrupção por razões técnicas ou de segurança, ou por inadimplência do usuário, após aviso prévio e considerando o interesse da coletividade, não é descontinuidade (art. 6º, §3º)."
          ],
          cai: [
            "O que define a classe do bem é a destinação, não o prédio. Terreno vago da prefeitura é dominical.",
            "Bem público não se usucapia e não se hipoteca."
          ],
          macete: "Serviço adequado = R C E S A G C M (Regularidade, Continuidade, Eficiência, Segurança, Atualidade, Generalidade, Cortesia, Modicidade)."
        },
        {
          id: "d1b6", min: 6, cod: "2.2.4",
          titulo: "Lei 14.133/2021: licitações e contratos",
          pontos: [
            "<b>O que é</b>: a Nova Lei de Licitações e Contratos (1º/4/2021). Substituiu a Lei 8.666/1993, a Lei do Pregão (10.520/2002) e o RDC. Vale para a Administração direta, autárquica e fundacional. As empresas estatais seguem a Lei 13.303/2016.",
            "<b>Princípios (art. 5º)</b> incluem legalidade, impessoalidade, moralidade, publicidade, eficiência, interesse público, probidade, igualdade, planejamento, transparência, eficácia, segregação de funções, motivação, vinculação ao edital, julgamento objetivo, segurança jurídica, razoabilidade, competitividade, proporcionalidade, celeridade, economicidade e desenvolvimento nacional sustentável.",
            "<b>Modalidades (art. 28)</b>: pregão, concorrência, concurso, leilão e diálogo competitivo. <b>Tomada de preços e convite deixaram de existir.</b>",
            "<b>Pregão</b>: obrigatório para bens e serviços comuns, com julgamento por menor preço ou maior desconto. <b>Concorrência</b>: bens e serviços especiais e obras e serviços de engenharia. <b>Concurso</b>: trabalho técnico, científico ou artístico, com prêmio ou remuneração. <b>Leilão</b>: venda de bens inservíveis ou apreendidos, ao maior lance. <b>Diálogo competitivo</b>: objetos inovadores ou complexos, em que a Administração dialoga com os licitantes antes de definir a solução.",
            "<b>Fases (art. 17)</b>: preparatória (planejamento, estudo técnico preliminar, termo de referência, pesquisa de preços, parecer jurídico), divulgação do edital (PNCP), propostas e lances, julgamento, habilitação, recursal e homologação.",
            "<b>Contratação direta</b>: <b>dispensa</b> (art. 75; competir é possível, mas a lei autoriza dispensar; rol taxativo: pequeno valor, emergência, licitação deserta) e <b>inexigibilidade</b> (art. 74; competir é inviável: fornecedor exclusivo, artista consagrado, serviço técnico especializado de notória especialização, credenciamento).",
            "<b>Sanções (art. 156)</b>: advertência, multa, impedimento de licitar e contratar e declaração de inidoneidade.",
            "<b>Alterações contratuais (art. 125)</b>: acréscimos ou supressões de até 25% do valor inicial; nos acréscimos de reforma de edifício ou equipamento, até 50%.",
            "<b>Registro de preços</b>: a ata tem vigência de 1 ano, prorrogável por mais 1 (art. 84). <b>Agentes</b>: agente de contratação (conduz a licitação; pregoeiro no pregão), comissão de contratação, gestor e fiscal do contrato."
          ],
          cai: [
            "Pregão não serve para obra nem para serviço intelectual especializado.",
            "Dispensa: dá para competir. Inexigibilidade: não dá.",
            "Os valores da dispensa por pequeno valor são atualizados por decreto. Não decore números. O edital cobra a redação vigente na data da prova (item 20.19)."
          ],
          macete: "5 modalidades: Pregão, Concorrência, Concurso, Leilão, Diálogo competitivo. Sem tomada de preços e sem convite."
        }
      ],

      exercicios: [
        {
          id: "d1e1", titulo: "Que princípio foi violado?",
          instr: "Para cada situação, escolha o princípio da Administração Pública que foi desrespeitado.",
          opcoes: ["Legalidade", "Impessoalidade", "Moralidade", "Publicidade", "Eficiência"],
          itens: [
            { t: "O gestor deixa de publicar o extrato de um contrato no meio oficial.", c: 3, e: "Publicidade: os atos devem ser divulgados, salvo sigilo imprescindível." },
            { t: "O servidor atende primeiro um conhecido e ignora a ordem de chegada da fila.", c: 1, e: "Impessoalidade: tratamento igual, sem favoritismo." },
            { t: "A chefia cria uma obrigação para o cidadão sem nenhuma lei que a preveja, dizendo que \"sempre foi assim\".", c: 0, e: "Legalidade: o agente só pode agir quando a lei autoriza." },
            { t: "Um processo fica meses parado na mesa, sem justificativa, e o cidadão aguarda sem resposta.", c: 4, e: "Eficiência: exige presteza, produtividade e bons resultados." },
            { t: "O gestor usa o carro oficial para passeio de fim de semana.", c: 2, e: "Moralidade: ética, boa-fé e probidade no uso do que é público." }
          ]
        },
        {
          id: "d1e2", titulo: "Dissecando o ato administrativo",
          instr: "Identifique o elemento do ato que está viciado em cada caso.",
          opcoes: ["Competência", "Finalidade", "Forma", "Motivo", "Objeto"],
          itens: [
            { t: "Um servidor sem delegação assina um ato que era atribuição do chefe de outro setor.", c: 0, e: "Competência: quem praticou não tinha poder para isso. Pode ser convalidado, se a competência não for exclusiva." },
            { t: "A lei exige portaria escrita e publicada, mas a decisão foi comunicada só por telefone.", c: 2, e: "Forma: o ato não seguiu a forma exigida em lei." },
            { t: "A fiscalização aplica multa por uma infração que nunca aconteceu.", c: 3, e: "Motivo: o fato que fundamenta o ato é inexistente (teoria dos motivos determinantes)." },
            { t: "O poder de remoção, criado para atender ao serviço, é usado para perseguir um desafeto.", c: 1, e: "Finalidade: desvio de poder. Não se convalida." },
            { t: "O prefeito concede por portaria uma isenção de tributo que nenhuma lei prevê.", c: 4, e: "Objeto: o conteúdo do ato é ilícito, pois a lei não o autoriza." }
          ]
        },
        {
          id: "d1e3", titulo: "Atributos do ato administrativo",
          instr: "Relacione cada descrição ao atributo correspondente.",
          opcoes: ["Presunção de legitimidade", "Imperatividade", "Autoexecutoriedade", "Tipicidade"],
          itens: [
            { t: "O ato é considerado verdadeiro e legal até que alguém prove o contrário.", c: 0, e: "Presunção de legitimidade: inverte o ônus da prova para quem contesta." },
            { t: "A fiscalização lacra um estabelecimento que oferece risco imediato, sem pedir ordem ao juiz.", c: 2, e: "Autoexecutoriedade: a Administração executa sozinha, quando a lei permite ou há urgência." },
            { t: "A Administração impõe uma obrigação ao particular mesmo sem o consentimento dele.", c: 1, e: "Imperatividade (ou coercibilidade): o ato obriga independentemente da concordância." },
            { t: "O ato precisa corresponder a um modelo definido em lei, e não se pode inventar um ato sem previsão.", c: 3, e: "Tipicidade: o ato deve se encaixar em um tipo legal." }
          ]
        },
        {
          id: "d1e4", titulo: "Qual caminho a Lei 14.133 indica?",
          instr: "Escolha a modalidade de licitação (ou a contratação direta) adequada para cada situação.",
          opcoes: ["Pregão", "Concorrência", "Concurso", "Leilão", "Diálogo competitivo", "Inexigibilidade"],
          itens: [
            { t: "Comprar 500 cadeiras de escritório com especificação objetiva no edital.", c: 0, e: "Pregão: bem comum, julgamento por menor preço ou maior desconto." },
            { t: "Contratar a construção de um prédio público.", c: 1, e: "Concorrência: obras de engenharia não vão para pregão." },
            { t: "Escolher o melhor projeto artístico para um monumento, com prêmio ao vencedor.", c: 2, e: "Concurso: trabalho técnico, científico ou artístico." },
            { t: "Vender um terreno da prefeitura que ficou sem uso, a quem der o maior lance.", c: 3, e: "Leilão: alienação de bens, com julgamento por maior lance." },
            { t: "A Administração quer uma solução tecnológica inovadora e precisa conversar com o mercado para defini-la.", c: 4, e: "Diálogo competitivo: objeto inovador ou complexo." },
            { t: "Contratar um artista consagrado pela opinião pública para um show em evento municipal.", c: 5, e: "Inexigibilidade (art. 74): competição inviável. É contratação direta, não modalidade." }
          ]
        },
        {
          id: "d1e5", titulo: "Orçamento e despesa na rotina",
          instr: "Identifique o instrumento orçamentário ou o estágio da despesa descrito.",
          opcoes: ["PPA", "LDO", "LOA", "Empenho", "Liquidação", "Pagamento"],
          itens: [
            { t: "Estabelece diretrizes, objetivos e metas para os próximos 4 anos.", c: 0, e: "PPA: planejamento de médio prazo." },
            { t: "Define as metas e prioridades do ano seguinte e orienta a elaboração do orçamento.", c: 1, e: "LDO: anual, orienta a LOA." },
            { t: "Estima a receita e fixa a despesa do exercício.", c: 2, e: "LOA: é o orçamento propriamente dito." },
            { t: "Reserva o valor na dotação e cria a obrigação de pagar ao fornecedor.", c: 3, e: "Empenho: primeiro estágio da despesa." },
            { t: "O servidor confere se o material chegou e se a nota fiscal está correta.", c: 4, e: "Liquidação: verificação do direito do credor." },
            { t: "O dinheiro sai da conta do órgão para o fornecedor.", c: 5, e: "Pagamento: último estágio, só depois da liquidação." }
          ]
        },
        {
          id: "d1e6", titulo: "Classifique o bem público",
          instr: "Diga se cada bem é de uso comum do povo, de uso especial ou dominical.",
          opcoes: ["Uso comum do povo", "Uso especial", "Dominical"],
          itens: [
            { t: "Uma praça pública.", c: 0, e: "Uso comum do povo: aberto a todos, como ruas, praças e rios." },
            { t: "O prédio de uma escola municipal.", c: 1, e: "Uso especial: destinado ao serviço público." },
            { t: "Um terreno vago da prefeitura, sem nenhuma destinação.", c: 2, e: "Dominical: patrimônio disponível, pode ser alienado conforme a lei." }
          ]
        }
      ],

      quiz: [
        {
          p: "Segundo o art. 37, caput, da Constituição Federal, a Administração Pública obedecerá a diversos princípios. Assinale o princípio que NÃO consta expressamente desse dispositivo.",
          o: ["Publicidade.", "Razoabilidade.", "Moralidade.", "Eficiência.", "Impessoalidade."],
          c: 1,
          e: "Os expressos são Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (LIMPE). A razoabilidade é implícita na CF e aparece expressamente na Lei 9.784/1999."
        },
        {
          p: "A criação, por lei, de uma autarquia municipal para executar determinado serviço público, com personalidade jurídica própria, caracteriza:",
          o: ["Desconcentração administrativa.", "Centralização administrativa.", "Hierarquia funcional.", "Delegação interna de competência.", "Descentralização administrativa."],
          c: 4,
          e: "Na descentralização o serviço passa para outra pessoa jurídica. Na desconcentração a competência é distribuída entre órgãos da mesma pessoa jurídica."
        },
        {
          p: "Na administração, a função que consiste em medir resultados, compará-los com o que foi planejado e corrigir desvios é denominada:",
          o: ["Controle.", "Planejamento.", "Organização.", "Direção.", "Delegação."],
          c: 0,
          e: "O Controle fecha o ciclo PODC: mede, compara com o padrão e corrige. É o \"Check\" e o \"Act\" do PDCA."
        },
        {
          p: "De acordo com a Constituição Federal (art. 165), o instrumento que compreende as metas e prioridades da administração pública e orienta a elaboração da lei orçamentária anual é:",
          o: ["O plano plurianual (PPA).", "A lei orçamentária anual (LOA).", "A lei de diretrizes orçamentárias (LDO).", "A lei de responsabilidade fiscal (LRF).", "O balanço geral."],
          c: 2,
          e: "A LDO define metas e prioridades e orienta a LOA. O PPA é de 4 anos. A LOA estima a receita e fixa a despesa."
        },
        {
          p: "Segundo a Lei 4.320/1964, a ordem correta dos estágios da despesa pública é:",
          o: ["Liquidação, empenho e pagamento.", "Empenho, pagamento e liquidação.", "Pagamento, empenho e liquidação.", "Empenho, liquidação e pagamento.", "Liquidação, pagamento e empenho."],
          c: 3,
          e: "Primeiro o empenho (reserva e obrigação), depois a liquidação (verificação do direito do credor) e por último o pagamento."
        },
        {
          p: "O atributo do ato administrativo que permite à Administração executar suas decisões diretamente, sem necessidade de prévia autorização do Poder Judiciário, é:",
          o: ["Presunção de legitimidade.", "Autoexecutoriedade.", "Tipicidade.", "Convalidação.", "Motivação."],
          c: 1,
          e: "Autoexecutoriedade. Atenção: ela existe quando a lei prevê ou há urgência. Cobrar uma multa, por exemplo, exige o Judiciário."
        },
        {
          p: "Uma autoridade, dentro de sua competência e observando a forma legal, usa o poder de remoção, previsto para atender ao interesse do serviço, com o objetivo de perseguir um servidor desafeto. O vício do ato recai sobre o elemento:",
          o: ["Competência.", "Forma.", "Objeto.", "Finalidade.", "Eficácia."],
          c: 3,
          e: "É desvio de finalidade (desvio de poder). O ato usa um poder legítimo para um fim diferente do interesse público. Esse vício não pode ser convalidado."
        },
        {
          p: "A respeito dos bens públicos, é correto afirmar que:",
          o: [
            "Os bens dominicais podem ser adquiridos por usucapião.",
            "Podem ser dados em penhor ou hipoteca.",
            "São impenhoráveis, e a execução contra a Fazenda Pública segue o regime de precatórios.",
            "Os bens de uso comum do povo podem ser alienados livremente.",
            "Os bens de uso especial podem ser alienados sem desafetação."
          ],
          c: 2,
          e: "Bens públicos são impenhoráveis (precatórios, CF art. 100), não usucapíveis (nem os dominicais) e não oneráveis. Bem afetado só é alienado depois de desafetado."
        },
        {
          p: "Segundo a Lei 8.987/1995 (art. 6º, §1º), serviço adequado é o que satisfaz certas condições. Assinale a que NÃO integra esse conceito.",
          o: ["Generalidade.", "Cortesia na prestação do serviço.", "Lucratividade.", "Atualidade.", "Modicidade das tarifas."],
          c: 2,
          e: "As condições são regularidade, continuidade, eficiência, segurança, atualidade, generalidade, cortesia e modicidade das tarifas. Lucratividade não é uma delas."
        },
        {
          p: "Na Lei 14.133/2021, a modalidade de licitação obrigatória para a aquisição de bens e serviços comuns, cujo critério de julgamento pode ser o menor preço ou o maior desconto, é:",
          o: ["Concorrência.", "Pregão.", "Concurso.", "Leilão.", "Tomada de preços."],
          c: 1,
          e: "Pregão. A tomada de preços e o convite foram extintos pela Lei 14.133/2021. As modalidades atuais são pregão, concorrência, concurso, leilão e diálogo competitivo."
        }
      ]
    },

    /* ===================== DIA 2 ===================== */
    {
      n: 2,
      liberado: false,
      titulo: "Constituição Federal: direitos, Estado e Administração Pública",
      area: "Conhecimentos Específicos e Legislação",
      resumo: "Princípios fundamentais, direitos e garantias, poder constituinte, hierarquia das normas, interpretação, organização do Estado e Administração Pública (arts. 37 a 41).",
      itens: "1.4.4 (arts. 1 a 19, 29, 30, 37 a 41) e 2.3",
      tempo: { aula: 40, exercicio: 10, quiz: 10 },
      blocos: [], exercicios: [], quiz: []
    },
    /* ===================== DIA 3 ===================== */
    {
      n: 3,
      liberado: false,
      titulo: "Poderes, responsabilidade dos agentes e improbidade",
      area: "Legislação e Conhecimentos Específicos",
      resumo: "CF arts. 44 a 75, responsabilidade civil, penal e administrativa, Leis 8.429/1992 e 14.230/2021 e LINDB (arts. 20 a 30).",
      itens: "1.4.4 (arts. 44 a 75), 1.4.5, 1.4.9 e 2.2.7",
      tempo: { aula: 40, exercicio: 10, quiz: 10 },
      blocos: [], exercicios: [], quiz: []
    },
    /* ===================== DIA 4 ===================== */
    {
      n: 4,
      liberado: false,
      titulo: "Legislação de Curitiba: Lei Orgânica, Executivo, Estatuto e processo",
      area: "Legislação e Conhecimentos Específicos",
      resumo: "Lei Orgânica, Lei 7.671/1991, Estatuto 1.656/1958 com processo disciplinar e Lei 16.466/2024 (processo administrativo).",
      itens: "1.4.1 a 1.4.3, 2.2.5 e 2.2.6",
      tempo: { aula: 40, exercicio: 10, quiz: 10 },
      blocos: [], exercicios: [], quiz: []
    },
    /* ===================== DIA 5 ===================== */
    {
      n: 5,
      liberado: false,
      titulo: "Ética, atendimento, transparência, dados e documentos",
      area: "Conhecimentos Específicos e Legislação",
      resumo: "Ética e integridade, Leis 13.460/2017 e 10.048/2000, LAI, ECA, LGPD (Cap. IV), arquivologia e redação oficial.",
      itens: "1.4.6 a 1.4.8, 1.4.10, 2.4 e 2.5",
      tempo: { aula: 40, exercicio: 10, quiz: 10 },
      blocos: [], exercicios: [], quiz: []
    },
    /* ===================== DIA 6 ===================== */
    {
      n: 6,
      liberado: false,
      titulo: "Língua Portuguesa",
      area: "Conhecimentos Básicos",
      resumo: "Interpretação, variação linguística, gêneros, coesão, ortografia, classes de palavras, sintaxe, concordância, pontuação, porquês e literatura.",
      itens: "1.1",
      tempo: { aula: 40, exercicio: 10, quiz: 10 },
      blocos: [], exercicios: [], quiz: []
    },
    /* ===================== DIA 7 ===================== */
    {
      n: 7,
      liberado: false,
      titulo: "Raciocínio Lógico",
      area: "Conhecimentos Básicos",
      resumo: "Operações, geometria, estatística, sequências, probabilidade, proporção, regra de três, porcentagem e juros simples.",
      itens: "1.2",
      tempo: { aula: 40, exercicio: 10, quiz: 10 },
      blocos: [], exercicios: [], quiz: []
    },
    /* ===================== DIA 8 ===================== */
    {
      n: 8,
      liberado: false,
      titulo: "Noções de Informática e revisão final",
      area: "Conhecimentos Básicos",
      resumo: "Hardware, software, atalhos, arquivos, segurança, Windows e Ubuntu, Word, Excel, navegadores, nuvem, e-mail, IA e revisão final.",
      itens: "1.3",
      tempo: { aula: 40, exercicio: 10, quiz: 10 },
      blocos: [], exercicios: [], quiz: []
    }
  ],

  /* Glossário: t = termo, d = definição, a = área, dia = dia em que aparece */
  glossario: [
    { t: "Administração direta", d: "Conjunto de órgãos que integram o próprio ente político (União, Estado, DF, Município), sem personalidade jurídica própria. Ex.: secretarias municipais.", a: "Administração Pública", dia: 1 },
    { t: "Administração indireta", d: "Entidades com personalidade jurídica própria, criadas ou autorizadas por lei e vinculadas a um ente: autarquias, fundações públicas, empresas públicas e sociedades de economia mista.", a: "Administração Pública", dia: 1 },
    { t: "Autarquia", d: "Pessoa jurídica de direito público, criada por lei, para executar atividades típicas de Estado com autonomia administrativa e financeira.", a: "Administração Pública", dia: 1 },
    { t: "Fundação pública", d: "Patrimônio personalizado destinado a um fim de interesse social, criada ou autorizada por lei.", a: "Administração Pública", dia: 1 },
    { t: "Empresa pública", d: "Pessoa jurídica de direito privado com capital 100% público, em qualquer forma societária.", a: "Administração Pública", dia: 1 },
    { t: "Sociedade de economia mista", d: "Pessoa jurídica de direito privado, na forma de S.A., com a maioria do capital votante pertencente ao poder público.", a: "Administração Pública", dia: 1 },
    { t: "Centralização", d: "Execução dos serviços pelos próprios órgãos da pessoa política.", a: "Administração Pública", dia: 1 },
    { t: "Descentralização", d: "Transferência da execução de um serviço para outra pessoa jurídica, por outorga (lei) ou delegação (contrato ou ato).", a: "Administração Pública", dia: 1 },
    { t: "Desconcentração", d: "Distribuição interna de competências entre órgãos da mesma pessoa jurídica, mantida a hierarquia.", a: "Administração Pública", dia: 1 },
    { t: "Hierarquia", d: "Subordinação entre órgãos e agentes: ordenar, fiscalizar, rever atos, delegar e avocar.", a: "Administração Pública", dia: 1 },
    { t: "LIMPE", d: "Sigla dos princípios do art. 37, caput, da CF: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência.", a: "Administração Pública", dia: 1 },
    { t: "Legalidade", d: "O agente público só pode fazer o que a lei autoriza. O particular pode fazer tudo que a lei não proíbe.", a: "Administração Pública", dia: 1 },
    { t: "Impessoalidade", d: "Atuação sem favoritismo nem perseguição, voltada à finalidade pública. Veda a promoção pessoal de autoridades em publicidade oficial.", a: "Administração Pública", dia: 1 },
    { t: "Moralidade", d: "Dever de agir com ética, boa-fé, lealdade e probidade.", a: "Administração Pública", dia: 1 },
    { t: "Publicidade", d: "Transparência dos atos. O sigilo só é admitido quando imprescindível à segurança da sociedade e do Estado.", a: "Administração Pública", dia: 1 },
    { t: "Eficiência", d: "Obter o melhor resultado com qualidade e economia de recursos. Incluída no art. 37 pela EC 19/1998.", a: "Administração Pública", dia: 1 },
    { t: "Supremacia do interesse público", d: "Princípio segundo o qual o interesse da coletividade prevalece sobre o interesse particular.", a: "Administração Pública", dia: 1 },
    { t: "Indisponibilidade do interesse público", d: "O agente não é dono do interesse público: administra algo que pertence à coletividade e não pode dele dispor livremente.", a: "Administração Pública", dia: 1 },
    { t: "Razoabilidade e proporcionalidade", d: "Exigem adequação entre meios e fins e vedam excessos e medidas desnecessárias.", a: "Administração Pública", dia: 1 },
    { t: "Autotutela", d: "Poder-dever da Administração de rever seus próprios atos, anulando os ilegais e revogando os inconvenientes (Súmulas 346 e 473 do STF).", a: "Administração Pública", dia: 1 },
    { t: "PODC", d: "Funções administrativas: Planejamento, Organização, Direção e Controle.", a: "Administração Pública", dia: 1 },
    { t: "PDCA", d: "Ciclo de melhoria contínua: Plan (planejar), Do (executar), Check (verificar) e Act (agir).", a: "Administração Pública", dia: 1 },
    { t: "5S", d: "Programa de organização do ambiente: Seiri (utilização), Seiton (ordenação), Seiso (limpeza), Seiketsu (padronização e saúde) e Shitsuke (disciplina).", a: "Administração Pública", dia: 1 },
    { t: "Processo administrativo", d: "Conjunto de atos coordenados que conduz a uma decisão da Administração. Fases: instauração, instrução, defesa, relatório, decisão e recurso.", a: "Administração Pública", dia: 1 },
    { t: "Motivação", d: "Indicação dos fatos e dos fundamentos jurídicos que justificam a decisão. Obrigatória nos atos que neguem ou limitem direitos.", a: "Direito Administrativo", dia: 1 },
    { t: "Contraditório e ampla defesa", d: "Direito de ser ouvido, de conhecer as acusações e de produzir provas e recorrer em processo judicial ou administrativo.", a: "Direito Administrativo", dia: 1 },
    { t: "Estabilidade", d: "Garantia do servidor efetivo, adquirida após 3 anos de efetivo exercício e avaliação especial de desempenho (CF, art. 41).", a: "Administração Pública", dia: 1 },
    { t: "PPA", d: "Plano Plurianual: diretrizes, objetivos e metas de médio prazo. Vigora por 4 anos, do 2º ano de um mandato ao 1º do seguinte.", a: "Orçamento", dia: 1 },
    { t: "LDO", d: "Lei de Diretrizes Orçamentárias: define metas e prioridades do ano seguinte e orienta a elaboração da LOA.", a: "Orçamento", dia: 1 },
    { t: "LOA", d: "Lei Orçamentária Anual: estima a receita e fixa a despesa do exercício.", a: "Orçamento", dia: 1 },
    { t: "Dotação orçamentária", d: "Valor autorizado na LOA para uma despesa específica.", a: "Orçamento", dia: 1 },
    { t: "Empenho", d: "Primeiro estágio da despesa: reserva a dotação e cria a obrigação de pagamento. Não há despesa sem prévio empenho.", a: "Orçamento", dia: 1 },
    { t: "Liquidação", d: "Verificação do direito do credor, com base em nota fiscal, entrega ou medição do serviço.", a: "Orçamento", dia: 1 },
    { t: "Pagamento", d: "Último estágio da despesa: entrega do dinheiro ao credor, após a regular liquidação.", a: "Orçamento", dia: 1 },
    { t: "Despesa corrente", d: "Gasto de manutenção da máquina pública, como pessoal e custeio.", a: "Orçamento", dia: 1 },
    { t: "Despesa de capital", d: "Gasto que forma patrimônio: obras, equipamentos, investimentos.", a: "Orçamento", dia: 1 },
    { t: "Crédito suplementar", d: "Reforça uma dotação que já existe e se mostrou insuficiente.", a: "Orçamento", dia: 1 },
    { t: "Crédito especial", d: "Autoriza despesa para a qual não havia dotação específica na LOA.", a: "Orçamento", dia: 1 },
    { t: "Crédito extraordinário", d: "Atende despesa urgente e imprevisível, como calamidade pública ou guerra.", a: "Orçamento", dia: 1 },
    { t: "Ato administrativo", d: "Manifestação unilateral de vontade da Administração, sob regime de direito público, que cria, modifica, extingue ou declara direitos e deveres.", a: "Direito Administrativo", dia: 1 },
    { t: "Competência", d: "Elemento do ato: poder legal atribuído ao agente para praticá-lo.", a: "Direito Administrativo", dia: 1 },
    { t: "Finalidade", d: "Elemento do ato: o resultado de interesse público que a lei busca. Desvio de finalidade é desvio de poder.", a: "Direito Administrativo", dia: 1 },
    { t: "Forma", d: "Elemento do ato: o modo de exteriorização exigido em lei (escrito, publicado, assinado).", a: "Direito Administrativo", dia: 1 },
    { t: "Motivo", d: "Elemento do ato: a situação de fato e de direito que justifica sua prática.", a: "Direito Administrativo", dia: 1 },
    { t: "Objeto", d: "Elemento do ato: o conteúdo, o efeito jurídico que o ato produz.", a: "Direito Administrativo", dia: 1 },
    { t: "Mérito administrativo", d: "Margem de conveniência e oportunidade do ato discricionário, que o Judiciário não revê.", a: "Direito Administrativo", dia: 1 },
    { t: "Presunção de legitimidade", d: "O ato presume-se legal e verdadeiro até prova em contrário.", a: "Direito Administrativo", dia: 1 },
    { t: "Imperatividade", d: "Atributo que permite impor obrigações ao particular sem o consentimento dele.", a: "Direito Administrativo", dia: 1 },
    { t: "Autoexecutoriedade", d: "Atributo que permite à Administração executar suas decisões sem recorrer antes ao Judiciário, quando a lei prevê ou há urgência.", a: "Direito Administrativo", dia: 1 },
    { t: "Tipicidade", d: "O ato deve corresponder a um tipo previsto em lei.", a: "Direito Administrativo", dia: 1 },
    { t: "Ato vinculado", d: "Ato em que a lei define todos os requisitos e não deixa margem de escolha.", a: "Direito Administrativo", dia: 1 },
    { t: "Ato discricionário", d: "Ato em que a lei deixa margem de escolha, dentro dos limites legais.", a: "Direito Administrativo", dia: 1 },
    { t: "Licença", d: "Ato vinculado e definitivo pelo qual a Administração reconhece o direito do particular que cumpriu os requisitos.", a: "Direito Administrativo", dia: 1 },
    { t: "Autorização e permissão", d: "Atos discricionários e precários, que podem ser desfeitos por conveniência da Administração.", a: "Direito Administrativo", dia: 1 },
    { t: "Anulação", d: "Retirada do ato ilegal. Efeitos retroativos. Feita pela Administração ou pelo Judiciário.", a: "Direito Administrativo", dia: 1 },
    { t: "Revogação", d: "Retirada do ato legal por conveniência e oportunidade. Só a Administração faz. Efeitos para frente.", a: "Direito Administrativo", dia: 1 },
    { t: "Convalidação", d: "Correção de vício sanável (competência não exclusiva e forma não essencial), com efeitos retroativos.", a: "Direito Administrativo", dia: 1 },
    { t: "Cassação", d: "Retirada do ato porque o beneficiário descumpriu as condições para mantê-lo.", a: "Direito Administrativo", dia: 1 },
    { t: "Caducidade", d: "Retirada do ato porque norma posterior tornou-o incompatível com o ordenamento.", a: "Direito Administrativo", dia: 1 },
    { t: "Teoria dos motivos determinantes", d: "O motivo declarado vincula o ato. Se for falso ou inexistente, o ato é inválido.", a: "Direito Administrativo", dia: 1 },
    { t: "Bem de uso comum do povo", d: "Bem público aberto a todos, como ruas, praças, rios e praias.", a: "Direito Administrativo", dia: 1 },
    { t: "Bem de uso especial", d: "Bem público destinado ao serviço da Administração, como escolas, hospitais e repartições.", a: "Direito Administrativo", dia: 1 },
    { t: "Bem dominical", d: "Bem público sem destinação específica, patrimônio disponível do ente, como um terreno vago.", a: "Direito Administrativo", dia: 1 },
    { t: "Afetação e desafetação", d: "Afetar é dar destinação pública ao bem. Desafetar é retirar essa destinação.", a: "Direito Administrativo", dia: 1 },
    { t: "Usucapião", d: "Aquisição da propriedade pelo uso prolongado. Não vale contra bens públicos.", a: "Direito Administrativo", dia: 1 },
    { t: "Precatório", d: "Requisição de pagamento de dívida da Fazenda Pública reconhecida em sentença, paga em ordem cronológica (CF, art. 100).", a: "Direito Administrativo", dia: 1 },
    { t: "Serviço público", d: "Atividade material de interesse coletivo prestada pelo Estado ou por delegatários, sob regime de direito público.", a: "Direito Administrativo", dia: 1 },
    { t: "Uti universi e uti singuli", d: "Serviços gerais e indivisíveis, pagos por impostos (uti universi), e serviços individuais e divisíveis, pagos por taxa ou tarifa (uti singuli).", a: "Direito Administrativo", dia: 1 },
    { t: "Concessão de serviço público", d: "Delegação por contrato, precedida de licitação, a empresa que presta o serviço por sua conta e risco, por prazo determinado.", a: "Direito Administrativo", dia: 1 },
    { t: "Continuidade do serviço", d: "O serviço público não pode ser interrompido. Pode haver corte após aviso prévio, por razão técnica ou inadimplência, considerando o interesse coletivo.", a: "Direito Administrativo", dia: 1 },
    { t: "Licitação", d: "Procedimento que seleciona a proposta mais vantajosa para a Administração, com igualdade entre os participantes.", a: "Licitações", dia: 1 },
    { t: "Pregão", d: "Modalidade obrigatória para bens e serviços comuns. Julgamento por menor preço ou maior desconto.", a: "Licitações", dia: 1 },
    { t: "Concorrência", d: "Modalidade para bens e serviços especiais e para obras e serviços de engenharia.", a: "Licitações", dia: 1 },
    { t: "Concurso (licitação)", d: "Modalidade para escolher trabalho técnico, científico ou artístico, com prêmio ou remuneração ao vencedor.", a: "Licitações", dia: 1 },
    { t: "Leilão", d: "Modalidade para alienar bens inservíveis ou apreendidos, a quem oferecer o maior lance.", a: "Licitações", dia: 1 },
    { t: "Diálogo competitivo", d: "Modalidade para objetos inovadores ou complexos, em que a Administração dialoga com licitantes antes de definir a solução.", a: "Licitações", dia: 1 },
    { t: "Dispensa de licitação", d: "Contratação direta em que a competição seria possível, mas a lei autoriza dispensá-la (art. 75). O rol é taxativo.", a: "Licitações", dia: 1 },
    { t: "Inexigibilidade", d: "Contratação direta porque a competição é inviável (art. 74): fornecedor exclusivo, artista consagrado, notória especialização, credenciamento.", a: "Licitações", dia: 1 },
    { t: "PNCP", d: "Portal Nacional de Contratações Públicas, onde são divulgados os editais e contratos da Lei 14.133/2021.", a: "Licitações", dia: 1 },
    { t: "ETP", d: "Estudo Técnico Preliminar: documento da fase preparatória que demonstra a necessidade e a melhor solução para a contratação.", a: "Licitações", dia: 1 },
    { t: "Termo de referência", d: "Documento que descreve o objeto, as especificações, os prazos e os critérios da contratação.", a: "Licitações", dia: 1 },
    { t: "Edital", d: "Documento que fixa as regras da licitação. Vincula a Administração e os licitantes (vinculação ao edital).", a: "Licitações", dia: 1 },
    { t: "Ata de registro de preços", d: "Documento com os preços registrados em licitação para contratações futuras. Vigência de 1 ano, prorrogável por mais 1.", a: "Licitações", dia: 1 },
    { t: "Agente de contratação", d: "Servidor que conduz a licitação. No pregão, recebe o nome de pregoeiro.", a: "Licitações", dia: 1 },
    { t: "Homologação", d: "Ato da autoridade superior que confirma a regularidade da licitação e autoriza a contratação.", a: "Licitações", dia: 1 }
  ]
};

/* Cada arquivo dNN.js chama CURSO.add(n, {blocos, exercicios, quiz, gloss}) e libera o dia. */
window.CURSO.add = function (n, o) {
  var d = window.CURSO.dias[n - 1];
  d.blocos = o.blocos; d.exercicios = o.exercicios; d.quiz = o.quiz; d.liberado = true;
  (o.gloss || []).forEach(function (g) { g.dia = n; window.CURSO.glossario.push(g); });
};

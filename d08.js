/* Dia 8: Noções de Informática e revisão final. Edital 4/2026, Anexo II, item 1.3. Conteúdo original e resumido. */
window.CURSO.add(8, {
  blocos: [
    {
      id: "d8b1", min: 7, cod: "1.3 (conceitos)",
      titulo: "Hardware, software e sistema operacional",
      pontos: [
        "<b>Hardware</b> é a parte física (processador/CPU, memória, disco, teclado, monitor). <b>Software</b> é a parte lógica (programas e sistema operacional). <b>Periféricos</b>: de entrada (teclado, mouse, scanner), de saída (monitor, impressora) e de entrada e saída (pen drive, HD externo, tela touch).",
        "<b>Memórias</b>: <b>RAM</b> é volátil (perde o conteúdo ao desligar) e guarda o que está em uso; <b>ROM</b> é não volátil; <b>cache</b> é a memória muito rápida junto ao processador. <b>Armazenamento</b>: HD, SSD (mais rápido), pen drive, nuvem. Unidades: bit, byte (8 bits), KB, MB, GB, TB (cada uma 1024 da anterior).",
        "<b>Software</b>: sistema operacional (Windows, Linux), aplicativos (editor de texto, navegador), utilitários (antivírus, compactador). <b>Software livre</b> permite usar, estudar, copiar e modificar. <b>Freeware</b> é gratuito, mas sem liberdade de alterar o código.",
        "<b>Extensões</b>: .docx/.odt (texto), .xlsx/.ods (planilha), .pptx/.odp (apresentação), .pdf, .jpg/.png (imagem), .mp3 (áudio), .mp4 (vídeo), .zip/.rar (compactados)."
      ],
      cai: [
        "RAM é volátil. ROM, HD e SSD guardam sem energia.",
        "1 byte = 8 bits. As unidades de armazenamento crescem de 1024 em 1024.",
        "Pen drive e HD externo são periféricos de entrada e saída."
      ],
      macete: "RAM esquece ao desligar. Disco lembra."
    },
    {
      id: "d8b2", min: 7, cod: "1.3 (Windows e arquivos)",
      titulo: "Windows, pastas, arquivos e atalhos de teclado",
      pontos: [
        "<b>Área de trabalho</b>, barra de tarefas, menu Iniciar, Explorador de Arquivos, Lixeira e Painel de Controle/Configurações. <b>Arquivo</b> é um conjunto de dados com nome e extensão. <b>Pasta</b> organiza arquivos. Um nome de arquivo não aceita \\ / : * ? \" < > |.",
        "<b>Excluir</b>: Delete envia para a <b>Lixeira</b> (recuperável); <b>Shift + Delete</b> exclui <b>permanentemente</b>, sem passar pela lixeira. Arquivos de pen drive e de rede, em geral, não vão para a lixeira.",
        "<b>Atalhos gerais</b>: Ctrl+C (copiar), Ctrl+X (recortar), Ctrl+V (colar), <b>Ctrl+Z</b> (desfazer), <b>Ctrl+Y</b> (refazer), Ctrl+A (selecionar tudo), Ctrl+F (localizar), Ctrl+P (imprimir), Ctrl+S (salvar), <b>F2</b> (renomear), <b>F5</b> (atualizar), <b>Alt+Tab</b> (alternar janelas), <b>Win+D</b> (mostrar a área de trabalho), Win+E (Explorador), Win+L (bloquear), Alt+F4 (fechar a janela).",
        "<b>Compactação</b>: reduz o tamanho e agrupa arquivos em .zip ou .rar. <b>Backup</b> é a cópia de segurança dos dados em outro local."
      ],
      cai: [
        "Shift + Delete não passa pela lixeira.",
        "Ctrl+Z desfaz e Ctrl+Y refaz.",
        "Backup ≠ compactação: backup é cópia de segurança."
      ],
      macete: "Delete vai à lixeira. Shift+Delete some de vez."
    },
    {
      id: "d8b3", min: 7, cod: "1.3 (editor de texto e planilha)",
      titulo: "Editor de texto e planilha eletrônica",
      pontos: [
        "<b>Editor de texto</b> (Word/Writer): formatação de fonte (Ctrl+N negrito no Word em português, Ctrl+I itálico, Ctrl+S sublinhado), parágrafo (alinhamento, recuo, espaçamento), marcadores, numeração, tabelas, cabeçalho e rodapé, quebra de página, revisão ortográfica (F7) e modo de exibição.",
        "<b>Planilha</b> (Excel/Calc): célula (coluna + linha, como B3), intervalo (A1:A10), fórmulas começam com <b>=</b>. <b>Funções</b>: SOMA, MÉDIA, MÁXIMO, MÍNIMO, CONT.NÚM (conta números), CONT.VALORES (conta preenchidas), <b>SE</b> (condição), <b>SOMASE</b>, <b>CONT.SE</b>, PROCV.",
        "<b>Referências</b>: <b>relativa</b> (A1) muda ao copiar; <b>absoluta</b> ($A$1) fica fixa; <b>mista</b> ($A1 ou A$1) fixa só a coluna ou a linha. <b>Operadores</b>: + − * / ^ e % (porcentagem). A ordem de cálculo é: parênteses, potência, multiplicação e divisão, adição e subtração.",
        "<b>Gráficos</b> (colunas, linhas, pizza), classificação (ordenar) e filtros fazem parte do conteúdo comum de prova."
      ],
      cai: [
        "$A$1 é referência absoluta e não muda ao copiar a fórmula.",
        "CONT.NÚM conta só números. CONT.VALORES conta células não vazias.",
        "Toda fórmula começa com sinal de igual."
      ],
      macete: "Cifrão trava a referência. = inicia fórmula."
    },
    {
      id: "d8b4", min: 7, cod: "1.3 (internet, e-mail, nuvem, redes)",
      titulo: "Internet, navegador, e-mail, nuvem e redes",
      pontos: [
        "<b>Internet</b> é a rede mundial de computadores. <b>Intranet</b> é uma rede interna de uma organização, que usa as tecnologias da internet. <b>Extranet</b> é a intranet aberta a usuários externos autorizados. <b>URL</b> é o endereço de uma página (https://...); <b>https</b> é a versão segura (criptografada).",
        "<b>Navegadores</b>: Chrome, Edge, Firefox. Recursos: favoritos, histórico, cookies, cache, downloads. <b>Atalhos</b>: Ctrl+T (nova aba), Ctrl+W (fechar aba), Ctrl+Shift+T (reabrir aba fechada), <b>Ctrl+Shift+N</b> (janela anônima no Chrome; no Edge, janela InPrivate), Ctrl+D (favoritar), Ctrl+H (histórico), Ctrl+J (downloads), F5 (atualizar). O modo anônimo não guarda histórico local, mas <b>não torna o usuário invisível</b> para o site ou para a rede.",
        "<b>E-mail</b>: campos Para, <b>Cc</b> (cópia, visível a todos) e <b>Cco</b> (cópia oculta, não aparece aos demais). Anexos, caixa de entrada, spam, lixeira. Protocolos: SMTP (envio), POP3 e IMAP (recebimento).",
        "<b>Nuvem</b> (cloud): armazenamento e serviços via internet (Google Drive, OneDrive); permite acesso de qualquer dispositivo e compartilhamento. <b>Redes</b>: LAN (local), MAN (metropolitana), WAN (extensa); Wi-Fi (sem fio); endereço IP identifica o dispositivo."
      ],
      cai: [
        "Cco oculta os destinatários. Cc mostra.",
        "Modo anônimo não esconde a navegação do provedor ou do site.",
        "Intranet é rede interna. Extranet é a intranet com acesso externo autorizado."
      ],
      macete: "Cco = oculto. Https = seguro. Anônimo apaga o rastro local, não o externo."
    },
    {
      id: "d8b5", min: 6, cod: "1.3 (segurança da informação)",
      titulo: "Segurança da informação",
      pontos: [
        "<b>Princípios</b>: <b>confidencialidade</b> (só quem tem acesso vê), <b>integridade</b> (o dado não foi alterado), <b>disponibilidade</b> (acessível quando necessário), autenticidade e não repúdio.",
        "<b>Malwares</b>: <b>vírus</b> (anexa-se a arquivos e precisa de execução), <b>worm</b> (se propaga sozinho pela rede), <b>trojan/cavalo de troia</b> (parece útil e abre brechas), <b>spyware</b> (espiona), <b>ransomware</b> (sequestra dados e pede resgate), <b>keylogger</b> (registra o que é digitado), <b>botnet</b> (rede de máquinas controladas).",
        "<b>Golpes</b>: <b>phishing</b> (mensagens falsas para roubar dados), engenharia social (manipulação de pessoas), pharming (desvia para site falso).",
        "<b>Proteções</b>: <b>antivírus</b>, <b>firewall</b> (filtra o tráfego de rede), atualizações, <b>backup</b>, senhas fortes e autenticação em dois fatores, desconfiar de links e anexos. <b>Criptografia</b> embaralha dados para que só quem tem a chave os leia."
      ],
      cai: [
        "Worm se espalha sozinho. Vírus precisa de um arquivo hospedeiro.",
        "Ransomware: sequestro de dados. Phishing: isca por mensagem.",
        "Firewall filtra tráfego e não substitui o antivírus."
      ],
      macete: "Firewall filtra a rede. Antivírus caça o código. Backup salva você."
    },
    {
      id: "d8b6", min: 6, cod: "Revisão final",
      titulo: "Revisão final e estratégia de prova",
      pontos: [
        "<b>Peso da prova</b>: 40 questões. Conhecimentos Específicos valem 20, os demais blocos valem 5 cada (Português, Raciocínio Lógico, Informática e Legislação). São 2,5 pontos por questão e é preciso 60% para ser aprovado.",
        "<b>Do dia 04/12 a 12/12</b> (dias livres): refaça os <b>quizzes</b> dos dias que mais errou, faça os <b>simulados por matéria</b> e uma das <b>provas anteriores</b> completas, cronometrada. Registre os erros e releia só essas partes da aula.",
        "<b>Na prova</b>: comece pela matéria em que você é mais forte, leia o comando da questão (CERTA/INCORRETA, EXCETO), marque as palavras absolutas e elimine alternativas. Não deixe questão em branco.",
        "<b>Lembrete</b>: confira no edital e no site da banca (FAFIPA) a data, o local e os documentos exigidos para a prova."
      ],
      cai: [
        "Específicos têm o maior peso: dê atenção a eles na revisão.",
        "Leia sempre o comando: 'está CORRETO', 'está INCORRETO' ou 'EXCETO'."
      ],
      macete: "Quiz, simulado, prova antiga: nessa ordem. Errou, releia só o ponto."
    }
  ],
  exercicios: [
    {
      id: "d8e1", titulo: "Atalhos de teclado",
      instr: "Relacione a ação ao atalho.",
      opcoes: ["Ctrl+C", "Ctrl+V", "Ctrl+X", "Ctrl+Z", "Ctrl+A"],
      itens: [
        { t: "Copiar", c: 0, e: "Ctrl+C copia o item selecionado." },
        { t: "Colar", c: 1, e: "Ctrl+V cola o conteúdo copiado ou recortado." },
        { t: "Recortar", c: 2, e: "Ctrl+X recorta, removendo da origem." },
        { t: "Desfazer a última ação", c: 3, e: "Ctrl+Z desfaz. Ctrl+Y refaz." },
        { t: "Selecionar tudo", c: 4, e: "Ctrl+A seleciona todo o conteúdo." }
      ]
    },
    {
      id: "d8e2", titulo: "Funções de planilha",
      instr: "Considere A1 = 10, A2 = 20 e A3 = 30. Qual é o resultado?",
      opcoes: ["20", "30", "60", "10", "Erro"],
      itens: [
        { t: "=SOMA(A1:A3)", c: 2, e: "10 + 20 + 30 = 60." },
        { t: "=MÉDIA(A1:A3)", c: 0, e: "60 ÷ 3 = 20." },
        { t: "=MÁXIMO(A1:A3)", c: 1, e: "O maior valor é 30." },
        { t: "=MÍNIMO(A1:A3)", c: 3, e: "O menor valor é 10." },
        { t: "=SE(A1>A2;A1;A2)", c: 0, e: "A1 (10) não é maior que A2 (20), então o resultado é A2 = 20." }
      ]
    },
    {
      id: "d8e3", titulo: "Segurança: qual termo?",
      instr: "Relacione cada descrição ao termo.",
      opcoes: ["Vírus", "Phishing", "Ransomware", "Firewall", "Backup"],
      itens: [
        { t: "Mensagem falsa que tenta roubar dados do usuário.", c: 1, e: "Phishing é a isca por mensagem ou site falso." },
        { t: "Programa que sequestra os arquivos e pede resgate.", c: 2, e: "Ransomware criptografa ou bloqueia dados e cobra resgate." },
        { t: "Cópia de segurança dos dados em outro local.", c: 4, e: "Backup permite recuperar dados após perda ou ataque." },
        { t: "Filtra o tráfego da rede, bloqueando acessos não autorizados.", c: 3, e: "Firewall controla entrada e saída de tráfego." },
        { t: "Código malicioso que se anexa a arquivos e infecta o computador.", c: 0, e: "O vírus precisa de um hospedeiro e de execução." }
      ]
    }
  ],
  quiz: [
    {
      p: "No Windows, ao selecionar um arquivo do disco rígido e pressionar Shift + Delete, o arquivo será:",
      o: ["Movido para a Lixeira.", "Copiado para a área de transferência.", "Excluído permanentemente, sem passar pela Lixeira.", "Compactado.", "Renomeado."],
      c: 2,
      e: "Shift + Delete exclui definitivamente, sem enviar para a Lixeira. Normalmente aparece uma confirmação."
    },
    {
      p: "Em uma planilha, A1 = 10, A2 = 20 e A3 = 30. O resultado de =SOMA(A1:A3) é:",
      o: ["60", "30", "20", "10", "600"],
      c: 0,
      e: "A função SOMA adiciona o intervalo: 10 + 20 + 30 = 60."
    },
    {
      p: "Mensagens falsas que se passam por instituições para obter dados pessoais do usuário caracterizam:",
      o: ["Firewall.", "Backup.", "Criptografia.", "Phishing.", "Compactação."],
      c: 3,
      e: "Phishing é a fraude por mensagens ou sites falsos para roubar dados."
    },
    {
      p: "O atalho que desfaz a última ação em editores de texto e no Windows é:",
      o: ["Ctrl + Y.", "Ctrl + Z.", "Ctrl + X.", "Ctrl + P.", "Ctrl + A."],
      c: 1,
      e: "Ctrl + Z desfaz e Ctrl + Y refaz."
    },
    {
      p: "Em planilhas, a referência que permanece fixa ao copiar a fórmula para outras células é:",
      o: ["A1.", "A$1 em todos os casos.", "$A1 em todos os casos.", "=A1.", "$A$1."],
      c: 4,
      e: "$A$1 é referência absoluta: trava coluna e linha. As referências mistas travam só uma parte."
    },
    {
      p: "A função principal de um firewall é:",
      o: ["Fazer cópia de segurança dos arquivos.", "Compactar arquivos grandes.", "Filtrar o tráfego de rede, permitindo ou bloqueando conexões.", "Aumentar a velocidade da internet.", "Remover todos os vírus do computador."],
      c: 2,
      e: "Firewall controla o tráfego de entrada e saída. Não substitui o antivírus."
    },
    {
      p: "Ao enviar um e-mail, os endereços inseridos no campo Cco:",
      o: ["Aparecem para todos os destinatários.", "Recebem a mensagem sem responder.", "Não recebem a mensagem.", "Ficam ocultos aos demais destinatários.", "São tratados como spam."],
      c: 3,
      e: "Cco (cópia oculta) esconde esses destinatários dos outros. O Cc, ao contrário, mostra."
    },
    {
      p: "A memória que perde seu conteúdo quando o computador é desligado é a:",
      o: ["ROM.", "RAM.", "SSD.", "HD.", "Pen drive."],
      c: 1,
      e: "A RAM é volátil. ROM, SSD, HD e pen drive guardam os dados sem energia."
    }
  ],
  gloss: [
    { t: "Hardware", d: "Parte física do computador (processador, memória, disco, periféricos).", a: "Informática" },
    { t: "Software", d: "Parte lógica: programas e sistemas operacionais.", a: "Informática" },
    { t: "Memória RAM", d: "Memória volátil que guarda o que está em uso. Perde o conteúdo ao desligar.", a: "Informática" },
    { t: "Extensão de arquivo", d: "Parte final do nome (.docx, .xlsx, .pdf) que indica o tipo do arquivo.", a: "Informática" },
    { t: "Referência absoluta", d: "Referência de planilha com cifrão ($A$1) que não muda ao copiar a fórmula.", a: "Informática" },
    { t: "Intranet", d: "Rede interna de uma organização que usa as tecnologias da internet.", a: "Informática" },
    { t: "Cco", d: "Campo de e-mail de cópia oculta: os destinatários não aparecem aos demais.", a: "Informática" },
    { t: "Nuvem", d: "Armazenamento e serviços acessados pela internet.", a: "Informática" },
    { t: "Phishing", d: "Golpe por mensagem ou site falso para obter dados da vítima.", a: "Informática" },
    { t: "Ransomware", d: "Malware que sequestra os dados e exige resgate.", a: "Informática" },
    { t: "Firewall", d: "Sistema que filtra o tráfego de rede e bloqueia acessos indevidos.", a: "Informática" },
    { t: "Backup", d: "Cópia de segurança dos dados em outro local.", a: "Informática" }
  ]
});

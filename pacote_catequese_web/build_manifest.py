import json

articles = []

# 1 - Introdução ao Catecismo
articles.append({
    "order": 1,
    "title": "Introdução ao Catecismo",
    "slug": "introducao-catecismo",
    "image_file": "01-catecismo-introducao.jpg",
    "image_alt": "Introdução ao estudo do catecismo",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "image_license": None,
    "page": 1,
    "conteudo": "O Catecismo da Igreja Católica é a exposição da fé católica, proposta com autoridade pelo Magistério da Igreja. É um instrumento de formação para todos os fiéis que desejam conhecer melhor a doutrina cristã.",
    "conteudo_complementar": "O Catecismo, promulgado por João Paulo II em 1992, é o resultado de mais de 50 anos de trabalho de 26 teólogos sob a orientação da Congregação para a Doutrina da Fé. Seu objetivo é apresentar a doutrina católica de forma organica e sistemática para a vida contemporânea. \"A Sagrada Escritura é a alma do Catecismo\", ensina o Papa Francisco, que o descreve como \"um texto de referência para a catequese e a formação cristã\". Hebreus 1:1-2: \"De antigamente falou Deus de muitas formas e de várias maneiras aos nossos pais pelos profetas; nestes últimos dias nos falou pelo Filho...\"."
})

# 2 - Graça e Sacramentos
articles.append({
    "order": 2,
    "title": "Graça e Sacramentos",
    "slug": "graca-sacramentos",
    "image_file": "02-graca-sacramentos.jpg",
    "image_alt": "Graça e sacramentos na vida cristã",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "image_license": None,
    "page": 1,
    "conteudo": "A graça é a ajuda gratuita e imerecida que Deus nos dá para responder à sua vocação. Os sacramentos são sinais eficientes da graça, instituídos por Cristo e confiados à Igreja, pela qual nos é dada a vida divina.",
    "conteudo_complementar": "A graça é manifestação do amor infinito de Deus pela humanidade. São Paulo declara em 2 Coríntios 12:9: \"Bastou-me a minha graça, porque o meu poder se aperfeiçoa na fraqueza\". Os sete sacramentos — Batismo, Crisma, Eucaristia, Penosanto, Unção dos Enfermos, Ordem e Matrimônio — são canais pelos quais esta graça flui para a vida do crente. Santo Agostinho ensina: \"A graça não substitui a natureza, mas a aperfeiçoa\". O Concílio Vaticano II reafirmou que \"os sacramentos não são mere símbolos, mas eficazes signos da graça santificante\"."
})

# 3 - Maternidade Espiritual de Maria
articles.append({
    "order": 3,
    "title": "Maternidade Espiritual de Maria",
    "slug": "maternidade-espiritual-maria",
    "image_file": "03-maternidade-espiritual-maria.jpg",
    "image_alt": "Maternidade espiritual de Maria",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "image_license": None,
    "page": 1,
    "conteudo": "Maria, como Mãe de Deus e Mãe da Igreja, exerce uma maternidade espiritual sobre todos os cristãos, cooperando com o amor materno para o nascimento e o crescimento da vida divina nas almas.",
    "conteudo_complementar": "Lucas 1:43: \"Mas por que me é concedido que a mãe de meu Senhor venha até mim?\" Maria como Mãe espiritual de todos os crentes. São João Crisóstomo: \"Maria é Mãe de Cristo, e também Cabeça do Corpo, que é a Igreja\". A maternidade espiritual de Maria se estende a todos os batizados, pois ela é a mãe de todos aqueles que vivem em Cristo."
})

# 4 - Intercessão de Maria
articles.append({
    "order": 4,
    "title": "Intercessão de Maria",
    "slug": "intercessao-maria",
    "image_file": "04-intercessao-maria.jpg",
    "image_alt": "Intercessão de Maria junto a Deus",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "image_license": None,
    "page": 1,
    "conteudo": "Maria intercede por nós junto a Deus, apresentando nossas súplicas ao seu Filho. Sua intercessão não substitui a mediação única de Cristo, mas seune a ela em comunhão.",
    "conteudo_complementar": "João 2:5: \"Fazei tudo o que ele vos disser\". Intercessão de Maria que não substitui Cristo, mas une a Ele. 1 Timóteo 2:5: \"Porém há um só mediador entre Deus e os homens, Cristo Jesus, homem\". Santo Afonso de Ligório ensina: \"Recorramos a Maria, mas não a substituamos Cristo, que é o único Mediador\"."
})

# 5 - Cooperação de Maria na Redenção
articles.append({
    "order": 5,
    "title": "Cooperação de Maria na Redenção",
    "slug": "cooperacao-maria-redencao",
    "image_file": "05-cooperacao-maria-redencao.jpg",
    "image_alt": "Papel de Maria na obra da redenção",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 1,
    "conteudo": "Maria cooperou livremente com a obra da redenção, desde o seu \"sim\" na Anunciação até o pé da Cruz, unindo-se ao sacrifício de seu Filho.",
    "conteudo_complementar": "Lucas 1:38: \"Eis aqui a serva do Senhor; seja-me segundo a vossa palavra\". Maria cooperou livremente com a obra da redenção. São João Paulo II: \"Maria, pela sua obediência, tornou-se causa de salvação para ela mesma e para toda a humanidade\". Lc 1:38: A fé de Maria como modelo para todos os cristãos que cooperam com a graça de Deus."
})

# 6 - Maria Medianeira Universal
articles.append({
    "order": 6,
    "title": "Maria Medianeira Universal",
    "slug": "maria-medianeira-universal",
    "image_file": "06-maria-medianeira-universal.jpg",
    "image_alt": "Maria como medianeira universal",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 1,
    "conteudo": "Maria é invocada na Igreja como Medianeira, pois seus filhos a recorrem como à Mãe que os conduz a seu Filho. Toda mediação de Maria está subordinada à de Cristo.",
    "conteudo_complementar": "1 Timóteo 2:5: \"Porém há um só mediador entre Deus e os homens, Cristo Jesus, homem\". Maria é medianeira subordinada a Cristo. São Luis de Monfort: \"Verdadeiramente Maria nos conduz a Jesus, como o caminho conduz ao tesouro\". Toda mediação mariana deriva e pontifica apenas na mediação única de Cristo."
})

# 7 - Maria Medianeira entre Deus e os Homens
articles.append({
    "order": 7,
    "title": "Maria Medianeira entre Deus e os Homens",
    "slug": "maria-medianeira-entre-deus-homens",
    "image_file": "07-maria-medianeira-entre-deus-homens.jpg",
    "image_alt": "Maria medianeira entre Deus e os homens",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 1,
    "conteudo": "Entre Deus e os homens, Maria está presente como Mãe e Intercessora, nunca como rival ou substituta do único Mediador, que é Cristo.",
    "conteudo_complementar": "Hebreus 8:6: \"Mas agora obteve ele um ministério tão excelente, quanto mais é ele mediador de um melhor aliança, porque foi estabelecida sobre melhores promessas\". Maria: Mãe e Intercessora, nunca rival de Cristo. Concílio de Éfeso (431 d.C.) definiu Maria como Theotokos.São João Damasceno: \"Maria cooperou com o amor de Cristo na redenção da humanidade, mas sempre em subordenação à sua única mediação\"."
})

# 8 - Indulgências
articles.append({
    "order": 8,
    "title": "Indulgências",
    "slug": "indulgencias",
    "image_file": "08-indulgencias.jpg",
    "image_alt": "Indulgências concedidas aos que ensinam o catecismo",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 1,
    "conteudo": "A indulgência é a remissão diante de Deus da pena temporal pelos pecados, já perdoados quanto à culpa, que o fiel obtém sob certas condições mediante a ação da Igreja.",
    "conteudo_complementar": "Romanos 6:23: \"Porque o salário do pecado é a morte, mas o dom gratuito de Deus é a vida eterna em Cristo Jesus\". Indulgência: remissão da pena temporal. Catecimo 1471: \"As indulgências são a aplicação dos méritos de Cristo e da Igreja\". Papa Bento XVI: \"As indulgências expressam a comunhão dos santos, a solidariedade espiritual entre os fiéis vivos e os mortos em Deus\"."
})

# 9 - Pequeno Manual do Catolico
articles.append({
    "order": 9,
    "title": "Pequeno Manual do Católico",
    "slug": "pequeno-manual-catolico",
    "image_file": "09-pequeno-manual-catolico.jpg",
    "image_alt": "Pequeno manual com ensinamentos essenciais",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 1,
    "conteudo": "Resumo dos ensinamentos essenciais da fé católica para o dia a dia: os mandamentos, os sacramentos, as virtudes e os meios de salvação.",
    "conteudo_complementar": "2 Timóteo 3:16-17: \"Toda Escritura é inspirada por Deus e útil para ensinar, repreender, corrigir e instruir em justiça\". Manual prático para formação cristã. Vaticano II: \"A catequese deve estar fundamentada na Palavra de Deus\". Santo Tomás de Aquino: \"A fé busca entender\"."
})

# 10 - Membros da Igreja
articles.append({
    "order": 10,
    "title": "Membros da Igreja",
    "slug": "membros-igreja",
    "image_file": "10-membros-igreja.jpg",
    "image_alt": "Membros da Igreja e sua comunhão na fé",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 1,
    "conteudo": "Os membros da Igreja são todos os batizados, unidos na comunhão da fé, dos sacramentos e do governo, constituindo o Corpo de Cristo.",
    "conteudo_complementar": "1 Coríntios 12:12-13: \"Como o corpo é um, mas tem muitos membros, assim também é Cristo\". Efésios 4:4-6: \"Um corpo e um Espírito... um só Senhor, uma só fé, um só batismo, um só Deus e Pai de todos\". Concílio Vaticano II: \"A Igreja é o povo de Deus\".São Cipriano: \"Ninguém pode ter a Deus por Pai, se não tem a Igreja por mãe\"."
})

# 11 - Eutanásia
articles.append({
    "order": 11,
    "title": "Eutanásia",
    "slug": "eutanasia",
    "image_file": "11-eutanasia.jpg",
    "image_alt": "Visão da Igreja sobre a eutanásia",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 1,
    "conteudo": "A eutanásia é um ato ou omissão que, por ação ou por omissão, causa a morte para eliminar a dor. A Igreja ensina que é moralmente inaceitável, pois só Deus é o senhor da vida.",
    "conteudo_complementar": "Êxodo 20:13: \"Não matarás\". quinto mandamento. João 10:10: \"Eu vim para que tenham vida, e a tenham em abundância\". A Igreja protege a vida desde a concepção até a morte natural. Papa Francisco: \"A vida santa desde o seu início até o seu fim natural deve ser sempre defendida\". Catecismo 2277: \"A eutanásia é uma morte injustificada\"."
})

# 12 - A Oração
articles.append({
    "order": 12,
    "title": "A Oração",
    "slug": "a-oracao",
    "image_file": "12-oracao.jpg",
    "image_alt": "O que é a oração e o que pedir a Deus",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 1,
    "conteudo": "A oração é a elevação da mente a Deus ou o pedido de bens convenientes a Ele. É a relação viva dos filhos de Deus com seu Pai, com seu Filho Jesus Cristo e com o Espírito Santo.",
    "conteudo_complementar": "Filipenses 4:6: \"Não se preocupem com nada, mas em tudo, pelas súplicas e orações, com ações de graça, apresentem os seus pedidos a Deus\". 1 Tessalonicenses 5:16-18: \"Alegrar-vos sempre. Orai sem cessar. Em tudo dai graças\".Catecismo 2559: \"A oração é a vida do novo coração\".Santo Teresa de Ávila: \"A oração é tratar de amizade, estar muitas vezes estando só com quem nos amamos\"."
})

# 13 - Conselhos do Papa Pio XII aos Jovens
articles.append({
    "order": 13,
    "title": "Conselhos do Papa Pio XII aos Jovens",
    "slug": "conselhos-pio-xii-jovens",
    "image_file": "13-conselhos-pio-xii-jovens.jpg",
    "image_alt": "Conselhos do Papa Pio XII dirigidos aos jovens",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 2,
    "conteudo": "Conselhos do Papa Pio XII dirigidos aos jovens, sobre a formação cristã, a pureza, o estudo, o trabalho e a responsabilidade na vida em sociedade.",
    "conteudo_complementar": "Pio XII, encíclica \"Adolescens Aet\" (1948): \"Os jovens são o futuro da Igreja e da sociedade\". Conselhos atemporais para formação da caráter. Santo Tomás de Aquino sobre estudo: \"O estudo disciplinado desenvolv a razão\". João Bosco: \"Ser jovem é ter o futuro na mão\". juventude vive os valores do Evangelho."
})

# 14 - Santificação dos Dias Santos
articles.append({
    "order": 14,
    "title": "Santificação dos Dias Santos",
    "slug": "santificacao-dias-santos",
    "image_file": "14-dias-santos.jpg",
    "image_alt": "Como santificar os dias santos conforme a lei de Deus",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 2,
    "conteudo": "Santificar os dias santos significa participar da Santa Missa, abster-se de trabalhos servis e dedicar o tempo à oração, à família e às obras de caridade.",
    "conteudo_complementar": "Êxodo 20:8-11: Lembra-te do dia do sábado, para o santificar. Catecismo 2184: \"O domingo é o dia Pascal da nova lei\". Papa João Paulo II: \"O Domingo, o dia do Senhor, deve ser observado como dia de ressurreição e alegria\".Isaias 58:13-14: \"Se retirares do meio de ti o jugo, o levantar da mão finger o dedo e falar coisas vanas, e te deleitares no sábado, então serás feliz no Senhor\"."
})

# 15 - Primeira Comunhão
articles.append({
    "order": 15,
    "title": "Primeira Comunhão",
    "slug": "primeira-comunhao",
    "image_file": "15-primeira-comunhao.jpg",
    "image_alt": "Preparação para a primeira comunhão",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 2,
    "conteudo": "Preparação das crianças para receberem pela primeira vez o Corpo de Cristo na Eucaristia, após catequese adequada e confissão sacramental.",
    "conteudo_complementar": "1 Coríntios 11:23-26: Instituição da Eucaristia. Catecismo 1322: \"A Eucaristia é fonte e cume da vida cristã\". Papa Bento XVI: \"A Eucaristia é o coração da Igreja\".Preparação: Catecismo 1457 - \"A primeira comunhão geralmente aos 7-8 anos\"."
})

# 16 - Catecismo do Matrimônio — Apêndice: Os Impedimentos
articles.append({
    "order": 16,
    "title": "Catecismo do Matrimônio — Apêndice: Os Impedimentos",
    "slug": "catecismo-matrimonio-apendice-impedimentos",
    "image_file": "16-catecismo-do-matrimonio-apendice-os-impedimen.svg",
    "image_alt": "Impedimentos do casamento no catecismo do matrimônio",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 2,
    "conteudo": "Os impedimentos do matrimônio são circunstâncias que tornam o casamento inválido ou ilícito, conforme o direito canônico da Igreja.",
    "conteudo_complementar": "Canon 1093 do Código de Direito Canônico: \"Os impedimentos são causas que tornam o casamento ilícito ou inválido\". Catecimo 1625: \"A Igreja tem o dever de examinar os impedimentos antes do casamento\". Papa Francisco: \"O casamento não é um contrato, mas um pacto de vida\".Concílio de Trento: O matrimônio deve ser celebrado diante do sacerdote e duas testemunhas."
})

# 17 - Catecismo do Matrimônio — Parte 2, Capítulo 8
articles.append({
    "order": 17,
    "title": "Catecismo do Matrimônio — Parte 2, Capítulo 8",
    "slug": "catecismo-matrimonio-parte-2-capitulo-8",
    "image_file": "17-catecismo-do-matrimonio-parte-2-capitulo-8-ma.svg",
    "image_alt": "Capítulo 8 da Parte 2 do Catecismo do Matrimônio",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 2,
    "conteudo": "Ensinamentos sobre o sacramento do matrimônio, Parte 2, Capítulo 8 do Catecismo do Matrimônio.",
    "conteudo_complementar": "Catecismo 1627-1632: Ensinamentos do Capítulo 8 sobre a fecundidade e as virtudes matrimoniais. São João Crisóstomo: \"O casamento é escola de virtude\".Mal 2:14-15: \"O Senhor foi testemunha entre ti e a mulher da tua juventude\". Papa Francisco, Amoris Laetitia 137: \"Cada família discernirá, na oração, os caminhos que o Espírito Santo indica\"."
})

# 18 - Catecismo do Matrimônio — Parte 2, Capítulo 7
articles.append({
    "order": 18,
    "title": "Catecismo do Matrimônio — Parte 2, Capítulo 7",
    "slug": "catecismo-matrimonio-parte-2-capitulo-7",
    "image_file": "18-catecismo-do-matrimonio-parte-2-capitulo-7-de.svg",
    "image_alt": "Capítulo 7 da Parte 2 do Catecismo do Matrimônio",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 2,
    "conteudo": "Ensinamentos sobre o sacramento do matrimônio, Parte 2, Capítulo 7 do Catecismo do Matrimônio.",
    "conteudo_complementar": "Catecimo 1621-1626: Capítulo 7 sobre o consentimento e o propósito de fidelidade. 1 Coríntios 7:2-5: Sobre o dever conjugal. São João Paulo II, Audiência Geral 1980: \"O consentimento é o coração do sacramento matrimonial\".Papa Francisco: \"A indissolubilidade não é uma lei negativa, mas um caminho positivo de realização\"."
})

# 19 - Catecismo do Matrimônio — Parte 2, Capítulo 6
articles.append({
    "order": 19,
    "title": "Catecismo do Matrimônio — Parte 2, Capítulo 6",
    "slug": "catecismo-matrimonio-parte-2-capitulo-6",
    "image_file": "19-catecismo-do-matrimonio-parte-2-capitulo-6-de.svg",
    "image_alt": "Capítulo 6 da Parte 2 do Catecismo do Matrimônio",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 2,
    "conteudo": "Ensinamentos sobre o sacramento do matrimônio, Parte 2, Capítulo 6 do Catecismo do Matrimônio.",
    "conteudo_complementar": "Catecismo 1615-1620: Capítulo 6 sobre a natureza do matrimônio. Gênesis 2:24: \"Por isso deixará o homem seu pai e sua mãe, e se unirá à sua mulher\".Catecismo 1601: \"O matrimônio entre batizados tem como fim a boa dos cônjuges e a procriação e educação dos filhos\".Santo Agostinho: \"O amor mútuo no matrimônio reflete o amor de Cristo pela Igreja\"."
})

# 20 - Catecismo do Matrimônio — Parte 2, Capítulo 5
articles.append({
    "order": 20,
    "title": "Catecismo do Matrimônio — Parte 2, Capítulo 5",
    "slug": "catecismo-matrimonio-parte-2-capitulo-5",
    "image_file": "20-catecismo-do-matrimonio-parte-2-capitulo-5-ce.svg",
    "image_alt": "Capítulo 5 da Parte 2 do Catecismo do Matrimônio",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 2,
    "conteudo": "Ensinamentos sobre o sacramento do matrimônio, Parte 2, Capítulo 5 do Catecismo do Matrimônio.",
    "conteudo_complementar": "Catecismo 1605-1614: Capítulo 5 sobre o consentimento matrimonial. Efésios 5:25-33: O modelo de Cristo e da Igreja. Catecismo 1631: \"A fecundidade é um dos bens do matrimônio\".Papa João Paulo II, Familiaris Consortio 14: \"A família cristã é uma comunidade de vida e amor\"."
})

# 21 - Catecismo do Matrimônio — Parte 2, Capítulo 4
articles.append({
    "order": 21,
    "title": "Catecismo do Matrimônio — Parte 2, Capítulo 4",
    "slug": "catecismo-matrimonio-parte-2-capitulo-4",
    "image_file": "21-catecismo-do-matrimonio-parte-2-capitulo-4-da.svg",
    "image_alt": "Capítulo 4 da Parte 2 do Catecismo do Matrimônio",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 2,
    "conteudo": "Ensinamentos sobre o sacramento do matrimônio, Parte 2, Capítulo 4 do Catecismo do Matrimônio.",
    "conteudo_complementar": "Catecismo 1593-1604: Capítulo 4 sobre o consentimento e a indissolubilidade. Mateus 19:6: \"Não sejam, pois, mais dois em um só corpo\".Catecismo 1625: \"A Igreja tem o dever de examinar os impedimentos antes do casamento\".Santo Agostinho: \"O matrimônio criado por Deus não pode ser dissolvido\"."
})

# 22 - Catecismo do Matrimônio — Parte 2, Capítulo 3
articles.append({
    "order": 22,
    "title": "Catecismo do Matrimônio — Parte 2, Capítulo 3",
    "slug": "catecismo-matrimonio-parte-2-capitulo-3",
    "image_file": "22-catecismo-do-matrimonio-parte-2-capitulo-3-e-.svg",
    "image_alt": "Capítulo 3 da Parte 2 do Catecismo do Matrimônio",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 2,
    "conteudo": "Ensinamentos sobre o sacramento do matrimônio, Parte 2, Capítulo 3 do Catecismo do Matrimônio.",
    "conteudo_complementar": "Catecismo 1587-1592: Capítulo 3 sobre a natureza do matrimônio como aliança. Gênesis 2:18: \"Não é bom que o homem esteja só\".Hebreus 13:4: \"Honrado seja entre todos o matrimônio\".Catecismo 1601: \"O matrimônio tem como fim a procriação e educação dos filhos\".São Tomás de Aquino: \"O matrimônio é um pacto de vida inteira entre marido e mulher\"."
})

# 23 - Catecismo do Matrimônio — Parte 2, Capítulo 2
articles.append({
    "order": 23,
    "title": "Catecismo do Matrimônio — Parte 2, Capítulo 2",
    "slug": "catecismo-matrimonio-parte-2-capitulo-2",
    "image_file": "23-catecismo-do-matrimonio-parte-2-capitulo-2-es.svg",
    "image_alt": "Capítulo 2 da Parte 2 do Catecismo do Matrimônio",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 2,
    "conteudo": "Ensinamentos sobre o sacramento do matrimônio, Parte 2, Capítulo 2 do Catecismo do Matrimônio.",
    "conteudo_complementar": "Catecismo 1578-1586: Capítulo 2 sobre o matrimônio como sacramento. Cristo e o Matrimônio: Efésios 5:21-33. Catecismo 1601: \"O matrimônio entre batizados tem como fim a boa dos cônjuges\".São João Crisóstomo: \"Não há coisa mais útil para a salvação do que o bom exemplo de um esposo piedoso\"."
})

# 24 - Catecismo do Matrimônio — Capítulo 1, Parte 2
articles.append({
    "order": 24,
    "title": "Catecismo do Matrimônio — Capítulo 1, Parte 2",
    "slug": "catecismo-matrimonio-capitulo-1-parte-2",
    "image_file": "24-catecismo-do-matrimonio-capitulo-1-parte-2-ex.svg",
    "image_alt": "Capítulo 1, Parte 2 do Catecismo do Matrimônio",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 2,
    "conteudo": "Ensinamentos sobre o sacramento do matrimônio, Capítulo 1, Parte 2 do Catecismo do Matrimônio.",
    "conteudo_complementar": "Catecismo 1560-1577: Capítulo 1, Parte 2 sobre o consentimento matrimonial. Gênesis 2:24: \"Deixará o homem seu pai e sua mãe\".Matrimônio como vocação e sacramento. Papa Francisco: \"O amor conjugal reflete o mistério de Cristo e da Igreja\".Catecismo 1601: \"O matrimônio tem como fim a procriação e educação dos filhos\"."
})

# 25 - Comentário Apologético do Evangelho Dominical
articles.append({
    "order": 25,
    "title": "Comentário Apologético do Evangelho Dominical",
    "slug": "comentario-evangelho-dominical",
    "image_file": "25-comentario-apologetico-do-evangelho-dominical.svg",
    "image_alt": "Comentário apologético do Evangelho dominical",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 2,
    "conteudo": "Comentário apologético sobre o Evangelho dominical, explicando e defendendo os ensinamentos de Cristo.",
    "conteudo_complementar": "1 Pedro 3:15: \"Sede sempre preparados para responder a todo o que vos pedirem como motivo da esperança que há em vós\".2 Timóteo 3:16-17: \"Toda Escritura é inspirada por Deus\". Apologia: defender a fé com razão e caridade. Santo Tomás de Aquino: \"A razão é o melhor instrumento para defender a fé\".Papa João Paulo II: \"A fé não se opõe à razão, mas a supera\"."
})

# 26 - Catecismo do Matrimônio — Capítulo 8, A Fecundidade
articles.append({
    "order": 26,
    "title": "Catecismo do Matrimônio — Capítulo 8, A Fecundidade",
    "slug": "catecismo-matrimonio-capitulo-8-fecundidade",
    "image_file": "26-catecismo-do-matrimonio-capitulo-8-a-fecundid.svg",
    "image_alt": "Fecundidade no casamento e esterilidade voluntária",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 3,
    "conteudo": "A fecundidade no matrimônio é um dos bens do casamento. A esterilidade voluntária é contrária ao plano de Deus para a família.",
    "conteudo_complementar": "Gênesis 1:28: \"Frui e multipliquem-se\". Catecismo 1652: \"A fecundidade é um dos fins do matrimônio\". Papa Francisco, Amoris Laetitia 83: \"A fecundidade não se resume à procriação\".Catecismo 2373: \"A esterilidade voluntária é gravemente contraditória ao direito natural\".São João Paulo II: \"A fecundidade do matrimônio é um dom e uma responsabilidade\"."
})

# 27 - Catecismo do Matrimônio — Capítulo 7, O Divórcio
articles.append({
    "order": 27,
    "title": "Catecismo do Matrimônio — Capítulo 7, O Divórcio",
    "slug": "catecismo-matrimonio-capitulo-7-divorcio",
    "image_file": "27-catecismo-do-matrimonio-capitulo-7-o-divorcio.svg",
    "image_alt": "Visão da Igreja sobre o divórcio",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 3,
    "conteudo": "A Igreja ensina a indissolubilidade do matrimônio. O divórcio não dissolve o vínculo matrimonial válido contraído diante de Deus.",
    "conteudo_complementar": "Mateus 19:6-9: \"Portanto, já não são dois, mas um só corpo\". O que Deus uniu, nenhum humano separe. 1 Coríntios 7:10-11: Sobre o divórcio e a reconciliação. Catecismo 2382-2386: A indissolubilidade do matrimônio. Papa Francisco: \"O divórcio é um drama, mas a Igreja acompanha\". Concílio de Trento: O matrimônio consumado entre batizados é indissolúvel.Matrimônio indissolúvel: não pode ser dissolvido por qualquer poder humano."
})

# 28 - Indissolubilidade do Matrimônio
articles.append({
    "order": 28,
    "title": "Indissolubilidade do Matrimônio",
    "slug": "indissolubilidade-matrimonio",
    "image_file": "28-indissolubilidade-do-matrimonio.svg",
    "image_alt": "Indissolubilidade do sacramento do matrimônio",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 3,
    "conteudo": "O matrimônio ratificado e consumado entre batizados não pode ser dissolvido por nenhum poder humano, apenas pela morte de um dos cônjuges.",
    "conteudo_complementar": "Mateus 19:6: \"Não sejam, pois, mais dois em um só corpo\". O que Deus uniu, nenhum humano separe. 1 Coríntios 7:10-11: Sobre a permanência no matrimônio. Catecismo 2382-2386: A indissolubilidade é um dom de Cristo. Papa Bento XVI: \"O matrimônio é um sinal da fidelidade de Cristo pela Igreja\".Mar 10:9: \"O que Deus uniu, ninguém separe\". São João Crisóstomo: \"O matrimônio indissolúvel reflete a fidelidade de Cristo\"."
})

# 29 - A Coroa de Espinhos do Papa
articles.append({
    "order": 29,
    "title": "A Coroa de Espinhos do Papa",
    "slug": "coroa-espinhos-papa",
    "image_file": "29-a-coroa-de-espinhos-do-papa.svg",
    "image_alt": "Simbolismo da coroa de espinhos e do papado",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 3,
    "conteudo": "Simbolismo da coroa de espinhos e do papado, reflexão sobre o sofrimento de Cristo e a autoridade do sucessor de Pedro.",
    "conteudo_complementar": "Mateus 27:29: \"E, entrelaçando uma coroa de espinhos, colocaram-na sobre sua cabeça\". 1 Pedro 5:1: \"O ancião entre vós, apelo, sou companheiro do sofrimento de Cristo\". Papa Bento XVI: \"O papado é serviço, não poder\".Catecismo 881: \"O Papa, sucessor de Pedro, é o princípio e fundamento visível da unity entre os bispos\".Revelação 12:1: A mulher vestida de sol, símbolo da Igreja e do Papado."
})

# 30 - Catecismo do Matrimônio — Capítulo 5, A Unidade
articles.append({
    "order": 30,
    "title": "Catecismo do Matrimônio — Capítulo 5, A Unidade",
    "slug": "catecismo-matrimonio-capitulo-5-unidade",
    "image_file": "30-catecismo-do-matrimonio-capitulo-5-a-unidade-.svg",
    "image_alt": "Unidade do matrimônio",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 3,
    "conteudo": "A unidade do matrimônio significa que o casamento é entre um homem e uma mulher, na fidelidade mútua e exclusiva.",
    "conteudo_complementar": "Gênesis 2:24: \"Deixará o homem seu pai e sua mãe, e se unirá à sua mulher\". Efésios 5:31-32: \"Por isso deixará o homem seu pai e sua mãe, e se unirá à sua mulher\".Catecismo 1642-1643: \"A conjugalidade se caracteriza pelaunidade\".Papa Francisco: \"A fidelidade conjugal é um dom de Deus que se torna estrada\".Mateus 19:5-6: O homem deixará pai e mãe e se unirá à sua mulher."
})

# 31 - A Infalibilidade do Papa
articles.append({
    "order": 31,
    "title": "A Infalibilidade do Papa",
    "slug": "infalibilidade-papa",
    "image_file": "31-a-infalibilidade-do-papa.svg",
    "image_alt": "Infalibilidade papal no ensino da fé",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 3,
    "conteudo": "O Papa, quando fala ex cathedra sobre matéria de fé e costumes, é infalível por assistência do Espírito Santo.",
    "conteudo_complementar": "Mateus 16:18-19: \"E eu te digo: Tu és Pedro, e sobre esta pedra edificarei a minha Igreja\". Concílio Vaticano I (1869-1870): Definição dogmática da infalibilidade. Papa João Paulo II: \"A infalibilidade é um carisma que se exerce em comunhão com a Igreja\".Catecismo 889-892: Ensino oficial sobre infalibilidade papal. Lc 22:32: \"Mas eu orei por ti, para que a tua fé não falhe\"."
})

# 32 - Catecismo do Matrimônio — Capítulo 4, A União Livre
articles.append({
    "order": 32,
    "title": "Catecismo do Matrimônio — Capítulo 4, A União Livre",
    "slug": "catecismo-matrimonio-capitulo-4-uniao-livre",
    "image_file": "32-catecismo-do-matrimonio-capitulo-4-a-uniao-li.svg",
    "image_alt": "União livre à luz do sacramento do matrimônio",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 3,
    "conteudo": "A união livre, sem o vínculo matrimonial, é contrária ao plano de Deus para a família e à dignidade da pessoa humana.",
    "conteudo_complementar": "Hebreus 13:4: \"Honrado seja entre todos o matrimônio\". Catecismo 2337: \"A união livre é contrária ao projeto de Deus\".Papa Francisco: \"A união livre é um tipo de concubinato\".Gênesis 2:24: O projeto original de Deus é o matrimônio. Concílio Vaticano II: \"A liberdade conjugal deve ser exercida dentro do matrimônio\"."
})

# 33 - Catecismo do Matrimônio — Capítulo 3, A Cerimônia
articles.append({
    "order": 33,
    "title": "Catecismo do Matrimônio — Capítulo 3, A Cerimônia",
    "slug": "catecismo-matrimonio-capitulo-3-cerimonia",
    "image_file": "33-catecismo-do-matrimonio-capitulo-3-a-cerimoni.svg",
    "image_alt": "Cerimônia do matrimônio",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 3,
    "conteudo": "A cerimônia do matrimônio católico se realiza diante do sacerdote e de duas testemunhas, com o consentimento livre dos nubentes.",
    "conteudo_complementar": "Canon 1108 do Código de Direito Canônico: A celebração do matrimônio católico. Mateus 19:6: \"Portanto, já não são dois em um só corpo\". Catecismo 1630: Os consentimentos matrimoniais. Testemunhas: sinal de comunhão da comunidade. São João Paulo II: \"O matrimônio não é um contrato privado, mas um ato eclesial\".Rosa Mística: O matrimônio abençoado diante da comunidade."
})

# 34 - Tu És Pedro
articles.append({
    "order": 34,
    "title": "Tu És Pedro",
    "slug": "tu-es-pedro",
    "image_file": "34-tu-es-pedro.svg",
    "image_alt": "Significado de Tu é Pedro na fundação da Igreja",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 3,
    "conteudo": "\"Tu és Pedro, e sobre esta pedra edificarei a minha Igreja\" (Mt 16,18) — fundamento do papado e da autoridade de Pedro e seus sucessores.",
    "conteudo_complementar": "Mateus 16:18-19: \"E eu te digo: Tu és Pedro, e sobre esta pedra edificarei a minha Igreja\". Concílio Vaticano I (1869-1870): Definiu a infalibilidade papal e o primado de Pedro. Papa Bento XVI: \"O Petrinato como serviço de unidade\".Catecismo 881: \"O Papa, sucessor de Pedro, é o princípio e fundamento visível da unity entre os bispos\".Atos 2:39: \"A promessa é para vós e seus filhos\"."
})

# 35 - Catecismo do Matrimônio — Capítulo 2, O Matrimônio
articles.append({
    "order": 35,
    "title": "Catecismo do Matrimônio — Capítulo 2, O Matrimônio",
    "slug": "catecismo-matrimonio-capitulo-2-matrimonio",
    "image_file": "35-catecismo-do-matrimonio-capitulo-2-o-matrimon.svg",
    "image_alt": "Capítulo 2 do Catecismo do Matrimônio",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 3,
    "conteudo": "O matrimônio é um sacramento instituído por Cristo, sinal da união entre Cristo e a Igreja.",
    "conteudo_complementar": "Efésios 5:21-33: O modelo de Cristo e da Igreja. Catecismo 1601: \"O matrimônio tem como fim a procriação e educação dos filhos\".São João Crisóstomo: \"Não há coisa mais útil para a salvação do que o bom exemplo de um esposo piedoso\".Papa Francisco, Amoris Laetitia 65: \"O matrimônio é um caminho de santificação\".1 Coríntios 7:14: O cônjuge crente santifica o outro."
})

# 36 - Catecismo do Matrimônio — Capítulo 1, O Casamento
articles.append({
    "order": 36,
    "title": "Catecismo do Matrimônio — Capítulo 1, O Casamento",
    "slug": "catecismo-matrimonio-capitulo-1-casamento",
    "image_file": "36-catecismo-do-matrimonio-capitulo-1-o-casament.svg",
    "image_alt": "Capítulo 1 do Catecismo do Matrimônio",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 3,
    "conteudo": "O casamento católico é uma aliança entre um homem e uma mulher, ordenada para o bem dos cônjuges e a procriação e educação dos filhos.",
    "conteudo_complementar": "Gênesis 2:24: \"Deixará o homem seu pai e sua mãe, e se unirá à sua mulher\". Catecismo 1601: \"O matrimônio tem como fim a procriação e educação dos filhos\". Mal 2:14-15: \"Não sejamos infiéis à mulher da nossa mocidade\".Papa João Paulo II, Familiaris Consortio 18: \"O matrimônio é um pacto de vida\".1 Coríntios 7:2-5: Deveres conjugais. Catecismo 2332: O consentimento matrimonial."
})

# 37 - Pecados Contra o Oitavo Mandamento
articles.append({
    "order": 37,
    "title": "Quais São os Pecados Contra o Oitavo Mandamento",
    "slug": "pecados-contra-oitavo-mandamento",
    "image_file": "37-quais-sao-os-pecados-contra-o-oitavo-mandamen.svg",
    "image_alt": "Pecados contra o oitavo mandamento",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 3,
    "conteudo": "Pecados contra o oitavo mandamento (não dirás falso testemunho): mentira, detração, calúnia, julgamento temerário.",
    "conteudo_complementar": "Êxodo 20:16: \"Não falso testemunharás contra o próximo\". Catecismo 2477-2479: Pecados da linguagem. Provérbios 12:22: \"Lábios mentirosos são abominação ao Senhor\".Santo Agostinho: \"A mentira é filha do orgulho\".Papa Francisco: \"A língua é um fogo, um mundo de iniquidade (Tg 3:6)\".Detração: \"Falar do mal de quem não está presente\"."
})

# 38 - Pecados Contra o Sétimo Mandamento
articles.append({
    "order": 38,
    "title": "Quais São os Pecados Contra o Sétimo Mandamento",
    "slug": "pecados-contra-setimo-mandamento",
    "image_file": "38-quais-sao-os-pecados-contra-o-setimo-mandamen.svg",
    "image_alt": "Pecados contra o sétimo mandamento",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 4,
    "conteudo": "Pecados contra o sétimo mandamento (não furtarás): roubo, fraude, desonestidade, falta de justiça social.",
    "conteudo_complementar": "Êxodo 20:15: \"Não furtarás\". Catecismo 2401-2402: Pecados contra a propriedade. Levitico 19:11: \"Não furtarás, nem enganarás, nem mentirás uns aos outros\".Santo Tomás de Aquino: \"A injustiça contra o próximo é pecado contra Deus\".Papa Francisco: \"A injustiça social mata mais que a fome\".Justiça social: \"Compartilhar com os necessitados\"."
})

# 39 - Pecados Contra o Sexto Mandamento
articles.append({
    "order": 39,
    "title": "Quais São os Pecados Contra o Sexto Mandamento",
    "slug": "pecados-contra-sexto-mandamento",
    "image_file": "39-quais-sao-os-pecados-contra-o-sexto-mandament.svg",
    "image_alt": "Pecados contra o sexto mandamento",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 4,
    "conteudo": "Pecados contra o sexto mandamento (não cometerás adultério): impureza, adultério, fornicação, pornografia.",
    "conteudo_complementar": "Êxodo 20:14: \"Não cometerás adultério\". Catecismo 2330-2332: Pecados contra a castidade. Mateus 5:28: \"Todo olha a mulher para cobiçá-la, já adulterou já em seu coração\".Santo Agostinho: \"A castidade é a virtude que domina as concupiscências\".Papa Francisco: \"A pornografia é uma ferida na sociedade\".Pureza: \"Dom da santidade\"."
})

# 40 - Pecados Contra o Quinto Mandamento
articles.append({
    "order": 40,
    "title": "Quais São os Pecados Contra o Quinto Mandamento",
    "slug": "pecados-contra-quinto-mandamento",
    "image_file": "40-quais-sao-os-pecados-contra-o-quinto-mandamen.svg",
    "image_alt": "Pecados contra o quinto mandamento",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 4,
    "conteudo": "Pecados contra o quinto mandamento (não matarás): homicídio, aborto, eutanásia, ódio, vingança.",
    "conteudo_complementar": "Êxodo 20:13: \"Não matarás\". Catecismo 2268-2269: Pecados contra a vida humana. Salmo 139:13-14: \"Pois tu formaste as minhas entranhas... maravilhosas são tuas obras\".Papa Francisco: \"A vida é um dom que Deus nos confiou\".Catecismo 2271: \"A eutanásia é uma morte injustificada\".Odiar: \"Odiar o irmão é assassino\". 1 João 3:15."
})

# 41 - Pecados Contra o Quarto Mandamento
articles.append({
    "order": 41,
    "title": "Quais São os Pecados Contra o Quarto Mandamento",
    "slug": "pecados-contra-quarto-mandamento",
    "image_file": "41-quais-sao-os-pecados-contra-o-quarto-mandamen.svg",
    "image_alt": "Pecados contra o quarto mandamento",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 4,
    "conteudo": "Pecados contra o quarto mandamento (honrar pai e mãe): desobediência, falta de respeito, abandono dos pais.",
    "conteudo_complementar": "Êxodo 20:12: \"Honrarás pai e mãe\". Catecismo 2197-2199: O quarto mandamento. Efésios 6:1-3: \"Filhos, obedeçai... Honra teu pai e tua mãe\". Provérbios 23:22: \"Ouvi teu pai, que te gerou, e não desprezes tua mãe que te gerou\".Santo Agostinho: \"A virtude da obediência começa em casa\".Papa Francisco: \"Cuidar dos avós é um mandamento\".Velhice: \"Respeito e cuidado com os idosos\"."
})

# 42 - Pecados Contra o Terceiro Mandamento
articles.append({
    "order": 42,
    "title": "Quais São os Pecados Contra o Terceiro Mandamento",
    "slug": "pecados-contra-terceiro-mandamento",
    "image_file": "42-quais-sao-os-pecados-contra-o-terceiro-mandam.svg",
    "image_alt": "Pecados contra o terceiro mandamento",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 4,
    "conteudo": "Pecados contra o terceiro mandamento (santificar o domingo): faltar à missa, trabalho servil desnecessário, profanação do dia santo.",
    "conteudo_complementar": "Êxodo 20:8-11: Lembra-te do dia do sábado, para o santificar. Catecismo 2181-2182: O terceiro mandamento. Isaías 58:13: \"Se retirarem o jugo... encontrarás tua alegria no Senhor\".Papa João Paulo II: \"O Domingo, dia do Senhor, deve ser santificado\".Trabalho servil: \"Necessário descanso espiritual\".Catecismo 2192: \"O domingo é o dia Pascal da nova lei\"."
})

# 43 - Pecados Contra o Segundo Mandamento
articles.append({
    "order": 43,
    "title": "Quais São os Pecados Contra o Segundo Mandamento",
    "slug": "pecados-contra-segundo-mandamento",
    "image_file": "43-quais-sao-os-pecados-contra-o-segundo-mandame.svg",
    "image_alt": "Pecados contra o segundo mandamento",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 4,
    "conteudo": "Pecados contra o segundo mandamento (não tomar o nome de Deus em vão): blasfêmia, perjúrio, maldições, juramentos falsos.",
    "conteudo_complementar": "Êxodo 20:7: \"Não tomarás o nome do Senhor teu Deus em vão\". Catecismo 2150-2151: O segundo mandamento. Tiago 5:12: \"Antes, sobretudo, meus irmãos, não jureis nem por céu, nem por terra\".Santo Tomás de Aquino: \"O juramento falso é pecado contra a verdade\".Papa Francisco: \"A blasfêmia profana a santidade de Deus\".Juramento falso: \"Não prestar falso testemunho\"."
})

# 44 - Quem Quer Salvar a Alma
articles.append({
    "order": 44,
    "title": "Quem Quer Salvar a Sua Alma Deve Saber a Doutrina",
    "slug": "salvar-alma-doutrina",
    "image_file": "44-quem-quer-salvar-a-sua-alma-deve-saber-a-dout.svg",
    "image_alt": "Necessidade de conhecer a doutrina para salvar a alma",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 4,
    "conteudo": "É necessário conhecer a doutrina cristã e os mandamentos de Deus para salvar a alma. O desconhecimento da fé coloca em risco a salvação eterna.",
    "conteudo_complementar": "Hosea 4:6: \"Meu povo se destruiu, por falta de conhecimento\". Catecismo 14-18: A catequese é necessária para a salvação. Concilio Tridente: \"Nenhum fiel pode ser dispensado do conhecimento da doutrina\".Papa Francisco: \"A fé se cresce na comunidade\".Santo Agostinho: \"Credo ut intelligam\".João 17:3: \"E esta é a vida eterna: que conheçam a Ti, o único Deus verdadeiro\"."
})

# 45 - A Religião
articles.append({
    "order": 45,
    "title": "A Religião",
    "slug": "a-religiao",
    "image_file": "45-a-religiao.svg",
    "image_alt": "O que é a religião e sua importância",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 4,
    "conteudo": "A religião é a virtude pela qual rendemos a Deus o culto devido, reconhecendo-O como nosso Criador, Senhor e fim último.",
    "conteudo_complementar": "Hebreus 11:6: \"Sem fé é impossível agradar a Deus\". Catecismo 2086-2089: A religião como virtude theologal. São Tomás de Aquino: \"A religião dirige a virtude ao objeto próprio, que é Deus\".Papa Francisco: \"A religião não é só externa, mas do coração\".Salmo 29:2: \"Rendam ao Senhor a glória devida ao seu nome. Adorem ao Senhor na beleza da santidade\"."
})

# 46 - Inferno
articles.append({
    "order": 46,
    "title": "Inferno",
    "slug": "inferno",
    "image_file": "46-inferno-para-sempre-separados-de-deus.svg",
    "image_alt": "O inferno como separação eterna de Deus",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 4,
    "conteudo": "O inferno é a separação eterna de Deus, estado de exclusão definitiva da comunhão com Deus e com os santos, por livre opção do pecador não arrependido.",
    "conteudo_complementar": "Mateus 25:41: \"Afastem-se de mim, amaldiçoados, para o fogo eterno preparado para o diabo e seus anjos\". Catecismo 1033-1037: O inferno. 2 Tessalonicenses 1:9: \"Serão castigados com a destruição eterna, longe da presença do Senhor\".Papa Bento XVI: \"O inferno não é castigo de Deus, mas a consequência livre da escolha humana\".Santo Tomás de Aquino: \"O pecado mortal, se não perdoado, conduz ao inferno\". livre escolha. João 3:16: \"Deus amou o mundo de tal maneira que deu seu Filho unigênito\"."
})

# 47 - Catecismo de São Pio X — Da Doutrina Cristã
articles.append({
    "order": 47,
    "title": "Catecismo de São Pio X — Da Doutrina Cristã",
    "slug": "catecismo-sao-pio-x-doutrina-crista",
    "image_file": "47-da-doutrina-crista-catecismo-de-sao-pio-x.svg",
    "image_alt": "Ensinamentos do Catecismo de São Pio X",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 4,
    "conteudo": "Ensinamentos do Catecismo de São Pio X sobre a doutrina cristã, resumido em perguntas e respostas para a formação dos fiéis.",
    "conteudo_complementar": "Catecismo São Pio X: 514 perguntas e respostas para catequese. 1 Pedro 3:15: \"Sede sempre preparados para responder\". Concílio de Trento: A necessidade da catequese obrigatória. São João Paulo II: \"Catequese para a vida cristã\". Catecismo Vaticano II: \"A catequese é momento essencial da evangelização\".Dom Pedro Casaldáliga: \"Catequese não é apenas informar, transformar\"."
})

# 48 - Necessidade do Conhecimento da Religião
articles.append({
    "order": 48,
    "title": "Necessidade do Conhecimento da Religião",
    "slug": "necessidade-conhecimento-religiao",
    "image_file": "48-necessidade-do-conhecimento-da-religiao.svg",
    "image_alt": "Necessidade do conhecimento da religião para o cristão",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 4,
    "conteudo": "O conhecimento da religião é necessário para a vida cristã, pois sem ele não se pode amar a Deus de verdade nem cumprir sua vontade.",
    "conteudo_complementar": "Hosea 4:6: \"Meu povo se destruiu, por falta de conhecimento\". Catecismo 14-18: A catequese é necessária para a salvação. 2 Timóteo 3:14-15: \"Desde menino sabes as sagradas Escrituras, capazes de te tornar sábio para a salvação mediante a fé em Cristo Jesus\".Papa Francisco: \"A fé se cresce na comunidade\".Santo Agostinho: \"Credo ut intelligam\" (Creio para entender).João 17:3: \"E esta é a vida eterna: que conheçam a Ti, o único Deus verdadeiro\"."
})

# 49 - O Que é a Fé
articles.append({
    "order": 49,
    "title": "O Que é a Fé",
    "slug": "o-que-e-a-fe",
    "image_file": "49-o-que-e-a-fe.svg",
    "image_alt": "O que é a fé e seu papel na vida do cristão",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 4,
    "conteudo": "A fé é a virtude sobrenatural pela qual acreditamos em Deus e em tudo o que Ele revelou e propõe através da Igreja.",
    "conteudo_complementar": "Hebreus 11:1: \"A fé é a certeza do que se espera, a convicção do que não se vê\". Catecismo 1814-1816: A fé como virtude theologal. São Tiago 2:17: \"Assim também, a fé, se não tiver obras, está morta por si mesma\".Papa Francisco: \"A fé não se pode guardar para si mesma\".Lc 17:5-6: \"Aumentai a nossa fé\".Efésios 2:8: \"Porque pela graça sois salvos, por meio da fé\"."
})

# 50 - Catecismo de São Pio X — Da Ave-Maria
articles.append({
    "order": 50,
    "title": "Catecismo de São Pio X — Da Ave-Maria",
    "slug": "catecismo-sao-pio-x-ave-maria",
    "image_file": "50-catecismo-de-sao-pio-x-da-ave-maria.svg",
    "image_alt": "Catecismo de São Pio X sobre a Ave-Maria",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 4,
    "conteudo": "O Catecismo de São Pio X sobre a Ave-Maria, oração que saúda a Mãe de Deus e pede sua intercessão.",
    "conteudo_complementar": "Ave Maria: Combinação de anjo Gabriel (Lc 1:28) e Isabel (Lc 1:42). Catecismo São Pio X: 72 perguntas sobre a Ave-Maria. Lucas 1:31: \"Eis aqui, ó escrava do Senhor\". Santo Agostinho: \"Ave Maria cheia de graça\".Papa João Paulo II: \"A Ave-Maria é o hino da Igreja a Maria\".Revelação 12:1: A mulher vestida de sol."
})

# 51 - Pequeno Catecismo do Namoro
articles.append({
    "order": 51,
    "title": "Pequeno Catecismo do Namoro",
    "slug": "pequeno-catecismo-namoro",
    "image_file": "51-pequeno-catecismo-do-namoro.svg",
    "image_alt": "Catecismo sobre o namoro cristão",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 4,
    "conteudo": "Pequeno catecismo sobre o namoro cristão, seus propósitos, limites e a preparação para o matrimônio.",
    "conteudo_complementar": "1 Coríntios 6:18: \"Fugi da imoralidade sexual\". Catecismo São Pio X: Sobre pureza e virtudes. Papa Francisco: \"O namoro tem como objetivo o matrimônio\".Catecismo 2338-2339: A pureza no namoro.Provérbios 31:10-11: Mulher virtuosa. João Bosco: \"Fugir da imoralidade\". Namoro com propósito matrimonial."
})

# 52 - Carta Encíclica Acerbo Nimis
articles.append({
    "order": 52,
    "title": "Carta Encíclica Acerbo Nimis",
    "slug": "carta-enciclica-acerbo-nimis",
    "image_file": "52-carta-enciclica-acerbo-nimis.svg",
    "image_alt": "Estudo sobre a Carta Encíclica Acerbo Nimis",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 4,
    "conteudo": "Estudo sobre a Carta Encíclica Acerbo Nimis de São Pio X, sobre o ensino da doutrina cristã.",
    "conteudo_complementar": "São Pio X, Acerbo Nimis (1907): Sobre o ensino da doutrina cristã. Catecismo 13-18: A necessidade da catequese. Concílio Vaticano I: Definições de fé. Papa Bento XVI: \"A encíclica Acerbo Nimis permanece relevante\".Doutrina católica: \"Catequista deve ser competente\".Ensino da fé: fundamental para a salvação."
})

# 53 - Catecismo de São Pio X — O Santo Sacrifício da Missa
articles.append({
    "order": 53,
    "title": "Catecismo de São Pio X — O Santo Sacrifício da Missa",
    "slug": "catecismo-sao-pio-x-santo-sacrificio-missa",
    "image_file": "53-catecismo-de-sao-pio-x-do-santo-sacrifio-da.svg",
    "image_alt": "O Santo Sacrifício da Missa no Catecismo de São Pio X",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 4,
    "conteudo": "O Santo Sacrifício da Missa no Catecismo de São Pio X: o sacrifício eucarístico, renovação do sacrifício da Cruz.",
    "conteudo_complementar": "Catecismo São Pio X: Sobre a Missa e a Eucaristia. João 6:51: \"Eu sou o pão vivo descido do céu\". Catecismo 1367: \"A Eucaristia é memorial da paixão, morte e ressurreição de Cristo\".Papa Bento XVI: \"A Eucaristia é fonte e cume da vida cristã\".1 Coríntios 11:23-26: Instituição da Eucaristia. Missa: Renovação do sacrifício da Cruz."
})

# 54 - Catecismo Sobre o Modernismo
articles.append({
    "order": 54,
    "title": "Catecismo Sobre o Modernismo",
    "slug": "catecismo-sobre-modernismo",
    "image_file": "54-catecismo-sobre-o-modernismo.svg",
    "image_alt": "Catecismo sobre o modernismo e seus desafios à fé",
    "image_alt": "Catecismo sobre o modernismo e seus desafios à fé",
    "image_author": "PASCOM Paroquial",
    "image_source_url": None,
    "page": 4,
    "conteudo": "Catecismo sobre o modernismo e seus desafios à fé, conforme a encíclica Pascendi Dominici Gregis de São Pio X.",
    "conteudo_complementar": "São Pio X, Pascendi Dominici Gregis (1907): Encíclica contra o modernismo. Catecismo 2088-2089: A fé católica vs modernismo. Papa Francisco: \"O modernismo é o pecado do nosso tempo\".2 Timóteo 4:3-4: \"Haverá quem suporte a sana doutrina... se voltarão para as lendas\".Modernismo: \"Tentar conciliar fé com razão\". Encíclica Lumen Gentium: Manutenção da fé intacta."
})

# Criar estrutura final
data = {"articles": articles}

# Escrever arquivo JSON com encoding UTF-8
with open('manifest.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print("Arquivo manifest.json criado com sucesso!")
print(f"Total artigos: {len(articles)}")
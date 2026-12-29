# Lote Hyakka Ryouran (CE-D20). Inclui Samurai Girls, Samurai Bride e a OVA Samurai After, tratados como uma só franquia.
# Light novels de Akira Suzuki como continuidade principal; anime e OVAs como secundárias.
# Obra ecchi: só fatos de enredo, sem descrição física e sem nada sexualizado.
# Fontes: Wikipedia (obra e episódios), TV Tropes (obra e personagens) e Anibase.
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from _base import Lote
W='wp-hyakka-ryouran'; WE='wp-hyakka-episodios'; TT='tvtropes-samurai-girls'; AB='anibase-hyakka-ryouran'
L=Lote('hyakka-ryouran','mestre-samurai',W)
L.src(W,'Hyakka Ryōran — Wikipedia','https://en.wikipedia.org/wiki/Hyakka_Ry%C5%8Dran')
L.src(WE,'List of Hyakka Ryōran Samurai Girls episodes — Wikipedia','https://en.wikipedia.org/wiki/List_of_Hyakka_Ry%C5%8Dran_Samurai_Girls_episodes')
L.src(TT,'Samurai Girls — TV Tropes (obra e personagens)','https://www.tvtropes.org/pmwiki/pmwiki.php/Literature/SamuraiGirls')
L.src(AB,'Hyakka Ryouran e Samurai After — Anibase','https://anibase.net/en/anime/lyBk5/Hyakka-Ryouran-Samurai-After')
L.era('era-xogunato','O Xogunato que não caiu','antes-da-obra',1,'num Japão onde o Xogunato Tokugawa continua, nomes de samurais históricos voltam como garotas',[W,TT])
L.era('era-academia','A Grande Academia Samurai','obra',2,'a academia vive uma luta entre a facção Toyotomi e o conselho estudantil dos Tokugawa',[W,WE])
L.plano('japao','Japão alternativo','o Xogunato Tokugawa ainda governa',W)
L.lei('lei-mestre','o contrato do Mestre Samurai','um beijo com Muneakira cria um contrato e transforma a garota em Mestre Samurai',[WE,TT])
for i,n,d in [('humano','humano',None),('mestre-samurai','Mestre Samurai','garota transformada pelo contrato')]: L.esp(i,n,d,[W,WE])
L.sis('mestre-samurai','Mestres Samurai e Noivas Samurai','contrato',['o contrato com Muneakira desperta uma Mestre Samurai','só Jubei completa o contrato de Noiva Samurai','cada uma tem a sua cor de energia'],['Muneakira fica preso por correntes durante a transformação de Jubei'],['Mestre Samurai','Noiva Samurai','Samurai das Trevas'],[W,AB,TT])
for i,n in [('academia','a Grande Academia Samurai'),('dojo','o Dojô Yagyu'),('saida-secreta','a saída secreta do dojô'),('espaco','o espaço'),('conselho-sala','a sala do conselho')]: L.lugar(i,n,None,f=[W,WE,TT])
for i,n,lid in [('toyotomi','facção Toyotomi',['yukimura']),('conselho','conselho estudantil',['sen']),('yagyu','Dojô Yagyu',['muneakira']),('uesugi','clã Uesugi',['kanetsugu'])]: L.org(i,n,None,lid,[W,WE])
L.fem=set('jubei yukimura sen matabei hanzo kanetsugu gisen kagekatsu musashi houzouin keiji nia'.split())
p=L.p
p('muneakira','Muneakira Yagyu','protagonista',['yagyu'],['contrato de Mestre Samurai'],[('noiva samurai','jubei')],tracos=['dono do Dojô Yagyu; ganha sete Mestres Samurai'],f=[W,AB])
p('jubei','Jubei Yagyu','protagonista',['yagyu'],['Mestre Samurai'],tracos=['a primeira Mestre Samurai de Muneakira, a única que vira Noiva Samurai'],esp='mestre-samurai',f=W)
p('yukimura','Yukimura Sanada','aliada',['toyotomi'],['ventos com leques'],tracos=['líder rebelde da facção Toyotomi'],esp='mestre-samurai',f=[W,TT])
p('sen','Sen Tokugawa','aliada',['conselho'],[],tracos=['amiga de infância de Muneakira e filha mais velha do Xogunato'],esp='mestre-samurai',f=[W,WE])
p('matabei','Matabei Gotou','aliada',['toyotomi'],['lança'],tracos=['guarda-costas leal de Yukimura'],f=[W,WE])
p('hanzo','Hanzo Hattori','neutra',['conselho'],[],tracos=['serva de Sen'],f=[WE,TT])
p('kanetsugu','Kanetsugu Naoe','rival',['uesugi'],[],f=[WE,TT]); p('kagekatsu','Kagekatsu Uesugi','neutra',['uesugi'],[],f=AB)
p('gisen','Gisen Yagyu','antagonista',[],['controle mental'],tracos=['chama Muneakira de "mestre"; salva Jubei na segunda temporada'],f=[TT,AB])
p('yoshihiko','Yoshihiko Tokugawa','neutro',['conselho'],[],f=TT); p('sasuke','Sasuke','neutra',[],['forma de macaca'],f=TT); p('nia','Nia','aliada',[],[],f=TT)
p('musashi','Musashi','vilã',[],[],f=TT); p('houzouin','Houzouin','vilã',[],[],f=TT); p('keiji','Keiji','vilã',[],[],f=TT)
p('kojiro','Sasaki Kojiro','rival',[],[],f=TT); p('dartagnan',"Charles d'Artagnan",'rival',[],[],f=AB)
for a,(i,n) in enumerate([('arco-girls','Samurai Girls'),('arco-bride','Samurai Bride e o fim')]): L.arco(i,n,a+1,'ln',[],f=[W,WE,TT])
ev=L.ev
ev('ev-xogunato','o Xogunato Tokugawa segue no poder, e a academia vira palco da disputa com os Toyotomi',1,'era-xogunato',None,['sen','yukimura'],'academia',gat=['clas-inimigos','lei-injusta'],f=[W,TT])
ev('ev-jubei','uma garota cai do céu, e um beijo acidental com Muneakira a desperta como Mestre Samurai',10,'era-academia','arco-girls',['muneakira','jubei'],'dojo',causas=['ev-xogunato'],gat=['criatura-encontrada','pacto-de-vinculo'],f=[AB,WE])
ev('ev-hanzo','Hanzo Hattori embosca o grupo para levá-lo aos Tokugawa, e Muneakira ajuda Yukimura e Matabei a fugir pela saída secreta',11,'era-academia','arco-girls',['hanzo','muneakira','yukimura','matabei'],'saida-secreta',causas=['ev-jubei'],gat=['ataque-surpresa','fuga-de-casa'],f=WE)
ev('ev-interrogatorio','Sen leva todos à academia; Jubei acorda sem lembrar a luta com Hanzo',12,'era-academia','arco-girls',['sen','jubei','muneakira'],'conselho-sala',causas=['ev-hanzo'],gat=['prisao','perda-de-memoria'],f=WE)
ev('ev-sen-muda','Sen manda Yukimura e Matabei saírem do dojô e passa a morar lá com Muneakira, Jubei e Hanzo',13,'era-academia','arco-girls',['sen','yukimura','matabei','hanzo'],'dojo',causas=['ev-interrogatorio'],gat=['casa-mudada','competicao-de-amor'],f=WE)
ev('ev-sumicos','Muneakira e Sen investigam o sumiço de alunas, os "incidentes do sumiço"',14,'era-academia','arco-girls',['muneakira','sen'],'academia',causas=['ev-sen-muda'],gat=['desaparecimento','misterio'],f=WE)
ev('ev-selo','Yukimura e Matabei vêm selar Jubei, mas não encontram mal nela',15,'era-academia','arco-girls',['yukimura','matabei','jubei'],'dojo',causas=['ev-sumicos'],gat=['falsa-acusacao'],f=WE)
ev('ev-sen-contrato','Sen declara o que sente, e o contrato a torna Mestre Samurai; Kanetsugu, derrotada, foge',16,'era-academia','arco-girls',['sen','muneakira','kanetsugu'],'dojo',causas=['ev-selo'],gat=['declaracao','despertar-de-poder'],f=WE)
ev('ev-gisen','na segunda temporada, Gisen aparece e salva Jubei de ser morta',20,'era-academia','arco-bride',['gisen','jubei'],'academia',causas=['ev-sen-contrato'],gat=['aliado-improvavel','estrangeiro-chega'],f=TT)
ev('ev-noiva','Jubei completa o contrato e vira Noiva Samurai',21,'era-academia','arco-bride',['jubei','muneakira'],'dojo',causas=['ev-gisen'],gat=['nova-transformacao','juramento'],f=W)
ev('ev-sasuke','Sasuke vira Mestre Samurai por acidente, mas volta a ser macaca depois de um tempo',22,'era-academia','arco-bride',['sasuke','muneakira'],'dojo',causas=['ev-noiva'],gat=['mudanca-de-corpo'],f=TT)
ev('ev-trevas','os Samurais das Trevas, como Musashi, Houzouin e Keiji, atacam',23,'era-academia','arco-bride',['musashi','houzouin','keiji','jubei'],'academia',causas=['ev-sasuke'],gat=['rival-mais-forte','invasao'],f=[TT,AB])
ev('ev-final','Muneakira, Yoshihiko e Nia vencem Gisen, mas Jubei se sacrifica explodindo com ela no espaço',24,'era-academia','arco-bride',['muneakira','yoshihiko','nia','jubei','gisen'],'espaco',causas=['ev-trevas'],gat=['sacrificio-por-ele','grande-guerra-final'],incerto=True,f=TT)
ev('ev-after','na OVA Samurai After, as garotas voltam à vida cotidiana',30,'era-academia','arco-bride',['muneakira','sen','yukimura'],'dojo',causas=['ev-noiva'],cont='anime',gat=['festa-ou-celebracao'],incerto=True,f=AB)
g=L.gat
g('beijo-que-desperta','o beijo que desperta',3,'um beijo acidental desperta uma garota como guerreira ligada ao herói',['pacto-de-vinculo','despertar-de-poder'],['ev-jubei','ev-sen-contrato'])
g('herois-renascidos','os heróis renascidos como garotas',3,'samurais históricos voltam como garotas numa academia',['clas-inimigos','memorias-de-outra-vida'],['ev-xogunato'])
g('rebeldes-e-conselho','rebeldes contra o conselho',3,'a facção rebelde enfrenta o conselho que governa a escola',['clas-inimigos','fuga-de-casa'],['ev-hanzo'])
g('alunas-somem','as alunas que somem',3,'alunas desaparecem da escola e ninguém sabe por quê',['desaparecimento','misterio'],['ev-sumicos'])
g('noiva-que-se-sacrifica','a noiva que se sacrifica',3,'a guerreira mais ligada ao herói se sacrifica para vencer o inimigo',['sacrificio-por-ele','grande-guerra-final'],['ev-final'])
L.entrada('aluno-da-academia','ser aluno da Grande Academia Samurai',['insercao','reencarnacao'],'ev-jubei')
L.entrada('corpo-de-muneakira','ser Muneakira no dia em que Jubei cai do céu',['transmigracao'],'ev-jubei',corpo='muneakira')
L.entrada('rebelde-toyotomi','entrar na facção Toyotomi',['insercao','transmigracao'],'ev-hanzo',corpo='matabei')
for i,t,o,d,f in [('mestre-t','Mestre Samurai','Master Samurai','garota transformada pelo contrato',W),('noiva-t','Noiva Samurai','Samurai Bride','quem completa o contrato',W),('contrato','contrato','contract','o laço com Muneakira',WE),('academia-t','Grande Academia Samurai','Great Japan Samurai Academy','a escola',W),('toyotomi-t','Toyotomi','Toyotomi','a facção rebelde',W),
 ('tokugawa-t','Tokugawa','Tokugawa','o xogunato',W),('dojo-t','Dojô Yagyu','Yagyu Dojo','a casa de Muneakira',W),('trevas','Samurais das Trevas','Dark Samurai','os vilões da segunda temporada',AB),('sumico','incidentes do sumiço','spirited away incidents','as alunas que somem',WE),('selo-t','selo contra o mal','evil-sealing ward','o talismã de Yukimura',WE),
 ('leques','leques','fans','as armas de Yukimura',TT),('yari','lança','yari','a arma de Matabei',W),('beta','Beta','Beta','o apelido de Matabei',W),('gittan','Gittan','Gittan','o apelido de Gisen',W),('qi','energia colorida','qi','a cor de cada guerreira',AB),
 ('suzuki','Akira Suzuki','Akira Suzuki','o autor',W),('nio','Niθ','Niθ','o ilustrador',W),('hobby-japan','Hobby Japan','Hobby Japan','a editora',W),('hj-bunko','HJ Bunko','HJ Bunko','o selo',TT),('arms','Arms','Arms','o estúdio do anime',W),
 ('samurai-girls','Samurai Girls','Hyakka Ryōran Samurai Girls','a primeira temporada',W),('samurai-bride','Samurai Bride','Hyakka Ryōran Samurai Bride','a segunda temporada',AB),('samurai-after','Samurai After','Hyakka Ryōran Samurai After','a OVA de 2014',AB),('17-volumes','17 volumes','17 volumes','as novels',TT),('faylan','Faylan','Faylan','a cantora da abertura',W),
 ('correntes','correntes','chains','prendem Muneakira na transformação',W),('controle-mental','controle mental','mind control','o olho de Gisen',W),('saida-t','saída secreta','hidden exit','a fuga do dojô',WE),('xogum','xogum','shogun','o título Tokugawa',W),('macaca','forma de macaca','monkey form','a forma de Sasuke',TT)]: L.termo(i,t,o,d,[f])
R=L.regra
R('sobrenatural','sim: contratos que despertam guerreiras e poderes como controlar ventos ou mentes',[W,TT])
R('fonte-do-poder','o contrato com Muneakira, que desperta a Mestre Samurai',[W,WE],sistemas=['mestre-samurai'])
R('aquisicao','por um beijo que cria o contrato',WE)
R('custo','Muneakira fica preso por correntes durante a transformação de Jubei; a forma de Sasuke não dura',[W,TT])
R('limites','só Jubei completa o contrato de Noiva Samurai',W)
R('quem-pode','garotas que fazem o contrato com Muneakira',W)
R('heranca','as garotas carregam nomes de samurais históricos',TT)
R('tecnologia','a de hoje, num Japão onde o xogunato continua',W)
R('morte','a fonte não define regra geral; Jubei se sacrifica explodindo com Gisen, e na versão em disco ela volta à Terra',TT)
R('tempo-e-dimensoes','é uma história alternativa; a fonte não registra viagem no tempo',W)
R('divindades','não há deuses registrados',W)
R('especies','humanos; as Mestres Samurai são guerreiras humanas ligadas a figuras históricas, e Sasuke é uma macaca que vira humana',[W,TT])
L.gravar({"id":"hyakka-ryouran","formato":1,"nome":"Hyakka Ryouran","criadores":["Akira Suzuki"],"generos":["acao","comedia"],"tags":["samurais","historia-alternativa","ecchi"],
 "obras":[{"id":"ln","titulo":"Hyakka Ryōran Samurai Girls (light novels, 17 volumes)","tipo":"light-novel","anos":"2009–2014","cont":"ln"},{"id":"girls","titulo":"Samurai Girls (anime)","tipo":"anime","anos":"2010","cont":"anime"},{"id":"bride","titulo":"Samurai Bride (anime)","tipo":"anime","anos":"2013","cont":"anime"},{"id":"after","titulo":"Samurai After (OVA, 2 episódios)","tipo":"ova","anos":"2014","cont":"anime"}],
 "continuidades":[{"id":"ln","nome":"light novels","canonicidade":"principal"},{"id":"anime","nome":"anime e OVAs","canonicidade":"secundaria","semDivergenciaRegistrada":{"fonte":AB,"nota":"adapta as novels; Samurai After é uma OVA cômica"}}],
 "referencias":{"arcos":["Samurai Girls","Samurai Bride e o fim"],"fonte":W,"personagensNomeados":17,"personagensNomeadosNota":"Wikipedia, TV Tropes e Anibase"}})

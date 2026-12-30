/* Rarefy question bank.
   Each question is a "category | prompt" line, with " | storm" after the harder ones, followed by six lines of answers,
   from most obvious to rarest:
     1 Ground fog (10)  2 Hot air (15)  3 Breeze (30)
     4 Jet stream (60)  5 Thin air (85) 6 Rarefied (100, one answer only)
   Write other accepted spellings after "=": usa=united states=america
   Add new questions at the end, because saved games refer to them by position.
   The daily flight offers 7 calm and 7 stormy ones a day, so add both kinds. It repeats after the smaller pile runs out. */
window.RAREFY_BANK = `
world | Name a country in Africa with the letter I in its name | storm
south africa,nigeria
ethiopia
algeria,tanzania,libya,tunisia,zimbabwe,somalia,ivory coast=cote d'ivoire,democratic republic of the congo=dr congo=drc=democratic republic of congo
zambia,mali,niger,namibia,mozambique,sierra leone,liberia,gambia,republic of the congo=congo=congo brazzaville=republic of congo
malawi,burkina faso,benin,eritrea,burundi,mauritania,mauritius,guinea,central african republic=car,djibouti,equatorial guinea,guinea-bissau,eswatini=swaziland
sao tome and principe=sao tome

world | Name a country in Asia
china,japan,india,south korea=korea,thailand
north korea,mongolia,nepal
vietnam,indonesia,philippines,singapore,malaysia,pakistan,iran,iraq,saudi arabia,israel,turkey=turkiye,russia,taiwan
bangladesh,sri lanka,cambodia,afghanistan,syria,lebanon,jordan,united arab emirates=uae,qatar,kuwait,yemen,kazakhstan,laos,myanmar=burma
oman,bahrain,uzbekistan,maldives,georgia,armenia,azerbaijan,cyprus,turkmenistan,kyrgyzstan,tajikistan,brunei,east timor=timor-leste,palestine=state of palestine
bhutan

world | Name a country in Europe with 7 or more letters | storm
germany,united kingdom=uk=great britain=britain=england=scotland=wales=northern ireland
iceland,vatican city=vatican=holy see
portugal,ireland,netherlands=holland,belgium,switzerland,denmark,austria,ukraine,finland
hungary,czechia=czech republic,romania,croatia,bulgaria,luxembourg,slovakia
albania,estonia,lithuania,slovenia,bosnia and herzegovina=bosnia,north macedonia=macedonia,belarus,moldova,montenegro,andorra,san marino,georgia,armenia,azerbaijan,kazakhstan
liechtenstein

world | Name a capital city in Europe
paris,london,rome,madrid,berlin
reykjavik,vienna,prague
athens,lisbon,dublin,amsterdam,brussels,stockholm,oslo,copenhagen,moscow,warsaw,budapest,kyiv=kiev,edinburgh
helsinki,bern=berne,bucharest,belgrade,zagreb,sofia,cardiff,belfast,monaco,vatican city,luxembourg city=luxembourg
bratislava,ljubljana,vilnius,riga,tallinn,sarajevo,skopje,tirana,minsk,valletta,chisinau,andorra la vella,san marino,nicosia,pristina,tbilisi,yerevan,baku,podgorica
vaduz

world | Name a US state capital with the letter O in its name | storm
boston,sacramento
honolulu,phoenix
columbus,richmond,indianapolis,oklahoma city,little rock
columbia,des moines,madison,topeka,lincoln,boise,hartford,providence,trenton,baton rouge,annapolis
olympia,carson city,jackson,montgomery,frankfort,charleston,concord,dover,jefferson city
montpelier

world | Name a country with no coastline | storm
switzerland,austria,mongolia,nepal
vatican city=vatican,luxembourg,afghanistan
hungary,czechia=czech republic,slovakia,bolivia,paraguay,serbia,ethiopia,uganda,kazakhstan,chad,mali,niger,zimbabwe
rwanda,zambia,botswana,laos,liechtenstein,andorra,san marino,belarus,moldova,armenia,azerbaijan,south sudan,bhutan,malawi
burkina faso,burundi,north macedonia=macedonia,kyrgyzstan,tajikistan,turkmenistan,central african republic=car,lesotho,eswatini=swaziland,kosovo
uzbekistan

world | Name a country that sits entirely on islands | storm
japan,cuba,new zealand
madagascar,iceland,jamaica
philippines,sri lanka,singapore,malta,bahamas,fiji,taiwan
trinidad and tobago=trinidad,barbados,maldives,mauritius,samoa,tonga,seychelles,bahrain,grenada
saint lucia=st lucia,antigua and barbuda=antigua,dominica,saint kitts and nevis=st kitts and nevis=st kitts,saint vincent and the grenadines=st vincent and the grenadines=st vincent,cape verde=cabo verde,comoros,kiribati,palau,vanuatu,solomon islands,marshall islands,micronesia=federated states of micronesia,tuvalu,sao tome and principe=sao tome
nauru

world | Name a river with 6 or fewer letters | storm
nile,amazon,thames
ganges,danube
rhine,seine,congo,volga,hudson,mekong,tigris,jordan,niger,ohio
po,tiber,loire,rhone,elbe,indus,severn,yukon,tagus,don,murray,avon,trent,mersey
parana,oder,douro,ob,lena,amur,meuse=maas,tyne,clyde,tay,spey,liffey,platte,ural,yamuna,volta,tweed,dee,wye,main,weser,arno,neva,vltava,sava,drina,fraser,brazos,pecos
ebro

world | Name a desert | storm
sahara,gobi,mojave
atacama,antarctic=antarctica,kalahari
arabian,sonoran,great victoria=victoria
namib,negev,chihuahuan,arctic,thar=great indian desert,syrian,great basin,patagonian=patagonia,sinai,death valley
taklamakan,karakum,kyzylkum,simpson,gibson,great sandy,tanami,judaean=judean,painted desert,colorado desert,rub al khali=empty quarter,libyan,nubian,karoo,lut=dasht-e lut,sechura,strzelecki,tabernas,ordos,wadi rum,white desert,black rock,ogaden,cholistan,sturt stony=sturt
danakil

world | Name a volcano, active or extinct | storm
vesuvius,mount st helens=st helens=saint helens,fuji=mount fuji
krakatoa=krakatau,yellowstone,eyjafjallajokull
etna,kilauea,mauna loa,kilimanjaro,rainier=mount rainier,pompeii volcano
stromboli,pinatubo,tambora,mauna kea,popocatepetl,cotopaxi,santorini=thera,hood=mount hood,ararat=mount ararat,olympus mons,shasta,pelee=mont pelee
hekla,katla,erebus,nyiragongo,merapi,agung,rinjani,bromo,semeru,arenal,sakurajima,aso,mayon,taal,chimborazo,paricutin,el chichon,lassen=lassen peak,mazama,teide,cumbre vieja,ruapehu,ngauruhoe,tongariro,taranaki,white island=whakaari,villarrica,nevado del ruiz,novarupta,surtsey,piton de la fournaise,elbrus,hualalai,haleakala,vulcano,campi flegrei=phlegraean fields,grimsvotn,fagradalsfjall,mount baker=baker,mount adams=adams,kelud,toba,soufriere hills,cameroon=mount cameroon,volcan de fuego=fuego,pacaya,santa maria,laki,askja
ol doinyo lengai

world | Name a US state that touches an ocean or the Gulf
california,florida,hawaii,new york,texas
alaska,maine,delaware
massachusetts,new jersey,oregon,washington,north carolina,south carolina,georgia
louisiana,virginia,maryland,rhode island,connecticut
alabama,mississippi
new hampshire

world | Name a currency that isn't the dollar, euro, or pound | storm
yen
rupee,peso
yuan=renminbi,won,ruble=rouble,franc=swiss franc,real,krona,rand
lira,krone,dinar,zloty,baht,shekel,riyal=rial,dirham,forint,ringgit,koruna,shilling
rupiah,dong,taka,naira,cedi,birr,hryvnia,lev,leu,tenge,som,kip,riel,kyat,tugrik=togrog,manat,dram,lek,sol,boliviano,guarani,colon,quetzal,lempira,cordoba,balboa,gourde,kwacha,kwanza,metical,ariary,dalasi,leone,lari,somoni,afghani,rufiyaa,kina,vatu,pula,loti,lilangeni,ouguiya,nakfa,denar,pataca,bolivar,tala
ngultrum

world | Name a sea | storm
mediterranean,red sea,dead sea,black sea
caspian,caribbean,sargasso
baltic,north sea,adriatic,aegean,arabian,south china sea,irish sea,yellow sea
bering,coral sea,tasman,ionian,sea of japan=east sea,barents,philippine sea,east china sea,norwegian sea,galilee=sea of galilee,aral,celtic sea
sea of marmara=marmara,azov=sea of azov,okhotsk=sea of okhotsk,tyrrhenian,ligurian,alboran,wadden,white sea,kara,laptev,east siberian,chukchi,beaufort,greenland sea,labrador,weddell,ross,amundsen,bellingshausen,scotia,andaman,java,timor,arafura,banda,celebes,sulu,flores,solomon,salton,levantine,balearic,cretan=sea of crete,salish,sea of cortez=gulf of california,inland sea=seto inland sea,molucca,ceram,savu,bismarck,lincoln sea,wandel
sea of the hebrides

world | Name a country with exactly four letters in its name | storm
cuba,iran,iraq,peru
chad
fiji
mali
laos,oman
togo

nature | Name a chemical element that doesn't end in -ium | storm
oxygen,hydrogen,gold,carbon,iron,silver
mercury
nitrogen,copper,lead,aluminum=aluminium,zinc,tin,neon,nickel,chlorine,sulfur=sulphur,platinum
phosphorus,silicon,iodine,fluorine,argon,krypton,xenon,radon,cobalt,tungsten,arsenic,boron,manganese,bromine
molybdenum,antimony,lanthanum,tantalum,bismuth,tennessine,oganesson
astatine

nature | Name a bone in the human body | storm
femur=thigh bone,skull,rib,spine=backbone
tibia=shin bone,patella=kneecap,stapes=stirrup
fibula,humerus,radius,ulna,collarbone=clavicle,pelvis=hip bone,jaw=mandible=jawbone,sternum=breastbone
scapula=shoulder blade,coccyx=tailbone,vertebra,cranium,phalanges=phalanx,metatarsal,metacarpal,heel bone=calcaneus,cheekbone=zygomatic
sacrum,hyoid,incus=anvil,malleus=hammer,talus,carpal,tarsal,maxilla,ilium,ischium,pubis,atlas,axis,scaphoid,lunate,cuboid,navicular,ethmoid,sphenoid,vomer,occipital,parietal,temporal,frontal,nasal,lacrimal,palatine,capitate,trapezium,trapezoid,triquetrum,pisiform,cuneiform,sesamoid,inferior nasal concha
hamate

nature | Name a dog breed
labrador=labrador retriever=lab,golden retriever,poodle,german shepherd=alsatian,bulldog
chihuahua,shiba inu,corgi=pembroke welsh corgi=cardigan welsh corgi
beagle,dachshund,husky=siberian husky,pug,rottweiler,boxer,dalmatian,great dane,border collie,doberman,yorkshire terrier=yorkie,shih tzu,french bulldog,pomeranian,greyhound,cocker spaniel,jack russell=jack russell terrier,pit bull,rough collie=collie=lassie
maltese,akita,samoyed,whippet,bichon frise,saint bernard=st bernard,mastiff,basset hound,bloodhound,schnauzer,australian shepherd,newfoundland,boston terrier,afghan hound,weimaraner,irish setter,english setter,springer spaniel,bernese mountain dog,chow chow=chow,malamute=alaskan malamute,westie=west highland terrier,scottish terrier=scottie,airedale terrier=airedale,cavalier king charles spaniel=king charles spaniel,shar pei,papillon,cane corso,sheepdog=old english sheepdog
havanese,basenji,vizsla,saluki,borzoi,pointer,irish wolfhound=wolfhound,scottish deerhound=deerhound,rhodesian ridgeback,pekingese,lhasa apso,keeshond,puli,komondor,leonberger,affenpinscher,brussels griffon,cairn terrier,norfolk terrier,norwich terrier,border terrier,bull terrier,staffordshire bull terrier=staffy,belgian malinois=malinois,great pyrenees,kuvasz,briard,bouvier des flandres,schipperke,coton de tulear,lagotto romagnolo,portuguese water dog,shetland sheepdog=sheltie,australian cattle dog=blue heeler,foxhound,harrier,otterhound,coonhound,plott hound,catahoula leopard dog,blackmouth cur,eurasier,spitz,finnish spitz,norwegian elkhound,tibetan mastiff,tibetan terrier,japanese chin,italian greyhound,miniature pinscher=min pin,wheaten terrier,kerry blue terrier,bedlington terrier,boerboel,dogo argentino,azawakh,pharaoh hound,ibizan hound,chinese crested,brittany,munsterlander,clumber spaniel,field spaniel,sussex spaniel,kelpie,anatolian shepherd,kangal,pumi,mudi,bergamasco
xoloitzcuintli=xolo=mexican hairless

nature | Name a bird that can't fly | storm
penguin,ostrich,emu
dodo,kiwi
cassowary,rhea,chicken
kakapo,moa,great auk,emperor penguin,king penguin
takahe,weka,elephant bird,flightless cormorant=galapagos cormorant,steamer duck,titicaca grebe,terror bird,junin grebe,kagu,adelie penguin,gentoo penguin,chinstrap penguin,rockhopper penguin,macaroni penguin,little blue penguin=fairy penguin,african penguin,galapagos penguin,humboldt penguin,magellanic penguin,solitaire=rodrigues solitaire,campbell teal=campbell island teal,auckland teal=auckland island teal,guam rail,gough moorhen=gough island moorhen,calayan rail,tasmanian nativehen=tasmanian native-hen=native hen
inaccessible island rail

nature | Name a dinosaur | storm
tyrannosaurus rex=t rex=tyrannosaurus=trex,triceratops,stegosaurus,velociraptor=raptor
brachiosaurus,diplodocus,spinosaurus
brontosaurus,ankylosaurus,allosaurus,iguanodon,apatosaurus
pachycephalosaurus,dilophosaurus,parasaurolophus,archaeopteryx,megalosaurus,deinonychus,utahraptor,giganotosaurus,argentinosaurus,compsognathus=compy,carnotaurus,gallimimus,oviraptor
protoceratops,styracosaurus,baryonyx,therizinosaurus,microraptor,coelophysis,plateosaurus,maiasaura,corythosaurus,edmontosaurus,hadrosaurus,lambeosaurus,euoplocephalus,kentrosaurus,ornithomimus,struthiomimus,troodon,carcharodontosaurus,ceratosaurus,albertosaurus,gorgosaurus,tarbosaurus,yutyrannus,herrerasaurus,eoraptor,psittacosaurus,camarasaurus,patagotitan,titanosaurus,dreadnoughtus,mamenchisaurus,amargasaurus,nigersaurus,deinocheirus,mononykus,sinosauropteryx,caudipteryx,ouranosaurus,stygimoloch,dracorex,kosmoceratops,torosaurus,pachyrhinosaurus,chasmosaurus,centrosaurus,heterodontosaurus,scutellosaurus,scelidosaurus,gastonia,sauropelta,minmi,hypsilophodon,leaellynasaura,megaraptor,rugops,majungasaurus,dromaeosaurus,irritator,suchomimus,acrocanthosaurus,cryolophosaurus,massospondylus,shunosaurus,saltasaurus,tenontosaurus,dryosaurus,nodosaurus,einiosaurus,concavenator
borogovia

nature | Name a gemstone | storm
diamond,ruby,emerald,sapphire
opal,topaz,pearl
amethyst,garnet,jade,turquoise,aquamarine,onyx,quartz
peridot,amber,lapis lazuli=lapis,moonstone,tanzanite,citrine,tourmaline,jasper,agate,zircon,tiger's eye,rose quartz,malachite,obsidian,bloodstone,coral
spinel,alexandrite,beryl,carnelian,chalcedony,morganite,kunzite,labradorite,sunstone,iolite,jet,hematite,rhodonite,rhodochrosite,chrysoprase,chrysoberyl,larimar,ammolite,fluorite,apatite,benitoite,red beryl=bixbite,taaffeite,painite,tsavorite,sodalite,heliodor,sardonyx,diopside,sphene=titanite,kyanite,jadeite,nephrite,andalusite,charoite,sugilite,aventurine,serpentine,amazonite,pyrite,sphalerite,cubic zirconia,moldavite,grandidierite,musgravite,ametrine
paraiba tourmaline=paraiba

nature | Name a mammal that lives in the sea | storm
dolphin=bottlenose dolphin,whale,seal
blue whale,orca=killer whale,narwhal
sea lion,walrus,manatee=sea cow,porpoise,humpback whale=humpback,sea otter,sperm whale
beluga=beluga whale,dugong,elephant seal,leopard seal,polar bear,minke whale,gray whale=grey whale,right whale,fin whale,harbor seal=common seal=harbour seal,pilot whale
bowhead whale,sei whale,beaked whale,bryde's whale,harbor porpoise=harbour porpoise,fur seal,monk seal,harp seal,hooded seal,crabeater seal,weddell seal,ross seal,ringed seal,ribbon seal,bearded seal,grey seal=gray seal,spinner dolphin,risso's dolphin,common dolphin,commerson's dolphin,hector's dolphin,maui dolphin=maui's dolphin,dusky dolphin,irrawaddy dolphin,false killer whale,melon-headed whale,pygmy sperm whale,dall's porpoise,steller sea lion,california sea lion,steller's sea cow,marine otter,cuvier's beaked whale
vaquita

nature | Name a wild cat
lion,tiger,leopard,cheetah,jaguar
puma=cougar=mountain lion,snow leopard,panther
lynx=eurasian lynx,bobcat,ocelot,wildcat=european wildcat=scottish wildcat
serval,caracal,clouded leopard,sand cat,canada lynx=canadian lynx,iberian lynx,african wildcat
margay,jaguarundi,pallas's cat=pallas cat=manul,fishing cat,black-footed cat,kodkod,oncilla,jungle cat,leopard cat,geoffroy's cat,andean mountain cat=andean cat,pampas cat=colocolo,asian golden cat=golden cat=asiatic golden cat,african golden cat,marbled cat,flat-headed cat,bay cat=borneo bay cat,chinese mountain cat,sunda clouded leopard
rusty-spotted cat

nature | Name a type of cloud | storm
cumulus,cirrus,rain cloud,storm cloud,thundercloud
cumulonimbus,mushroom cloud
stratus,nimbus,fog,funnel cloud
nimbostratus,cirrostratus,stratocumulus,altocumulus,altostratus,cirrocumulus,wall cloud,contrail
lenticular,mammatus,noctilucent,shelf cloud,arcus,asperitas,pileus,fallstreak hole,kelvin-helmholtz,cumulus congestus=congestus,roll cloud,castellanus,fractus,undulatus,virga,polar stratospheric=nacreous,pyrocumulus,mackerel sky,scud,banner cloud,cap cloud,cumulus humilis,cumulus mediocris,tuba,velum,flumen
morning glory

nature | Name a moon that isn't ours | storm
europa,titan
io,ganymede,phobos
callisto,enceladus,triton,deimos,charon
mimas,rhea,iapetus,oberon,titania,miranda,tethys,dione
hyperion,phoebe,ariel,umbriel,proteus,nereid,amalthea,thebe,metis,adrastea,himalia,elara,pasiphae,sinope,lysithea,carme,ananke,leda,janus,epimetheus,pan,atlas,prometheus,pandora,helene,telesto,calypso,daphnis,puck,cordelia,ophelia,bianca,cressida,desdemona,juliet,portia,rosalind,belinda,caliban,sycorax,prospero,setebos,stephano,trinculo,perdita,mab,cupid,naiad,thalassa,despina,galatea,larissa,hippocamp,styx,nix,kerberos,hydra,dysnomia,ymir,paaliaq,siarnaq,albiorix,skoll,hati,fenrir,methone,pallene,polydeuces,aegaeon,anthe,callirrhoe,themisto,megaclite,sao,halimede,neso,psamathe,laomedeia,hi'iaka,namaka,dimorphos,vanth
margaret

nature | Name a type of tree
oak,pine,maple,palm
redwood=sequoia=giant sequoia,willow=weeping willow,cherry=cherry blossom
birch,apple,ash,elm,cedar,fir,spruce,beech,eucalyptus=gum tree,chestnut=horse chestnut,walnut,poplar,cypress,holly,sycamore,christmas tree,lemon,orange,pear,plum,olive,fig,coconut
aspen,hawthorn,yew,juniper,larch,hazel,rowan=mountain ash,magnolia,baobab,banyan,teak,mahogany,alder,linden=lime=basswood,hickory,pecan,acacia,bamboo palm,ginkgo,dogwood,monkey puzzle=araucaria,douglas fir,hemlock,laburnum,almond,mango,avocado,peach,cottonwood,joshua tree,mulberry,jacaranda,hornbeam,elder
ironwood,ebony,balsa,kapok,tamarind,neem,tulip tree,sweetgum,sassafras,black locust=locust,honey locust,catalpa,paulownia,whitebeam,wych elm,rubber tree,cork oak,holm oak,bristlecone pine,cacao,dragon blood tree=dragon's blood tree,mangrove,kauri,casuarina,tamarack,buckeye,persimmon,quince,medlar,loquat,crape myrtle,redbud,hackberry,bald cypress,osage orange,strawberry tree=arbutus,madrone,box elder,blackthorn,rosewood,sandalwood,frankincense,flamboyant=royal poinciana,durian,breadfruit,jackfruit,lychee,carob,kentucky coffeetree,handkerchief tree=dove tree,manchineel,tupelo,quaking aspen,katsura,metasequoia=dawn redwood,rainbow eucalyptus,moringa,marula,quebracho
wollemi pine

nature | Name a snake
cobra=king cobra,python,rattlesnake=rattler,anaconda
black mamba=mamba,boa constrictor=boa,viper
garter snake,copperhead,adder,coral snake,corn snake,king snake=kingsnake,grass snake,cottonmouth=water moccasin,sidewinder,asp,sea snake,milk snake
taipan=inland taipan,puff adder,gaboon viper,diamondback=western diamondback,ball python,burmese python,reticulated python,death adder,tiger snake,brown snake=eastern brown snake,rat snake,bushmaster,green mamba,green anaconda,pit viper,krait,tree snake=brown tree snake,hognose,spitting cobra
boomslang,fer-de-lance,russell's viper,saw-scaled viper,bandy-bandy,mussurana,vine snake,gopher snake,bull snake=bullsnake,indigo snake,ringneck snake,smooth snake,racer=black racer,coachwhip,rosy boa,rubber boa,sand boa,blind snake=thread snake,eyelash viper,rhinoceros viper,horned viper,massasauga,mulga=king brown,red-bellied black snake,carpet python,green tree python,flying snake,egg-eating snake,sunbeam snake,file snake,horseshoe whip snake,aesculapian,habu,urutu,jararaca,rinkhals,emerald tree boa,rainbow boa,banded krait,golden lancehead,cat snake,worm snake,nose-horned viper
tentacled snake

nature | Name a type of shark | storm
great white=great white shark=white shark,hammerhead,tiger shark
whale shark,megalodon,bull shark
nurse shark,basking shark,lemon shark,leopard shark,mako,reef shark,blue shark
goblin shark,thresher,blacktip,whitetip=oceanic whitetip,greenland shark,wobbegong,cookiecutter,sand tiger=grey nurse,dogfish=spiny dogfish,zebra shark,angelshark=angel shark,carpet shark,catshark,saw shark=sawshark
frilled shark,megamouth,port jackson shark,horn shark,epaulette shark,bonnethead,porbeagle,salmon shark,lantern shark,dwarf lantern shark,sixgill,sevengill,silky shark,dusky shark,sandbar shark,spinner shark,swell shark,smooth-hound=smoothhound,tope=school shark=soupfin shark,galapagos shark,bamboo shark,gulper shark,bramble shark,sleeper shark,copper shark=bronze whaler,scalloped hammerhead,winghead,pyjama shark=pajama shark,pocket shark,crocodile shark,viper shark,kitefin shark,milk shark,finetooth,river shark,houndshark,weasel shark,chain catshark
tasselled wobbegong=tasseled wobbegong

kitchen | Name a fruit with 7 or more letters | storm
strawberry
dragon fruit=pitaya
pineapple,watermelon,blueberry,raspberry,coconut,avocado,blackberry
pomegranate,apricot,grapefruit,passion fruit,cantaloupe,nectarine,cranberry,tangerine,clementine,honeydew,mandarin,satsuma,star fruit=carambola,gooseberry,blackcurrant,plantain,persimmon,cucumber,pumpkin,aubergine=eggplant,redcurrant
kumquat,rambutan,mangosteen,jackfruit,tamarind,breadfruit,soursop=guanabana,cherimoya=custard apple,sapodilla,elderberry,mulberry,boysenberry,loganberry,greengage,physalis=cape gooseberry=ground cherry,ugli fruit=ugli,tangelo,cloudberry,lingonberry,huckleberry,goji berry=goji,bergamot,calamansi,finger lime,jabuticaba,langsat,horned melon=kiwano,prickly pear,rosehip,bilberry,tayberry,whitecurrant,blood orange,marionberry,serviceberry,mamey sapote=mamey,sea buckthorn,cupuacu,plumcot=pluot,miracle fruit,tamarillo
buddha's hand=buddhas hand

kitchen | Name a type of cheese | storm
cheddar,mozzarella,parmesan=parmigiano reggiano,american
brie,gouda,blue cheese
feta,swiss,cream cheese,cottage cheese,goat cheese,provolone,ricotta,camembert,monterey jack,pepper jack,string cheese,edam
gruyere,halloumi,manchego,gorgonzola,stilton,roquefort,mascarpone,emmental,havarti,colby,paneer,pecorino,asiago,red leicester,wensleydale,queso fresco,burrata,muenster,babybel
limburger,fontina,taleggio,raclette,comte,double gloucester,lancashire,cheshire,caerphilly,cotija,oaxaca,grana padano,port salut,jarlsberg,boursin,reblochon,epoisses,munster,vacherin,morbier,ossau-iraty,saint-nectaire,cantal,mimolette,pont-l'eveque,neufchatel,brillat-savarin,beaufort,tomme,cabrales,idiazabal,mahon,tetilla,caciocavallo,scamorza,stracciatella,robiola,casu marzu,brunost=gjetost,cornish yarg,sage derby,stinking bishop,shropshire blue,dolcelatte,danish blue,leerdammer,quark,labneh,kashkaval,appenzeller,tete de moine,humboldt fog,dubliner,cashel blue,chaource,livarot,langres,saint-marcellin,velveeta,sakura,farmer cheese,oscypek,cambozola,saint agur
yak cheese=chhurpi

kitchen | Name a pasta shape | storm
spaghetti,macaroni,penne,lasagna=lasagne
fettuccine,bow tie=farfalle,rigatoni
linguine,ravioli,fusilli,shells=conchiglie,angel hair=capellini,tortellini,elbow
orzo,tagliatelle,vermicelli,gnocchi,orecchiette,cannelloni,manicotti,ziti,pappardelle,rotini,bucatini,cavatappi,wagon wheels=rotelle,alphabet,spirals
campanelle,ditalini,gemelli,stelline,mafaldine=mafalda,paccheri,casarecce,strozzapreti,trofie,cavatelli,radiatori=radiatore,tortelloni,agnolotti,cappelletti,mezzelune,anelletti=anelli,acini di pepe,fregola,garganelli,malloreddus,pici,bigoli,maccheroncini,tubetti,lumache,lumaconi,calamarata,fideo,pastina,farfalline,busiate,reginette,tagliolini,chitarra,sagnarelli,corzetti=croxetti,cascatelli,perciatelli,caserecce,quadrefiore,vesuvio,gigli,ruote,filini,maltagliati,scialatielli,occhi di lupo,capunti,sacchettoni,culurgiones
su filindeu

kitchen | Name an herb or spice | storm
salt=table salt,pepper=black pepper,basil,cinnamon,oregano
saffron,turmeric,cumin
garlic=garlic powder,parsley,thyme,rosemary,paprika,mint,ginger,cilantro=coriander,nutmeg,chili powder=chilli=chili,sage,dill,bay leaf,vanilla,cayenne=cayenne pepper,curry powder
cloves=clove,cardamom,allspice,tarragon,chives,star anise,fennel,marjoram,mustard seed=mustard,onion powder,lemongrass,smoked paprika,lavender,white pepper,garam masala,anise,sesame
sumac,za'atar,fenugreek,caraway,mace,chervil,juniper,sichuan pepper=szechuan pepper,pink peppercorn,savory=summer savory=winter savory,sorrel,lovage,borage,asafoetida=hing,nigella,galangal,annatto=achiote,epazote,curry leaf,kaffir lime leaf=makrut lime leaf,celery seed,celery salt,dukkah,five spice=chinese five spice,shiso=perilla,aleppo pepper,urfa biber,tonka bean,ajwain,amchur=mango powder,black cardamom,poppy seed,wasabi,horseradish,lemon balm,lemon verbena,hyssop,angelica,chicory,filé=file powder,shichimi togarashi=togarashi,ras el hanout,berbere,mahlab=mahleb,licorice,stevia,wattleseed,woodruff,rue,costmary,culantro,mexican oregano,long pepper,cubeb
grains of paradise

kitchen | Name a vegetable that grows underground | storm
potato,carrot,onion,beet=beetroot
radish,turnip,sweet potato
parsnip,garlic,ginger,yam,rutabaga=swede
shallot,celeriac=celery root,daikon=mooli,cassava=yuca=manioc,horseradish,turmeric,taro,jerusalem artichoke=sunchoke
jicama,salsify,lotus root,water chestnut,burdock=gobo,kohlrabi,ube,arrowroot,galangal,black salsify=scorzonera,maca,ginseng,parsley root,malanga,eddo,konjac,chicory root,tiger nut=chufa,mashua,ulluco,yacon,skirret,wasabi,chinese artichoke=crosne=crosnes,licorice root,fennel root,arracacha
oca

kitchen | Name a type of bread
white=white bread,wheat=whole wheat=wholemeal=brown bread,sourdough,garlic bread
banana bread,baguette,naan
rye,pita=pitta,bagel,ciabatta,focaccia,brioche,croissant,cornbread,tortilla,pumpernickel,multigrain,flatbread,bun,roll
challah,soda bread,english muffin,potato bread,french bread,texas toast,raisin bread,breadstick=grissini,roti,chapati,paratha,lavash,pretzel,crumpet,zucchini bread,monkey bread,hawaiian roll=hawaiian bread,ezekiel bread,matzo=matzah,sliced bread,milk bread=shokupan,bao=steamed bun,seeded,rustic loaf
injera,bannock,batard,boule,pain de campagne,fougasse,stollen,panettone,pain perdu,anadama,barbari,sangak,kulcha,puri,dosa,arepa,pao de queijo,damper,farl,barm cake=barm,bap,cob,bloomer,stottie,bara brith,barmbrack,melonpan,lefse,limpa,knackebrod=crispbread,vollkornbrot,simit,pide,khachapuri,bolani,malooga,markook,msemen,khobz,babka,bialy,parker house roll,conchas,telera,bolillo,pan de sal,mantou,youtiao,spelt,oat bread,pane carasau,piadina,carta di musica,zopf,tiger bread=dutch crunch,laffa,bhatura,appam,cottage loaf,granary,sprouted,pan de muerto,frybread,cuban bread,ficelle
shoti

kitchen | Name a cocktail
margarita,martini,mojito,bloody mary
cosmopolitan=cosmo,espresso martini,old fashioned
pina colada,daiquiri,long island iced tea,manhattan,gin and tonic,mimosa,sex on the beach,aperol spritz,tequila sunrise,moscow mule,negroni,mai tai
whiskey sour,white russian,mint julep,paloma,sidecar,screwdriver,black russian,tom collins,bellini,gimlet,pisco sour,dark and stormy=dark n stormy,sangria,irish coffee,hurricane,caipirinha,singapore sling,sazerac,cuba libre=rum and coke,amaretto sour,pornstar martini,french 75,rum punch,zombie,lemon drop,kir royale=kir,dirty martini,hugo=hugo spritz,sea breeze,blue lagoon,bay breeze
boulevardier,aviation,last word,vesper,paper plane,penicillin,corpse reviver,vieux carre,rob roy,rusty nail,americano,harvey wallbanger,white lady,pink lady,grasshopper,brandy alexander,stinger,gibson,gin fizz,ramos gin fizz,bramble,clover club,southside,bee's knees,french martini,jungle bird,painkiller,blood and sand,hanky panky,bijou,tuxedo,monkey gland,mary pickford,hemingway daiquiri,el diablo,garibaldi,sbagliato=negroni sbagliato,bronx,fuzzy navel,alabama slammer,kamikaze,woo woo,mudslide,godfather,michelada,ranch water,tommy's margarita,champagne cocktail,black velvet,sherry cobbler,toronto,trinidad sour,gold rush,naked and famous,oaxaca old fashioned,bobby burns,mexican firing squad,tom and jerry,planter's punch,pimm's cup=pimms,between the sheets,ward eight,salty dog,greyhound,caesar,naval grog=navy grog,batida,queen's park swizzle,brooklyn,de la louisiane=a la louisiane,adonis,dawa
bamboo

kitchen | Name a type of cake
chocolate=chocolate cake,birthday cake,cheesecake,carrot cake,vanilla
red velvet,cupcake,wedding cake
sponge,pound cake,angel food,coffee cake,ice cream cake,strawberry shortcake=shortcake,black forest=black forest gateau,lemon=lemon drizzle,fruitcake,pancake,victoria sponge,marble,bundt
tres leches,funfetti,lava cake,devil's food,tiramisu,upside-down cake=pineapple upside-down cake,german chocolate,battenberg,bakewell,layer cake,sheet cake,funnel cake,coconut cake,madeira,king cake,christmas cake,swiss roll=roulade,cassata,banana cake,ginger cake,spice cake,crepe cake,crab cake,rice cake,mooncake,jaffa cake,fairy cake
opera cake,sachertorte,genoise,chiffon,hummingbird,lamington,dobos torte=dobos,madeleine,financier,kugelhopf=gugelhupf,savarin,baba,parkin,simnel,dundee,eccles,lardy cake,chelsea bun,baumkuchen,castella,basque cheesecake,semla,princess cake=prinsesstarta,charlotte,joconde,croquembouche,petit four,smith island,lane cake,boston cream pie=boston cream,mississippi mud cake,wacky cake,stack cake,johnnycake,gooey butter cake,dacquoise,mille-feuille=napoleon,galette des rois,pavlova,medovik=honey cake,bibingka,pandan cake,esterhazy torte,linzer torte,fraisier,bolo de rolo,gateau basque,olive oil cake,texas sheet cake,ontbijtkoek,revani=basbousa,mawa cake,rum cake,paris-brest,panforte
schichttorte

kitchen | Name a sauce or condiment
ketchup=tomato sauce,mustard,mayonnaise=mayo,bbq sauce=barbecue sauce,hot sauce
sriracha,ranch,soy sauce
salsa,relish,tartar sauce=tartare,honey mustard,gravy,guacamole,alfredo,marinara,pesto,teriyaki,worcestershire=worcestershire sauce,tabasco,vinegar,honey,maple syrup,cranberry sauce,sweet and sour,buffalo
hollandaise,aioli,tzatziki,horseradish,wasabi,hoisin,oyster sauce,fish sauce,bechamel,bolognese,chimichurri,hummus,sour cream,tahini,mint sauce,brown sauce=hp sauce,steak sauce=a1,blue cheese,caesar,thousand island,curry sauce,sweet chili=sweet chilli,peanut sauce=satay,arrabbiata,carbonara,peri peri=piri piri,chutney,mole,enchilada sauce,apple sauce=applesauce,special sauce=big mac sauce,balsamic
harissa,gochujang,ponzu,bearnaise,veloute,espagnole,romesco,remoulade,chermoula,zhug=schug,toum,tkemali,sambal=sambal oelek,nuoc cham,xo sauce,doubanjiang,black bean sauce,plum sauce,duck sauce,raita,bordelaise,mornay,beurre blanc,gribiche,salsa verde,puttanesca,vodka sauce,amatriciana,ragu,piccalilli,salad cream,marie rose=cocktail sauce,chili crisp=lao gan ma,yum yum sauce,banana ketchup,tonkatsu sauce,kewpie,mignonette,agrodolce,caponata,bagna cauda,skordalia,tapenade,ajvar,amba,pico de gallo,chamoy,adobo,pebre,mojo,jus,bread sauce,nam prik,sofrito,comeback sauce,alabama white sauce,muhammara,umeboshi,huancaina,llajua
garum

kitchen | Name a soup
tomato,chicken noodle=chicken noodle soup=chicken,vegetable,clam chowder=chowder
ramen,french onion=onion soup,minestrone
mushroom=cream of mushroom,broccoli cheddar=broccoli cheese=broccoli,potato,miso,pho,split pea=pea soup,lentil,gazpacho,butternut squash=squash,beef stew,wonton,egg drop,alphabet soup,leek and potato=potato leek
borscht,tom yum,lobster bisque=bisque,gumbo,italian wedding=wedding soup,hot and sour,tortilla soup=chicken tortilla,goulash,mulligatawny,pumpkin,carrot,corn chowder,chili,black bean,matzo ball,bean soup,cabbage soup,laksa,pozole,scotch broth,beef barley=barley,asparagus,celery,bouillabaisse,broth=consomme,avgolemono,oxtail,cock-a-leekie,udon
vichyssoise,ribollita,cullen skink,menudo,caldo verde,tom kha=tom kha gai,harira,pepperpot,ajiaco,sinigang,solyanka,shchi,okroshka,zurek,ukha,pasta e fagioli,stracciatella,ezogelin,shark fin,bird's nest,samgyetang,sundubu jjigae,kimchi jjigae,tteokguk,bun bo hue,zuppa toscana,acquacotta,garbure,pistou,sopa de lima,sancocho,callaloo,fufu soup,egusi,groundnut soup=peanut soup,cioppino,brunswick stew,burgoo,mock turtle,turtle soup,nettle,watercress,rasam,sambar,tarator,ciorba=ciorba de burta,shorba,caldo gallego,ajo blanco,salmorejo,snert=erwtensoep,waterzooi,birria,caldo de res,tonjiru,ozoni,buddha jumps over the wall,fanesca,lohikeitto,encebollado,locro
kharcho

kitchen | Name a coffee drink | storm
latte=caffe latte,cappuccino,espresso,americano,iced coffee
flat white,frappuccino,mocha
macchiato,black coffee=filter coffee=drip coffee,cold brew,decaf,pumpkin spice latte
cortado,affogato,irish coffee,double espresso=doppio,instant coffee,french press,iced latte,caramel macchiato,cafe au lait,turkish coffee,frappe,nitro cold brew=nitro
ristretto,lungo,red eye,dalgona,vietnamese coffee=ca phe sua da,egg coffee,greek coffee,breve,cafe cubano=cuban coffee=cafecito,cafe de olla,galao,vienna coffee=viennese coffee=einspanner,shakerato,marocchino,bicerin,mazagran,long black,pour over,black eye,dead eye,piccolo=piccolo latte,gibraltar,cafe con leche,carajillo,cafe bombon=bombon,corretto,kopi=kopi luwak,kopi tubruk,yuanyang,bulletproof=butter coffee,espresso tonic,magic,babyccino,antoccino,freddo espresso=freddo,freddo cappuccino,cafe touba,arabic coffee=qahwa,romano=espresso romano,con panna=espresso con panna,guillermo,filter kaapi=indian filter coffee,pharisaer=pharisaer coffee,wiener melange=melange,noisette,garoto,colada,cafe royale
kaffeost

kitchen | Name a fish people eat
salmon,tuna,cod,tilapia
sardine,anchovy,swordfish
trout=rainbow trout,halibut,haddock,mackerel,catfish,bass=sea bass,snapper=red snapper,herring,flounder,sole,carp
mahi mahi=dorado,grouper,monkfish,eel,plaice,perch,pollock,pike,bream=sea bream,turbot,hake,skate,mullet,kipper,barramundi,walleye,shark,whitebait,red mullet
branzino,arctic char,john dory,sturgeon,wahoo,pompano,orata,sablefish=black cod,orange roughy,smelt,shad,sprat,lingcod,gurnard,whiting,coley=saithe,ling,megrim,brill,dab,zander=pikeperch,tench,grayling,hamachi=yellowtail,amberjack,cobia,croaker,drum=redfish,tilefish,rockfish,opah,escolar,milkfish=bangus,pangasius=basa=swai,hoki,kingfish,trevally,garfish,pilchard,bluefish,porgy=scup,crappie,bluegill,sunfish,burbot,whitefish,cisco,wolffish,lumpfish,parrotfish,snakehead,hilsa=ilish,rohu,saury=sanma,ayu,capelin,barracuda,patagonian toothfish=chilean sea bass=toothfish,marlin,triggerfish,flathead,snoek,kingklip,lamprey,cusk,mullet roe,bombay duck,weakfish,sheepshead
fugu=pufferfish=puffer fish=blowfish

kitchen | Name a way to eat a potato | storm
fries=french fries=chips,mashed=mashed potatoes=mash,baked=baked potato=jacket potato,crisps=potato chips
tater tots=tots,hash browns=hash brown,roasted=roast potatoes=roast
boiled,potato salad,wedges=potato wedges,curly fries,sweet potato fries,scalloped,au gratin=gratin,potato soup,gnocchi,twice-baked=twice baked potato=potato skins,loaded potato,waffle fries
hasselback,poutine,potato pancake=latke,home fries,croquette,dauphinoise,shepherd's pie=cottage pie,colcannon,potato bread,smashed,potato waffle=waffle,new potatoes,steamed,smiley faces=smileys,shoestring,steak fries,duchess,cheese fries,crinkle cut fries=crinkle cut,rosti,patatas bravas,bubble and squeak,sauteed
pommes anna,champ,boxty,aligot,lyonnaise,fondant,aloo gobi,bombay potatoes=bombay aloo,saag aloo,aloo tikki,samosa,pierogi,tartiflette,pommes souffles,lefse,raclette,tortilla espanola=spanish omelette=spanish tortilla,papas arrugadas=wrinkly potatoes,causa,papa a la huancaina,tornado potato,janssons frestelse=jansson's temptation,stovies,clapshot,rumbledethumps,kartoffelsalat,kartoffelpuffer,knish,kugel=potato kugel,vichyssoise,hachis parmentier,parmentier,truffade,pommes dauphine,pommes noisettes,scallops=potato scallop,lompe,kroppkaka,potato farl=tattie scone,salchipapas,llapingachos,rappie pie,funeral potatoes,syracuse salt potatoes=salt potatoes,vada pav=batata vada,hot pot,rosti burger,stoemp,hutspot,triple cooked,jojos,pommes puree,klosse=potato dumpling=dumplings
cepelinai

culture | Name a Shakespeare play | storm
romeo and juliet,hamlet,macbeth
a midsummer night's dream=midsummer night's dream,othello,king lear=lear
julius caesar,the tempest,much ado about nothing,the merchant of venice,twelfth night,the taming of the shrew
as you like it,richard iii=richard 3,henry v=henry 5,antony and cleopatra,the comedy of errors,measure for measure,the winter's tale=winters tale,the merry wives of windsor
all's well that ends well,love's labour's lost=love's labor's lost,coriolanus,titus andronicus,troilus and cressida,timon of athens,the two gentlemen of verona,richard ii=richard 2,henry iv=henry iv part 1=henry iv part 2=henry 4,henry vi=henry vi part 1=henry vi part 2=henry vi part 3=henry 6,henry viii=henry 8,king john,pericles=pericles prince of tyre,the two noble kinsmen,edward iii,cardenio
cymbeline

culture | Name a stage musical | storm
hamilton,wicked,cats,the lion king=lion king,phantom of the opera
les miserables=les mis,dear evan hansen,chicago
grease,mamma mia,annie,rent,hairspray,the sound of music,the book of mormon,west side story,matilda,fiddler on the roof,rocky horror show=rocky horror picture show,cabaret,little shop of horrors,mary poppins,the wizard of oz=wizard of oz,beauty and the beast,frozen,heathers,mean girls
sweeney todd,evita,oklahoma,my fair lady,guys and dolls,a chorus line,hadestown,six,waitress,kinky boots,billy elliot,into the woods,miss saigon,jesus christ superstar,joseph and the amazing technicolor dreamcoat=joseph,jersey boys,oliver,spamalot,avenue q,hair,the producers,the king and i,south pacific,carousel,starlight express,pippin,beetlejuice,newsies,in the heights,bye bye birdie,seussical,legally blonde,moulin rouge,peter pan,the music man,singin' in the rain,kiss me kate,spring awakening,be more chill,back to the future,tina,shrek
company,follies,assassins,a little night music,sunday in the park with george,merrily we roll along,pacific overtures,passion,funny girl,anything goes,show boat,porgy and bess,godspell,blood brothers,chess,nine,falsettos,next to normal,fun home,come from away,the band's visit,once,once on this island,ragtime,parade,urinetown,the last five years,the drowsy chaperone,42nd street,hello dolly,mame,dreamgirls,the wiz,sunset boulevard,aspects of love,whistle down the wind,love never dies,calamity jane,annie get your gun,brigadoon,camelot,crazy for you,me and my girl,half a sixpence,man of la mancha,1776,sweet charity,promises promises,city of angels,kiss of the spider woman,the light in the piazza,something rotten,a strange loop,maybe happy ending,operation mincemeat,natasha pierre and the great comet of 1812=great comet,everybody's talking about jamie,bat boy,starkid,jekyll and hyde,the secret garden,anastasia,groundhog day,tuck everlasting,big fish,shucked,kimberly akimbo,the outsiders,death becomes her,standing at the sky's edge,the threepenny opera=threepenny opera,the pajama game,damn yankees,finian's rainbow,on the town,wonderful town,candide,xanadu,zorba,memphis
starmites

culture | Name a Pixar movie
toy story=toy story 1,finding nemo,cars,up
inside out,ratatouille,the incredibles=incredibles
monsters inc,wall-e=walle,coco,brave,toy story 3,toy story 4,toy story 2,finding dory
a bug's life=bugs life,soul,luca,turning red,elemental,incredibles 2,monsters university,inside out 2,lightyear,cars 2,cars 3
onward,elio,hoppers,toy story 5
the good dinosaur=good dinosaur

culture | Name a Best Picture winner with a title of one or two words | storm
titanic,the godfather=godfather,forrest gump,gladiator
parasite,oppenheimer,moonlight
schindler's list,slumdog millionaire,green book,braveheart,rocky,casablanca
the departed,birdman,nomadland,coda,anora,argo,spotlight,american beauty,chicago,crash,the artist,ben-hur,platoon,rain man,amadeus,annie hall,unforgiven
gandhi,ordinary people,the sting,patton,midnight cowboy,oliver,tom jones,the apartment,gigi,marty,hamlet,gentleman's agreement,mrs miniver,rebecca,cavalcade,grand hotel,cimarron
wings

culture | Name an instrument you don't blow into
guitar=electric guitar=acoustic guitar,piano,drums=drum,violin
triangle,harp,ukulele
cello,bass=bass guitar,banjo,keyboard,tambourine
accordion,xylophone,viola,organ,double bass=upright bass,mandolin,maracas,cymbals=cymbal,sitar,synthesizer=synth,cowbell,bongos=bongo,lute,gong,marimba,harpsichord,fiddle,castanets,glockenspiel,snare drum=snare,bell,lyre
theremin,timpani,vibraphone,celesta,clavichord,dulcimer,zither,balalaika,bouzouki,oud,kora,mbira=kalimba=thumb piano,djembe,tabla,cajon,steelpan=steel drum,koto,shamisen,erhu,pipa,guzheng,taiko,bandoneon,concertina,bodhran,hurdy-gurdy,nyckelharpa,viola da gamba=viol,theorbo,cittern,psaltery,autoharp,dobro=resonator guitar,pedal steel,hang=handpan,otamatone,stylophone,keytar,ondes martenot,guiro,claves,wood block=woodblock,vibraslap,tubular bells=chimes,rainstick,gamelan,saz=baglama,rebab,sarangi,sarod,veena,tanpura,gayageum,charango,berimbau,jaw harp=jew's harp,musical saw,spoons,washboard,mellotron,hammond organ,cimbalom,waterphone,cuica,agogo,talking drum
glass armonica=glass harmonica

culture | Name a style of dance | storm
ballet,hip hop,tap=tap dance,salsa,jazz
tango,breakdancing=breaking=breakdance,waltz
ballroom,line dancing=line dance,swing,contemporary,foxtrot,belly dance=belly dancing,square dance,samba,disco,flamenco,modern,rumba,irish dance=irish step dance=riverdance,cha cha=cha cha cha
quickstep,jive,charleston,bachata,polka,merengue,paso doble,lindy hop,mambo,krumping=krump,twerking=twerk,can-can=cancan,hula,bollywood,clogging,interpretive,pole dance=pole dancing,limbo,macarena,two-step,capoeira,twist,moonwalk,conga,folk,lyrical,electric slide,highland=highland fling,morris=morris dancing,popping,locking,voguing=vogue,maypole,locomotion
bharatanatyam,kathak,odissi,kathakali,kuchipudi,manipuri,mohiniyattam,bhangra,garba,dandiya,kizomba,zouk,forro,cumbia,lambada,bolero,haka,butoh,kabuki,mazurka,minuet,gavotte,quadrille,tarantella,sirtaki,hora,ceilidh,gigue=jig,reel,hornpipe,jitterbug,black bottom,shag=carolina shag,balboa,collegiate shag,turkey trot,bunny hug,cakewalk,tutting,waacking,house,shuffle=melbourne shuffle,dabke,sema=whirling dervish,dancehall,gumboot,toyi-toyi,amapiano,polonaise,galliard,pavane,courante,allemande,sarabande,farandole,zapateado,jarabe tapatio=mexican hat dance,joropo,pasillo,malambo,danzon,cueca,rueda,west coast swing,east coast swing,lion dance,fan dance,clog,buck and wing,schuhplattler,landler,czardas=csardas,kolo,trepak,hopak,flexing,jookin,contra,contact improvisation
passacaglia=passacaille

culture | Name a Greek god or goddess | storm
zeus,poseidon,hades,athena
aphrodite,apollo,ares
hera,hermes,artemis,dionysus,persephone,demeter,hephaestus
nike,cronus=kronos,eros,hestia,pan,gaia,atlas,helios,hypnos,nyx,hecate=hekate,prometheus,nemesis,iris,uranus=ouranos,rhea,morpheus,thanatos
selene,eos,chaos,tartarus,asclepius,eris,tyche,themis,oceanus,hyperion,mnemosyne,phoebe,theia,tethys,coeus,crius,iapetus,leto,metis,erebus,aether,hemera,pontus,nereus,triton,amphitrite,thetis,proteus,boreas,zephyrus,notus,eurus,aeolus,hebe,harmonia,phobos,deimos,enyo,charon,styx,hygieia,panacea,priapus,plutus,dike,eirene,eunomia,ananke,moros,clotho,lachesis,atropos,momus,hymen,himeros,peitho,ate,epimetheus,pallas,astraeus,asteria,zagreus,calliope,clio,erato,euterpe,melpomene,polyhymnia,terpsichore,thalia,urania,aristaeus,iacchus,melinoe,macaria,maia,dione,hesperus,phosphorus,paean,castor,pollux,heracles,ganymede,lethe,geras,philotes,apate,elpis,bia,kratos,zelus,adephagia
eileithyia

culture | Name a Beatles song with a person's name in the title | storm
hey jude
eleanor rigby
lucy in the sky with diamonds
michelle,sgt pepper's lonely hearts club band=sgt pepper=sergeant pepper,maxwell's silver hammer,the ballad of john and yoko
rocky raccoon,dear prudence,sexy sadie,martha my dear,julia,bungalow bill=the continuing story of bungalow bill,mean mr mustard,polythene pam,doctor robert,lovely rita,dizzy miss lizzy,mr moonlight,roll over beethoven,anna,lady madonna,maggie mae,long tall sally
being for the benefit of mr kite

culture | Name a James Bond movie | storm
goldfinger,skyfall,casino royale,no time to die
spectre,dr no,goldeneye
quantum of solace,from russia with love,live and let die,moonraker,octopussy,the spy who loved me=spy who loved me,die another day,thunderball
the man with the golden gun=man with the golden gun,for your eyes only,a view to a kill,diamonds are forever,you only live twice,tomorrow never dies,the world is not enough
licence to kill=license to kill,the living daylights=living daylights,never say never again
on her majesty's secret service=her majestys secret service

play | Name a board game
monopoly,chess,checkers=draughts,scrabble,clue=cluedo
catan=settlers of catan,candy land=candyland,risk
sorry,life=the game of life=game of life,trouble=frustration,battleship=battleships,operation,trivial pursuit,snakes and ladders=chutes and ladders,ticket to ride,mouse trap,guess who,connect four=connect 4,pictionary,backgammon
go,stratego,parcheesi=ludo,pandemic,carcassonne,hungry hungry hippos=hungry hippos,cranium,taboo,othello=reversi,codenames,axis and allies,wingspan,boggle,yahtzee,jenga,chinese checkers,balderdash,betrayal at house on the hill,mastermind,articulate,twister,jumanji,mancala,terraforming mars,dungeons and dragons,scythe,gloomhaven,blokus,rummikub,azul,splendor,secret hitler,7 wonders=seven wonders
agricola,puerto rico,twilight imperium,twilight struggle,dominion,power grid,shogi,xiangqi=chinese chess,nine men's morris,senet,royal game of ur=game of ur,hnefatafl=tafl,pachisi,tak,hive,quoridor,abalone,qwirkle,tsuro,diplomacy,mysterium,dixit,forbidden island,forbidden desert,king of tokyo,small world,lords of waterdeep,spirit island,root,everdell,brass birmingham=brass,ark nova,viticulture,castles of burgundy,tigris and euphrates,ra,el grande,acquire,cosmic encounter,camel up,photosynthesis,cascadia,calico,patchwork,takenoko,tokaido,concordia,great western trail,food chain magnate,caverna,le havre,terra mystica,gaia project,nemesis,arkham horror,eldritch horror,mansions of madness,talisman,heroquest,sushi go,captain sonar,scotland yard,lost cities,ingenious,civilization,through the ages,dune,dune imperium,war of the ring,santorini,onitama,inis,heat,downforce,formula d,sagrada,hanabi,stone age,five tribes,istanbul,kingdomino,barenpark,hey that's my fish,escape from colditz,mouse guard,pay day,masterpiece,careers,don't break the ice,crossfire,kerplunk,perfection,pop up pirate,buckaroo,downfall,game of goose=goose,wits and wagers,blood rage,heroscape,hero realms
fireball island

culture | Name a fictional detective | storm
sherlock holmes=sherlock,batman,scooby-doo,nancy drew
hercule poirot=poirot,miss marple=marple,benoit blanc
columbo,inspector gadget,hardy boys=frank hardy=joe hardy,dick tracy,velma=velma dinkley,monk=adrian monk,jessica fletcher,veronica mars,inspector clouseau=clouseau,pikachu=detective pikachu,magnum=thomas magnum=magnum pi,sam spade,philip marlowe=marlowe,jake peralta,olivia benson,ace ventura,shaggy=shaggy rogers
luther=john luther,rust cohle,inspector morse=morse,endeavour morse,father brown,c auguste dupin=dupin=auguste dupin,encyclopedia brown,shawn spencer,kojak,l=l lawliet,conan edogawa=detective conan,jessica jones,dirk gently,mike hammer,easy rawlins,lisbeth salander,harry bosch=bosch,harry hole,rebus=john rebus=inspector rebus,jules maigret=maigret,kinsey millhone,v i warshawski,nick charles,nora charles,sam vimes,rick deckard=deckard,lennie briscoe,fox mulder=mulder,dana scully=scully,patrick jane,temperance brennan,jim rockford,jimmy mcnulty=mcnulty,jj gittes=jake gittes,eddie valiant,basil of baker street=basil,the great mouse detective,elliot stabler,goren,alex cross,jane rizzoli=rizzoli,charlie cale,poker face,vera stanhope=vera,jonathan creek,rosemary and thyme,mma ramotswe=precious ramotswe,phryne fisher,enola holmes,gil grissom,horatio caine,dale cooper=agent cooper,john watson=watson,kate beckett,frank drebin,marge gunderson,somerset
lord peter wimsey=peter wimsey,albert campion=campion,roderick alleyn=alleyn,adam dalgliesh=dalgliesh,reginald wexford=wexford=inspector wexford,inspector montalbano=montalbano,kurt wallander=wallander,aurelio zen,guido brunetti=brunetti,arkady renko,nero wolfe,archie goodwin,ellery queen,charlie chan,mr moto,judge dee,brother cadfael=cadfael,william of baskerville,sergeant cuff=cuff,inspector bucket=bucket,monsieur lecoq=lecoq,continental op,lew archer=archer,travis mcgee,spenser,matthew scudder,dave robicheaux,inspector lynley=lynley,sarah lund,saga noren,cormoran strike=strike,jackson brodie,flavia de luce,byomkesh bakshi,feluda,kosuke kindaichi,kogoro akechi,inspector ghote=ghote,sir henry merrivale,philo vance,barnaby=tom barnaby=inspector barnaby,jack frost,jane tennison,cordelia gray,maisie dobbs,mary russell,dirk pitt,harry dubois,phoenix wright,professor layton,cole phelps,max payne,thursday next,inspector french,perry mason,tommy and tuppence,ariadne oliver,armand gamache=gamache,amelia peabody,martin beck,van der valk
gideon fell=dr gideon fell

culture | Name a fictional robot
r2-d2=r2d2,c-3po=c3po,wall-e=walle,terminator=the terminator=t-800
optimus prime,bender,baymax
bb-8=bb8,eve,iron giant=the iron giant,bumblebee,megatron,robocop,ultron,rosie=rosie the robot=rosey,data=lieutenant commander data,chappie,ava,gort,hal 9000=hal,sonny,vision,megan=m3gan,number 5=johnny 5=johnny five
marvin=marvin the paranoid android,k-9=k9,dalek,cyberman,roz=the wild robot,bishop,ash,david,roy batty,rachael,pris,k-2so=k2so,ig-88,ig-11,bd-1,bmo,mechagodzilla,gundam,voltron,t-1000,robby=robby the robot,maria,tin man=tin woodman,starscream,soundwave,astro boy,gizmoduck,claptrap,glados,wheatley,dolores,maeve,cylon,number six,tars,case,plankton's karen=karen,xj-9=jenny,robot=lost in space robot=b-9,alita,mega man,metal sonic,sentinel,red tornado,gerty,kitt,kryten,tik-tok,elektro
r daneel olivaw=daneel olivaw,robbie,murderbot,tachikoma,ed-209,bubo,huey,dewey,maximilian,vincent,twiki,muffit,crow t robot=crow,tom servo,cambot,hk-47,chopper=c1-10p,l3-37,gonk droid=gonk,b-4,lore,kamelion,talos,hadaly,olimpia,zane,skeets,machine man,jocasta,h.e.r.b.i.e.,awesome android,bastion,nimrod,amazo,metallo,cyborg 009,android 18,android 17,android 16,cell,arale=arale norimaki,doraemon,legion,edi,connor,kara,markus,2b=2b yorha,9s,a2,robo,aigis,kos-mos,clank,analee call,weebo,rodney copperbottom=rodney,fender,otto=auto,m-o=mo,burn-e,batteries not included,project 2501,teddy,gigolo joe,the maschinenmensch=maschinenmensch,zhora,leon,necron 99,vicky=vicki,small wonder,alpha 5,bishop 341-b,mother=mother robot,jinx,canti,haro,mazinger z,gigantor,tetsujin 28,robotman,warlock,adam link,helen o'loy,speedy,cutie=qt-1,klapaucius,trurl
radius

play | Name a word that's spelled the same backwards | storm
racecar,mom,dad,kayak
level,wow,tacocat
noon,civic,pop,madam,eye,bob,mum,anna,hannah,did,sis
radar,refer,rotor,stats,tenet,peep,toot,otto,ava,eve,pup,gag,nun,dud,tot,bib,solos,poop,sagas,ewe,deed,pep,sos,aha,huh,xanax,abba,elle,viv,lol
rotator,redder,reviver,deified,repaper,kinnikinnik,hallah,murdrum,minim,shahs,kook,sexes,seres,alula,tut,hah,mam,pap,pip,zzz,oxo,terret,marram,devoved,reifier,denned,halalah,debed,dewed,finif,kaiak,put up,siris,tebbet,tirrit,rever,ama,ala,ana,ere,nan,nauruan,malayalam,evitative,rotavator,detartrated,hajjah,selles,succus,sememes,arora,aviva,emme,ede,ono,oto,tnt,vav,waw,yay,heh,goog,keek,naan,sees,teet
aibohphobia

play | Name a word with no A, E, I, O, or U | storm
rhythm,my,by,fly,sky
why,gym,try,cry
myth,dry,shy,hymn,fry,spy,hmm,shh
lynx,sly,ply,pry,wry,cyst,crypt,sync,nymph,rhythms,spry,sty,psst,pygmy,thy,brr,nth,gyms,myths,tsk,pfft
tryst,glyph,crypts,sylph,syzygy=syzygys,wryly,shyly,slyly,dryly,lynch,flyby,trysts,myrrh,pyx,cwm,cwtch,xylyl,ghyll,synth,psych,lymph,fyrd,wynd,wyn,wynn,sylphs,hymns,nymphs,cysts,synths,glyphs,spryly,flysch,skyr,stymy,tyg,vly,zzz,grr,syncs,xyst,mythy,rynd,styx,brrr,pst,wych,whys,thymy
crwth

play | Name a word that ends in -ology | storm
biology,psychology,geology,technology
astrology,zoology,apology
sociology,archaeology=archeology,anthropology,mythology,ecology,cardiology,theology,meteorology,neurology,dermatology,radiology,criminology,terminology,methodology
gynecology=gynaecology,physiology,ideology,pathology,entomology,etymology,ornithology,paleontology=palaeontology,microbiology,urology,oncology,cosmetology,chronology,numerology,volcanology,epidemiology,scientology,toxicology,pharmacology,immunology,virology,topology,cosmology,kinesiology,morphology,phrenology,anthology,seismology,ophthalmology,gerontology,phonology,graphology,ethnology,ufology,hydrology,eschatology,geomorphology,musicology,mixology,biotechnology,nanotechnology,neurobiology,audiology,anesthesiology,rheumatology,hematology=haematology,endocrinology,nephrology,pulmonology,tautology,ontology,epistemology,herpetology,ichthyology,mycology,oology,parapsychology
speleology,cryptozoology,vexillology,campanology,oenology=enology,dendrology,glaciology,limnology,selenology,phycology,histology,cytology,osteology,proctology,otology,laryngology,otolaryngology,rhinology,odontology,deontology,teleology,axiology,penology,philology,phenology,phenomenology,semiology,symbology,typology,tribology,vulcanology,victimology,zymology,thanatology,tocology,somnology,sexology,rheology,psephology,primatology,pomology,petrology,parasitology,papyrology,numismatology,neonatology,nosology,myrmecology,malacology,lepidopterology,lithology,ludology,kremlinology,iridology,hippology,hagiology,gemology=gemmology,ethology,escapology,embryology,egyptology,ecclesiology,doxology,demonology,cetology,cryptology,craniology,climatology,choreology,bryology,batology,bacteriology,astrobiology,assyriology,arachnology,angelology,acarology,algology,aerology,agrology,conchology,cynology,reflexology,soteriology,christology,pneumatology,trichology,venereology,garbology,futurology,dactylology,sinology,sindonology,storiology,scatology,helminthology,carpology,palynology,pedology,planetology,aetiology=etiology,melittology=apiology,nematology,phraseology,martyrology,necrology,lexicology,ophiology,urbanology,psychobiology,sociobiology,gastroenterology,enterology,hepatology,vaccinology,paleobiology,horology,chronobiology,museology,areology,astrogeology,exobiology
nephology

play | Name a word for a group of animals, like "herd" | storm
flock,pack,school
murder,pride,swarm
pod,colony,litter,gaggle,hive,team,brood,troop,nest
parliament,gang,crash,tower,shoal,drove,army,kennel,caravan,flight,mob,band,convocation,parade,unkindness,stampede,family,rookery,clutch,covey,den,group,ambush,string,cloud,bunch
exaltation,murmuration,charm,ostentation,skulk,sleuth,sloth,streak,leap,clowder,kindle,glaring,cackle,business,barrel,bask,bale,congregation,cast,cete,clan,conspiracy,crossing=float,descent,dazzle,zeal,embarrassment,fever,flamboyance,fluther,smack,gam,host,intrusion,kettle,cauldron,knot,labour=labor,mischief,mustering,muster,nye=nide,obstinacy,pace,paddling,raft,pandemonium,passel,pit,plague,quarrel,quiver,rafter,rag,richness,romp,route=rout,run,scold,scourge,sedge=siege,shiver,shrewdness,singular,sounder,span,spring,stand,stud,surfeit,tiding,trip,troubling,troupe,volery,wake,walk,watch,wedge,wing,wisdom,wisp,yoke,badling,bevy,bouquet,building,chain,chattering,cry,deceit,desert,doylt,drift,dule,erst,grist,huddle,hover,husk,down,lepe,mute,nursery,parcel,peep,piteousness,rake,harras,harem,bloat,thunder,cohort,implausibility,memory,prickle,array,risk,audience,bed,battery,bank,harvest,aerie,commotion,waddle,coalition
clattering

play | Name a shade of blue
navy=navy blue,sky blue=sky,light blue,dark blue,royal blue=royal
turquoise,teal,baby blue
aqua,cyan,midnight blue=midnight,indigo,cobalt=cobalt blue,ocean blue=ocean,powder blue
azure,cerulean,sapphire,electric blue=electric,denim,ice blue=icy blue=ice,aquamarine,periwinkle,steel blue=steel,cornflower=cornflower blue,duck egg=duck egg blue,robin's egg=robin egg blue=robins egg blue,neon blue,tiffany blue=tiffany,lapis=lapis lazuli,ultramarine,prussian blue=prussian,oxford blue=oxford,cambridge blue,slate blue=slate,carolina blue,pastel blue,peacock blue=peacock,marine=marine blue,true blue,bright blue,pale blue,sea blue=sea,air force blue,egyptian blue,columbia blue
klein blue=international klein blue,yves klein blue,yinmn=yinmn blue,phthalo blue=phthalo,dodger blue=dodger,alice blue,celeste,maya blue,zaffre,persian blue,han blue,delft=delft blue,wedgwood=wedgwood blue,french blue,yale blue=yale,duke blue=duke,space cadet,savoy blue=savoy,azul,berlin blue,cadet blue=cadet,glaucous,uranian blue,capri=capri blue,woad,smalt,bondi blue=bondi,majorelle=majorelle blue,palatinate blue=palatinate,byzantine blue,resolution blue,spanish blue,bleu de france,argentinian blue,pewter blue,queen blue,ruddy blue,vista blue,wild blue yonder,hyacinth,bice,cambridge,neptune,cyanine,chambray,arctic blue,admiral=admiral blue,manganese blue,fluorescent blue,bluebell,bluebonnet,forget-me-not,blue jeans,moonstone,mazarine,watchet,eton blue
gentian=gentian blue

play | Name a phobia by its proper name | storm
arachnophobia,claustrophobia,acrophobia
agoraphobia,trypophobia,coulrophobia
hydrophobia=aquaphobia,homophobia,xenophobia,germaphobia=mysophobia,aerophobia=aviophobia
ophidiophobia,nyctophobia,cynophobia,thalassophobia,glossophobia,triskaidekaphobia,hemophobia=haemophobia,social phobia,emetophobia,trypanophobia,necrophobia,pyrophobia,astraphobia,megalophobia,islamophobia,transphobia,technophobia,hippopotomonstrosesquippedaliophobia,herpetophobia,entomophobia,ailurophobia,dentophobia,photophobia,gamophobia
thanatophobia,automatonophobia,pediophobia,pogonophobia,arachibutyrophobia,ornithophobia,zoophobia,ichthyophobia,koumpounophobia,nomophobia,philophobia,phobophobia,autophobia=monophobia,chronophobia,chromophobia,xanthophobia,melissophobia=apiphobia,musophobia=murophobia,equinophobia=hippophobia,lepidopterophobia,tokophobia,genophobia,gynophobia,androphobia,pedophobia,anthropophobia,ablutophobia,achluophobia,algophobia,alektorophobia,amaxophobia,anatidaephobia,anginophobia,anglophobia,francophobia,bacteriophobia,basophobia,bathmophobia,bathophobia,batrachophobia,bibliophobia,catoptrophobia=eisoptrophobia,cacophobia,chiroptophobia,chronomentrophobia,cibophobia,coprophobia,cyberphobia,decidophobia,dendrophobia,didaskaleinophobia,ephebiphobia,ergophobia,erythrophobia,gephyrophobia,gerontophobia,gerascophobia,heliophobia,hylophobia,iatrophobia,katagelophobia,kinemortophobia,lachanophobia,lilapsophobia,logophobia,mechanophobia,metathesiophobia,microphobia,nosocomephobia,nosophobia,numerophobia,obesophobia,octophobia,oikophobia,omphalophobia,oneirophobia,osmophobia,panphobia,paraskevidekatriaphobia=friggatriskaidekaphobia,pharmacophobia,phasmophobia,porphyrophobia,pteromerhanophobia,pteronophobia,ranidaphobia,samhainophobia,scoptophobia=scopophobia,selachophobia=galeophobia,selenophobia,siderodromophobia,somniphobia,sophophobia,spectrophobia,tachophobia,taphophobia,taurophobia,telephonophobia,theophobia,tetraphobia,tonitrophobia,toxiphobia,traumatophobia,turophobia,vehophobia,wiccaphobia,cardiophobia,carnophobia,cleithrophobia,hoplophobia,hypnophobia,ligyrophobia=phonophobia,mnemophobia,scoleciphobia,submechanophobia,venustraphobia,verminophobia,athazagoraphobia,atychiphobia,ombrophobia,chionophobia,cryophobia,frigophobia,barophobia,astrophobia,siderophobia,cometophobia,kenophobia,ochlophobia,demophobia,enochlophobia,haphephobia,podophobia,chaetophobia,rhytiphobia,lepidophobia,lutraphobia,vestiphobia,geniophobia,genuphobia,bananaphobia
nephophobia

play | Name a punctuation mark or symbol | storm
period=full stop,comma,question mark,exclamation mark=exclamation point
semicolon,ampersand=and sign,hashtag=pound sign=hash=number sign=octothorpe
colon,apostrophe,quotation mark=quote marks=speech marks=quotation marks=quotes=inverted commas,hyphen,dash,parentheses=brackets=parenthesis=bracket,at sign=at symbol,asterisk=star,slash=forward slash
ellipsis,em dash,en dash,backslash,percent sign=percent,dollar sign,tilde,underscore,caret,plus sign=plus,equals sign=equals,square brackets,curly brackets=braces=curly braces=brace,bullet=bullet point,copyright=copyright symbol,accent,umlaut,cedilla,pipe=vertical bar,trademark,degree symbol=degree sign,ditto mark=ditto,less than,greater than
dagger=obelus=obelisk,double dagger=diesis,pilcrow=paragraph mark,section sign=silcrow=section,guillemets=guillemet=angle quotes,manicule,interpunct=middle dot,asterism,fleuron=hedera,lozenge,prime,double prime,inverted question mark,inverted exclamation mark,numero sign=numero,tie=undertie,solidus,virgule,angle brackets=chevrons,diaeresis=dieresis,macron,breve,circumflex,acute,grave,ogonek,caron=hacek,tick=check mark,registered trademark=registered,per mille=per mil,irony mark=percontation point,snark mark,sarcmark,exclamation comma,question comma,love point,certitude point,doubt point,authority point,acclamation point,komejirushi=reference mark,therefore sign=therefore,because sign,tironian et,index,swung dash,figure dash,horizontal bar,double hyphen,paragraphos,punctus elevatus,distinctio,coronis,diple,ano teleia,danda,okina
interrobang

play | Name a type of hat | storm
baseball cap=cap,cowboy hat=stetson,top hat,beanie
fedora,sombrero,beret
bowler=derby=bowler hat,bucket hat,sun hat=sunhat,hard hat,straw hat,visor,snapback,chef's hat=toque=chef hat,party hat,santa hat,witch hat=witch's hat,helmet,winter hat=woolly hat,crown
trilby,flat cap=newsboy cap=newsboy=paddy cap,panama hat=panama,turban,fez,deerstalker,bonnet,trucker hat=trucker cap,tricorn=tricorne=pirate hat,bobble hat=pom pom hat=pompom hat,mortarboard=graduation cap,ushanka,beanie propeller=propeller hat,trapper hat=trapper,boater,pork pie hat=pork pie,ten-gallon hat,kippah=yarmulke,balaclava,tam o'shanter=tam,fascinator,swim cap=swimming cap,shower cap,nightcap,floppy hat,dunce cap=dunce hat,nurse cap,bandana,fishing hat,tiara,earflap hat,toque blanche
homburg,cloche,pillbox=pillbox hat,akubra,bicorne=bicorn,busby,bearskin,pith helmet,shako,kepi,mitre=miter,biretta,zucchetto,papakha,campaign hat,slouch hat,boonie hat,sou'wester,tyrolean hat=alpine hat=tyrolean,ascot cap,ivy cap,balmoral,glengarry,garrison cap=side cap,peaked cap,cocked hat,phrygian cap=liberty cap,capotain=pilgrim hat,cavalier hat,gaucho hat,chullo,conical hat=rice hat=non la,songkok=peci,kufi,taqiyah,gandhi cap,pakol,karakul,keffiyeh,shtreimel,hennin,wimple,coif,skullcap,cartwheel hat,picture hat,breton hat,capeline,tuque,petasos,pileus,galero,kalpak,fontange,juliet cap,mobcap=mob cap,poke bonnet,sailor hat=dixie cup hat,bycocket=robin hood hat,whoopee cap=jughead hat,umbrella hat,opera hat=gibus,stovepipe hat=stovepipe,wideawake,planter's hat,smoking cap,aviator hat=aviator,jockey cap,cricket cap=baggy green,monmouth cap,kolpik,spodik,salakot,gat,futou,mianguan,eboshi,papal tiara,camauro,baker boy=baker boy hat,war bonnet,montera,montecristi,bashlyk,budenovka,buff
barretina

play | Name a martial art or combat sport | storm
karate,taekwondo,judo,boxing,kung fu
jiu-jitsu=jujitsu=brazilian jiu-jitsu=bjj=ju jitsu,krav maga,mma=mixed martial arts
wrestling,kickboxing,muay thai=thai boxing,tai chi,fencing,sumo=sumo wrestling,kendo,aikido
capoeira,ninjutsu=ninjitsu,wing chun,jeet kune do,sambo,hapkido,greco-roman=greco-roman wrestling,freestyle wrestling,wushu,archery,jousting,savate,bare-knuckle boxing,cage fighting,pro wrestling
kali=arnis=eskrima=escrima,silat=pencak silat,systema,bojutsu,iaido,kyudo,naginatajutsu=naginata,kenjutsu,shaolin=shaolin kung fu,shotokan,kyokushin,goju-ryu,wado-ryu,shito-ryu,lethwei,sanda=sanshou,baguazhang=bagua,xingyiquan=xing yi,hung gar,drunken fist=drunken boxing,tang soo do,taekkyon=taekkyeon,kalaripayattu=kalari,vale tudo,shoot wrestling,shootboxing,catch wrestling,glima,bartitsu,pankration,hema=historical european martial arts,la canne=canne de combat,lua=kapu kuialua,dambe,lutte traditionnelle=laamb,kurash,pehlwani=kushti,malla-yuddha,gatka,varma kalai=adimurai,silambam,bokator,pradal serey,vovinam,tomoi,yaw-yaw,combat sambo,shuai jiao,mongolian wrestling=bokh,oil wrestling=yagli gures,ssireum,schwingen,cornish wrestling,backhold=scottish backhold,coreeda,ju-kendo=jukendo,kuk sool won,kajukenbo,american kenpo=kenpo=kempo,shorinji kempo,daito-ryu=daito-ryu aiki-jujutsu,taido,nippon kempo,choy li fut,northern praying mantis=praying mantis,white crane,bajiquan,eagle claw,leopard kung fu,zui quan,wrestling folkstyle=folkstyle wrestling,quarterstaff,singlestick,buhurt,slap fighting,chess boxing=chessboxing,nguni stick-fighting=stick fighting,engolo,donga,musangwe,moraingy=moringue,okichitaw,limalama,sipalki=sipalki-do,rough and rumble=rough and tumble,defendu,mcmap,keysi=keysi fighting method,zipota,juego del palo,jogo do pau,chidaoba,hwa rang do,jodo,hojojutsu,battojutsu
tahtib

play | Name a Winter Olympics sport or event | storm
skiing=alpine skiing=downhill=downhill skiing,snowboarding=snowboard,ice skating=figure skating,ice hockey=hockey
curling,bobsled=bobsleigh,luge
speed skating,ski jumping,cross-country skiing=cross country,ski jump
skeleton,biathlon,slalom,giant slalom,halfpipe,ice dancing=ice dance,freestyle skiing,short track=short track speed skating,moguls,pairs skating=pairs
nordic combined,super-g,ski mountaineering=skimo,slopestyle,big air,snowboard cross,ski cross,aerials,parallel giant slalom,dual moguls,mass start,team pursuit,alpine combined=combined,monobob,skiathlon,team sprint,relay,large hill,normal hill,mixed doubles curling=mixed doubles,two-man bobsleigh=two-man=two-woman,four-man bobsleigh=four-man,team relay,team event,parallel slalom,ski ballet=acroski,speed skiing,bandy,skijoring,sled dog racing=dog sledding,ice stock sport=eisstock,singles,doubles luge=doubles,sprint,pursuit,individual
military patrol

play | Name a sport played with a ball
football=american football,soccer=association football,basketball,baseball,tennis
golf,volleyball,cricket
rugby=rugby union=rugby league,softball,ping pong=table tennis,bowling=ten pin bowling,lacrosse,dodgeball,water polo,pool=billiards,snooker,field hockey=hockey,handball,kickball,netball,squash,beach volleyball,pickleball
croquet,racquetball,polo,rounders,bocce=boccia=bocce ball,petanque=boules,wiffle ball,t-ball=tee ball,four square,wallyball,foosball=table football,futsal,paddle tennis,padel,australian rules football=aussie rules=afl,gaelic football,hurling,floorball,lawn bowls=bowls,stickball,mini golf=crazy golf,tetherball,flag football,canadian football,skee-ball,beer pong,spikeball=roundnet,beach soccer,wheelchair basketball,polo crosse=polocrosse,quidditch=quadball,paintball,juggling
jai alai=pelota=basque pelota,sepak takraw=kick volleyball,camogie,shinty,bandy,korfball,real tennis=court tennis,fives=eton fives=rugby fives,goalball,cycle ball,bossaball,slamball,tchoukball,kinball=kin-ball,rink hockey=roller hockey=quad hockey,canoe polo,kayak polo,elephant polo,bicycle polo=bike polo,cuju,calcio storico=calcio fiorentino,pato,horseball,ulama,mesoamerican ballgame,pesapallo,brannboll,stoolball,vigoro,oina,lapta,kilikiti,fistball,faustball,pallone,frescobol,matkot,rackets=racquets,soft tennis,platform tennis,carom=carom billiards,bagatelle,trap ball,knattleikr,shrovetide football,ba game=kirkwall ba,cornish hurling,harpastum,kemari,chinlone,ringball,intercrosse,box lacrosse,underwater rugby,motoball,auto polo,push ball=pushball,teqball,footgolf,footvolley,cageball,newcomb ball,gateball,skittles,candlepin=candlepin bowling,duckpin=duckpin bowling,five-pin bowling,ninepin=nine-pin bowling,irish road bowling=road bowling,klootschieten,angleball,international rules=international rules football,cestoball,speedball,la soule,mob football,blind football,powerchair football,walking football
yubi lakpi

play | Name a yoga pose | storm
downward dog=downward facing dog,child's pose,tree=tree pose=vrksasana,cobra
lotus=padmasana,warrior=warrior 1=warrior i=virabhadrasana,corpse=savasana=shavasana
upward dog=upward facing dog,cat cow=cat=cow,plank,warrior 2=warrior ii,warrior 3=warrior iii,mountain=mountain pose=tadasana,triangle=trikonasana,bridge,pigeon,happy baby,headstand=sirsasana,handstand
crow=bakasana,chair=utkatasana,boat=navasana,camel=ustrasana,half moon=ardha chandrasana,bow=dhanurasana,sphinx,eagle=garudasana,chaturanga,dancer=natarajasana,wheel=urdhva dhanurasana,forward fold=uttanasana,seated forward fold=paschimottanasana,shoulder stand=shoulderstand=sarvangasana,plow=plough=halasana,butterfly=bound angle=baddha konasana,side plank=vasisthasana,fish=matsyasana,easy pose=sukhasana,splits=hanumanasana=monkey,reverse warrior,low lunge=anjaneyasana,high lunge,frog,garland=malasana,extended side angle=side angle,dolphin,sun salutation,cow face=gomukhasana,locust=salabhasana,hero=virasana,staff=dandasana,goddess
firefly=tittibhasana,scorpion=vrschikasana,peacock=mayurasana,king pigeon=rajakapotasana,wild thing=camatkarasana,lizard,thread the needle,pyramid=parsvottanasana,half lord of the fishes=ardha matsyendrasana,humble warrior,peaceful warrior,reclining hero=supta virasana,noose=pasasana,heron=krounchasana,eight-angle pose=eight angle=astavakrasana,flying pigeon=eka pada galavasana,crane,side crow=parsva bakasana,tortoise=kurmasana,bird of paradise=svarga dvijasana,compass=parivrtta surya yantrasana,gate=parighasana,legs up the wall=viparita karani,half frog,revolved triangle,head to knee=janu sirsasana,wide-legged forward bend=prasarita padottanasana,knees to chest=apanasana,puppy=uttana shishosana,rabbit=sasangasana,feathered peacock=pincha mayurasana=forearm stand,shooting bow=akarna dhanurasana=archer,hand to big toe=utthita hasta padangusthasana,cradle,yogi squat,marichi's pose=marichyasana,sleeping swan,mermaid,sugarcane,horse=vatayanasana,cockerel=rooster=kukkutasana,shoulder pressing pose=bhujapidasana,elephant trunk,sage koundinya=koundinyasana,big toe pose=padangusthasana,gorilla=padahastasana,lion=simhasana,crocodile=makarasana,sleeping yogi=yoganidrasana,destroyer of the universe=bhairavasana,little thunderbolt=laghu vajrasana,thunderbolt=vajrasana,supine twist,grasshopper=dragonfly=maksikanagasana,chin stand=ganda bherundasana,embryo=garbha pindasana
visvamitrasana=pose dedicated to visvamitra

everyday | Name something with a zipper | storm
jacket=coat,jeans,backpack,pants=trousers,hoodie
suitcase=luggage,tent,purse=handbag=bag
sleeping bag,dress,boots=boot,wallet,pencil case,skirt,shorts,duffel bag=gym bag,sweater=jumper=sweatshirt,lunch box=lunch bag
wetsuit,onesie,jumpsuit,garment bag,makeup bag=toiletry bag=wash bag,cushion=pillow=cushion cover=pillowcase,fanny pack=bum bag,laptop bag=laptop case,mattress cover=mattress protector=mattress,guitar case=instrument case,briefcase,snowsuit=ski suit,fleece,tracksuit,life jacket=life vest,duvet cover,glove=gloves
spacesuit,body bag,hazmat suit,baby sleep sack=sleep sack,tote,pop-up canopy=gazebo,binder,cd case=cd wallet,bean bag=beanbag,sofa cover=couch cushion=sofa cushion,catsuit,leather jacket,corset,romper,chaps,golf bag,diaper bag=nappy bag,cooler bag=cooler,car seat cover=seat cover,convertible roof=convertible top,flight suit,fencing jacket,camera bag,violin case,stroller cover=pram=stroller,motorcycle suit=racing suit,cargo pants,leggings,tennis bag,jewelry case=jewellery case,sewing kit,shoe bag,ziploc bag=ziploc=freezer bag,costume=mascot costume,straitjacket,bivvy=bivy sack,dry suit=drysuit,greenhouse cover=greenhouse,mosquito net,punching bag
bouncy castle

everyday | Name something that has teeth but can't bite | storm
comb,saw,zipper=zip,gear=cog
fork,key,rake
chainsaw,hairbrush=brush,dentures=false teeth,skull,statue
bear trap=trap,bread knife=serrated knife=knife,hacksaw,sprocket,jack-o'-lantern=pumpkin,circular saw=saw blade,stamp=postage stamp,hair clip=claw clip,fossil,skeleton,excavator=digger=digger bucket,velcro
pinking shears,ratchet,rack and pinion=rack,rotary cutter,garden fork,harrow,tiller=rototiller,crampon,ice skate toe pick=toe pick=ice skate=figure skate,tape dispenser,cling film box=foil box=cling film dispenser,timing belt,chainring=bicycle chainring,cassette=bike cassette,leaf=dandelion=leaves,pliers,wrench=pipe wrench,file,rasp,paper shredder=shredder,winch,clockwork=clock=watch,meat tenderizer,trowel=notched trowel,cheese grater=grater,music box comb,winding gear,worm gear,dental mould=dental model=dental mold,typodont,denture,mannequin,mask=halloween mask,wind-up teeth=chattering teeth,crocodile clip=alligator clip,plastic knife,steak knife,pizza cutter,escalator=escalator step,flea comb=nit comb,plow=plough,backhoe,ski binding,hole punch,loom reed,cog railway=rack railway,screw,starter ring=flywheel,castle=battlements
music box

everyday | Name something that comes in pairs | storm
shoes=shoe,socks=sock,gloves=glove,earrings=earring,eyes=eye
twins=twin,scissors,chopsticks=chopstick
pants=trousers,glasses=spectacles,boots,ears=ear,hands=hand,feet=foot,jeans,dice=die,mittens=mitten,legs=leg,arms=arm,lungs=lung,kidneys=kidney,headphones=earbuds=airpods,sunglasses,shorts,sneakers=trainers
skis=ski,ice skates=skates=roller skates,cufflinks=cufflink,tweezers,pliers,binoculars,crutches=crutch,handcuffs=cuffs,bookends=bookend,salt and pepper shakers=salt and pepper,flip flops=sandals,high heels=heels,slippers,eyebrows=eyebrow,wings=wing,drumsticks=drumstick,speakers=speaker,windshield wipers=windscreen wipers=wipers,knees=knee,nostrils=nostril,curtains=drapes,lips=lip,pajamas=pyjamas,contact lenses=contacts=contact lens,walkie talkies=walkie talkie,cymbals,dumbbells=dumbbell,tights=stockings,underwear=boxers,playing cards=cards=pocket aces=aces
maracas,castanets,stilts=stilt,ballet shoes=pointe shoes,oars=oar=paddles,shin guards=shin pads=shin pad,knee pads=elbow pads,stirrups=stirrup,saddlebags=panniers=saddlebag,swim fins=flippers=fins,ski poles=trekking poles=ski pole,chromosomes=chromosome,base pairs=dna=dna bases,electrons=electron,antlers=antler,tusks=tusk,ovaries=ovary,testicles=testicle=balls,shears,clogs,lovebirds=lovebird,parentheses=brackets=quotation marks,magnetic poles=poles,parents=couple,shoelaces=shoelace=laces,ear plugs=earplugs=earplug,bicycle pedals=pedals,stereo speakers,cherries,double doors=saloon doors,goalposts=goal posts=goals,epaulettes=epaulette,spurs=spur,snowshoes=snowshoe,tonsils=tonsil,suspenders=braces,shoulder pads,figure skaters=pairs skaters,bongos=bongo,forceps,calipers,tongs,nunchucks=nunchaku,tennis partners=doubles partners,wedding rings=rings,adrenal glands=adrenal gland,breasts=boobs,cheeks=cheek,elbows=elbow,thumbs=thumb,shoulders=shoulder,jumper cables,tassels,castors,swans,pistols=dueling pistols,pigtails=pigtail
quantum entangled particles=entangled particles

everyday | Name something that spins | storm
wheel,top=spinning top,fan,earth=globe=world,record=vinyl=lp
ballerina=dancer,washing machine,fidget spinner
merry-go-round=carousel=roundabout,windmill,dreidel,propeller=helicopter blade=helicopter=rotor,planet,basketball,roulette wheel=roulette,ferris wheel,cd=dvd=compact disc,ceiling fan,tornado,tire=tyre
wind turbine,yo-yo=yoyo,dryer=tumble dryer,figure skater=ice skater,blender,hard drive=hard disk,turntable=record player,pottery wheel=potter's wheel,office chair=swivel chair=chair,hurricane,beyblade,frisbee,salad spinner,coin,drill,lazy susan,revolving door=revolving doors,gyroscope,disco ball,bottle,microwave plate=microwave turntable=microwave,teacups=teacup ride=teacups ride,wheel of fortune,cotton candy machine,rolling pin,spinning wheel,car wheel,bicycle wheel,moon,sun
centrifuge,electron,pulsar,neutron star,black hole,galaxy=milky way,turbine=jet engine,flywheel,water wheel=watermill,weather vane=weathervane,pinwheel,whirling dervish=dervish,cement mixer=concrete mixer,spit=rotisserie=kebab=doner kebab,lathe,crankshaft,axle,gear=cog,anemometer,maglev,rattleback=celt,tilt-a-whirl,gravitron,breakdancer,bowling ball,cricket ball=tennis ball,golf ball,football=american football,bullet,curling stone,boomerang,lasso=lariat,baton,poi,hula hoop,nunchucks,plate=spinning plate,diabolo,ship's wheel=steering wheel,combination lock,rotary phone dial,record deck,cassette=cassette tape=tape reel,film reel,lighthouse lamp=lighthouse,police light=siren light,barber pole=barber's pole,food processor,whisk=electric whisk=mixer,electric toothbrush,circular saw=saw,sander,angle grinder,lawnmower blade=lawnmower,garden sprinkler=sprinkler,revolver cylinder,mouse wheel=scroll wheel,loading icon=loading wheel,rock tumbler,space station,satellite,asteroid=comet,water in a drain=whirlpool,prayer wheel,spindle,bobbin,dradle,zoetrope,phenakistiscope,tumble weed=tumbleweed,sycamore seed=maple seed=helicopter seed,spinning jenny,dvd player,ice cream machine
teetotum

everyday | Name something you can ride
bike=bicycle,horse,roller coaster=rollercoaster,bus,motorcycle=motorbike
skateboard,scooter,elephant
train,car,camel,wave=surfboard,donkey,escalator=elevator=lift,unicycle,subway=metro=underground=tube,ferris wheel,boat,pony,snowboard,bull=mechanical bull,carousel=merry-go-round,taxi=cab=uber,plane=airplane=aeroplane,jet ski
tricycle,tandem=tandem bike,moped=vespa,atv=quad bike=quad=four wheeler,segway,snowmobile,sled=toboggan=sleigh,hoverboard,tram=streetcar=trolley,ferry,chairlift=ski lift,zip line=zipline,gondola=cable car,ostrich,mule,magic carpet=carpet,broomstick=broom,dragon,golf cart,go-kart,helicopter,hot-air balloon=balloon,mobility scooter,rickshaw=tuk tuk,wagon=cart=carriage,water slide=slide,dolphin,llama=alpaca,bumper car=dodgem,shopping cart=shopping trolley,lawnmower=ride-on mower=riding mower,tractor,seesaw,swing,ski=skis,electric scooter=e-scooter,unicorn,tiger,kayak=canoe,raft,truck=lorry
penny-farthing,monorail,funicular,dog sled=dogsled,luge,bobsled=bobsleigh,banana boat,yak,water buffalo=buffalo,zebra,sheep=ram,pig,giraffe,ox,reindeer,whale,turtle=tortoise,seahorse,hippogriff,griffin,pegasus,centaur,space hopper=hoppity hop,pogo stick,rocking horse,hobby horse,motorized suitcase,sandworm,rodeo bronco=bronco,moving walkway=travelator,longboard,bodyboard=boogie board,paddleboard=stand up paddleboard,wakeboard,kiteboard=kitesurf,windsurfer=windsurf board,hang glider,paraglider,jet pack=jetpack,space shuttle=rocket=spaceship,submarine,hydrofoil,hovercraft,airboat,rollerblades=roller skates,recumbent bike=recumbent,sidecar,bmx,mountain bike,dirt bike,trike,exercise bike=peloton,mustang,shetland pony,stagecoach,sulky,horse and buggy=buggy,chariot,palanquin=sedan chair=litter,handcar,dune buggy,combine harvester=combine,forklift,steamboat=paddle steamer,hay ride=hayride=hay wagon,log flume,drop tower,pirate ship,snow tube=inner tube=tube ride,sandboard,velociraptor=dinosaur,goat,cow,falkor,appa,chocobo,yoshi,warg,bantha,tauntaun,dumbwaiter,pedalo=swan boat
paternoster

everyday | Name something you might find in a glove compartment | storm
gloves=glove,registration=car registration,napkins=napkin=tissues=kleenex,insurance=insurance card=insurance papers,manual=owner's manual=car manual
map=maps=atlas,sunglasses,gun=pistol
pen=pens=pencil,flashlight=torch,gum=chewing gum,phone charger=charger=cable=usb cable,tire gauge=tyre gauge=pressure gauge,hand sanitizer=sanitizer,receipts=receipt,mints=mint=tic tacs,change=coins=money=cash,first aid kit,parking ticket=ticket=tickets,masks=mask=face mask
ketchup packets=ketchup=sauce packets=condiments,cds=cd,lotion=hand cream,lip balm=chapstick,wet wipes=wipes=baby wipes,sunscreen=sun cream,band-aids=band-aid=plasters,snacks=candy=granola bar=sweets,tampons=tampon=pads,medicine=aspirin=ibuprofen=painkillers=pills,garage door opener,notepad=notebook=paper,air freshener,screwdriver=tools=multitool,knife=pocket knife=swiss army knife,ice scraper,lighter=matches,cigarettes=cigarette=vape,keys=spare key=key,toll pass=ezpass=e-zpass,parking permit=disabled badge=parking pass=blue badge,gps=sat nav=satnav,glasses=glasses case=reading glasses,umbrella=poncho,comb=hairbrush=brush,hair ties=hair tie=scrunchie,deodorant,perfume=cologne,batteries,wallet,straws=straw=plastic cutlery=plastic forks=spork,service records=service book=maintenance records,condom=condoms,gift card=gift cards=coupons,dashcam=dash cam
fuses=fuse,window breaker=escape hammer=seatbelt cutter,wheel lock key=lug nut key=locking wheel nut,cassette=cassettes=tapes,aux cord,bluetooth adapter,tweezers=nail clippers,nail file,pepper spray=mace,road flare=flare,whistle,duct tape=tape,zip ties,rubber bands,safety pins,sewing kit,dog bags=poop bags,dog treats,golf tees=golf ball,fishing license,library card,business cards=business card,sticky notes=post-its,shopping bag=plastic bag=bags,shopping list,love letter=letter,photo=photographs=photos,rosary,rabbit's foot=lucky charm,dead spider=spider,crumbs,old french fries=french fries=fries,alcohol=whiskey=flask,breathalyzer=breathalyser,passport,birth certificate,speeding ticket,bill of sale=title=car title,accident report form,inspection certificate=mot certificate,warning triangle,reflective vest=hi vis vest,cloth=microfiber cloth=rag,tire repair kit,bulb=spare bulb,earplugs=headphones=earbuds,calculator,tape measure,toothpicks=toothpick,toothbrush=toothpaste,eye drops,makeup=lipstick=mascara,mirror,bottle opener=corkscrew,playing cards,diary=mileage log=logbook,parking disc,trolley coin=trolley token,stamps,camera=disposable camera,yo-yo,crayons=crayon,toy=toy car=mcdonald's toy,hand warmers,walkie talkie,compass
driving gloves

everyday | Name a car brand that isn't American | storm
toyota,honda,bmw,mercedes-benz=mercedes=benz,ferrari
audi,volkswagen=vw,lamborghini
porsche,nissan,hyundai,kia,mazda,subaru,volvo,lexus,jaguar,bentley,rolls-royce,land rover=range rover,mini=mini cooper,mitsubishi,fiat
acura,infiniti,suzuki,maserati,bugatti,aston martin,alfa romeo,mclaren,peugeot,renault,saab,genesis,citroen,skoda,byd,isuzu,smart,lotus,polestar
seat,opel,vauxhall,dacia,lancia,koenigsegg,pagani,scion,daewoo,daihatsu,tata,mahindra,lada,geely,great wall=gwm,cupra,mg,morgan,rover,austin,austin-healey,triumph,hillman,reliant,tvr,caterham,ariel,alpine,ds,simca,panhard,delahaye,abarth,iveco,de tomaso,autobianchi,wiesmann,maybach,borgward,trabant,wartburg,nsu,dkw,rimac,zastava=yugo,tatra,moskvitch,gaz,uaz,volga,ssangyong=kg mobility,samsung=renault samsung,datsun,mitsuoka,holden,chery,nio,xpeng,li auto,saic,wuling,haval,hongqi,zeekr,lynk and co,xiaomi,faw,changan,maruti=maruti suzuki,hindustan,force,proton,perodua,vinfast,togg,ineos,noble,bristol,jensen,riley,wolseley,singer,sunbeam,daimler,spyker,donkervoort,gumpert,brabus,alpina,ruf,facel vega,hispano-suiza,pegaso,isotta fraschini,matra,talbot,venturi,ligier,microcar,aixam,man,scania,omoda,jaecoo,leapmotor,messerschmitt,isetta,goggomobil
bond

everyday | Name a brand with an animal in its logo | storm
puma,lacoste,ferrari,twitter,jaguar
red bull,lamborghini,duolingo
firefox=mozilla firefox,wwf=world wildlife fund,playboy,ram=dodge ram=dodge,dove,peugeot,penguin=penguin books=puffin,american eagle=american eagle outfitters,angry birds,porsche,ford mustang=mustang,bacardi,nbc,geico
hollister,abercrombie and fitch=abercrombie,tripadvisor,mailchimp,ralph lauren=polo=polo ralph lauren,red lobster,panda express,greyhound,qantas,john deere,github,docker,linux=tux,bluesky,duckduckgo,evernote,hootsuite,mgm,hermes,burberry,coach,camel,chick-fil-a,tiger beer=tiger,cheetos,aflac,swarovski,cathay pacific,american airlines,wells fargo,starkist,bumble bee=bumble bee tuna,bumble,baidu,peacock,hello kitty,pandora,gorilla glue=gorilla,rspca=aspca=humane society,frosted flakes
toblerone,nestle,alfa romeo,abarth,barclays,lloyds=lloyds bank,ing,merrill lynch=merrill,le coq sportif,kangol,slazenger,fjallraven,jack wolfskin,original penguin,vineyard vines,hush puppies,longchamp,grey goose,famous grouse,kingfisher,tusker,yuengling,lowenbrau,goose island,mysql,python,php,postgresql,thunderbird,msn,hmv,rca,lufthansa,japan airlines=jal,turkish airlines,singapore airlines,garuda indonesia=garuda,frontier=frontier airlines,saab,huy fong=huy fong sriracha=sriracha,royal bank of canada=rbc,crocs,black cat,wolverine,moosejaw,moosehead,crocodile=crocodile garments,paul frank,a bathing ape=bape,southern tide,marc ecko=ecko unltd=ecko,psycho bunny,brooks brothers,buffalo trace,buffalo wild wings,longhorn steakhouse=longhorn,hooters,foster farms,laughing cow=the laughing cow,elsie=borden,swan=swan vestas,bear=bear naked,mammut,salewa,wild turkey,white horse,yellow tail,scania,proton,mustang jeans,turtle wax,turtle beach,wise=wise snacks,owl labs,osprey,animal planet,dolphin=dolphin emulator,gazelle,impala=chevrolet impala,elmer's=elmer's glue,caribou coffee,black dog,big dogs,lyle's golden syrup=tate and lyle
paul and shark

everyday | Name a candy bar or chocolate bar
snickers,kit kat=kitkat,twix,hershey's=hershey,milky way
reese's=reese's peanut butter cup,three musketeers=3 musketeers,butterfinger
crunch=nestle crunch,mars=mars bar,almond joy,baby ruth,payday,toblerone,cadbury dairy milk=dairy milk=cadbury,mounds,100 grand,galaxy=dove
bounty,aero,lion=lion bar,crunchie,flake,krackel,mr goodbar,york peppermint patty=york,heath=heath bar,skor,take 5=take five,5th avenue=fifth avenue,whatchamacallit,milka,ritter sport,kinder bueno=bueno,kinder,yorkie,double decker,wispa,twirl,boost,ghirardelli,lindt=lindor,cookies and cream=hershey's cookies n creme=cookies n creme,oh henry,zero=zero bar,feastables=mrbeast bar=mr beast bar,dubai chocolate=dubai chocolate bar,rolo,charleston chew,fast break,nutrageous,topic,picnic,freddo,terry's chocolate orange,milkybar
clark bar=clark,zagnut,sky bar,chunky,goldenberg's peanut chews=peanut chews,abba-zaba,big hunk,look,rocky road,idaho spud,cherry mash,goo goo cluster=goo goo,mallo cup=mallo cups,valomilk,chick-o-stick,bit-o-honey,big turk,coffee crisp,mr big,caramilk,wunderbar,eat-more,cherry ripe,violet crumble,time out,moro,perky nana,pinky,whittaker's,tony's chocolonely,daim=dime bar,japp,kvikk lunsj,marabou,fazer,plopp,tunnock's caramel wafer=tunnocks,penguin,club,fry's chocolate cream=chocolate cream,fry's turkish delight=turkish delight,fudge=cadbury fudge,curly wurly,starbar=star bar,ripple,drifter,toffee crisp,caramac,fuse,texan,marathon,cabana,secret,spira,snowflake,dream,nuts,balisto,duplo,hanuta,knoppers,sublime,savoy,bubu lubu,carlos v,crispy crunch,jersey milk,wonka bar=wonka,willy wonka bar,unreal,hu,green and black's,divine,bournville,old jamaica,moser roth,bar none,reggie bar=reggie!,powerhouse,seven up bar=7 up,chicken dinner=chicken dinner bar,full dinner,whole nut,fruit and nut,wispa gold,peppermint crisp,tempo,lunch bar,kit kat chunky,prince polo,princessa,alenka,polly waffle
u-no

everyday | Name a breakfast cereal
cheerios,frosted flakes=frosties,froot loops=fruit loops,lucky charms,corn flakes=cornflakes
cinnamon toast crunch,cocoa puffs,fruity pebbles
rice krispies,raisin bran,cap'n crunch=captain crunch,trix,cocoa pebbles,honey nut cheerios,special k,chex=rice chex=corn chex,honey bunches of oats,frosted mini-wheats=mini wheats,wheaties,kix,life,apple jacks,reese's puffs,granola,oatmeal=porridge,muesli
grape-nuts,golden grahams,cookie crisp,corn pops,count chocula,honeycomb,golden crisp,shredded wheat,weetabix,coco pops,cocoa krispies,crispix,total,honey smacks,bran flakes=all-bran,oreo o's,krave,french toast crunch,honey nut chex,shreddies,crunchy nut=crunchy nut cornflakes,coco shreddies,alpha-bits=alphabits,special k red berries,smorz,peanut butter crunch=peanut butter cap'n crunch
franken berry=frankenberry,boo berry=booberry,fruit brute,yummy mummy=fruity yummy mummy,kashi=kashi golean,puffins=barbara's puffins,magic spoon,waffle crisp,quisp,king vitaman,product 19,basic 4,fiber one,oatmeal squares=quaker oatmeal squares,cracklin' oat bran,great grains,smart start,oatmeal crisp,mueslix,just right,start,golden nuggets,curiously cinnamon=cinnamon grahams,ricicles,sugar puffs=honey monster puffs,oatibix,ready brek,country crisp,jordan's,dorset cereals,alpen,fruit n fibre=fruit and fibre,clusters,lion cereal=lion,nesquik,chocapic,cini minis,milo,nutri-grain,vita brits,weet-bix,sultana bran,ezekiel=ezekiel 4:9,catalina crunch,three wishes,love grown,heritage flakes,koala crisp,gorilla munch,panda puffs,leapin' lemurs,mighty bites,berry berry kix,berry kix,nerds cereal=nerds,donkey kong crunch,pac-man cereal=pac-man,smurf-berry crunch,mr t cereal=mr t,c-3po's=c3pos,urkel-os=urkelos,ice cream cones,rice krispies treats cereal,twinkies cereal,sprinkles cookie crisp,hidden treasures,oj's,cinnamon life,frosted cheerios,multigrain cheerios=multi grain cheerios,chocolate cheerios,apple cinnamon cheerios,cinnamon chex,vanilla chex,blueberry chex,chocolate chex,wheat chex,pops,marshmallow mateys=malt-o-meal,cream of wheat,grits,shredded spoonfuls,uncle sam,kaboom,crispy wheats n raisins,sir grapefellow,baron von redberry,circus fun,dunkaroos,cupcake pebbles,pumpkin spice cheerios
freakies

everyday | Name a social network or messaging app, living or dead | storm
instagram,facebook,tiktok,twitter=x,snapchat
myspace,vine,reddit
youtube,whatsapp,linkedin,discord,tumblr,pinterest,facebook messenger=messenger,telegram,threads,bluesky,bereal,skype
wechat,signal,twitch,msn messenger=msn=windows live messenger,aim=aol instant messenger=aol,google plus=google+,bebo,friendster,mastodon,truth social,imessage,slack,quora,flickr,clubhouse,line,viber,yik yak,kik,musical.ly,nextdoor,parler,foursquare,periscope,zoom,google hangouts=hangouts,groupme,tinder,facetime,substack
icq,livejournal,orkut,weibo=sina weibo,qq=tencent qq,qzone,douyin,kuaishou,xiaohongshu=rednote=red note,kakaotalk=kakao,zalo,vk=vkontakte=vkontacte,odnoklassniki=ok.ru,xing,strava,letterboxd,goodreads,last.fm,deviantart,digg,delicious,stumbleupon,fark,slashdot,4chan,something awful,gab,gettr,minds,mewe,ello,peach,path,google wave,google buzz,houseparty,dubsmash,triller,lemon8,yahoo messenger=yahoo,bbm=blackberry messenger,xanga,piczo,hi5,tagged,sixdegrees=six degrees,classmates=classmates.com,friends reunited,club penguin,habbo=habbo hotel,neopets,gaia online,second life,imvu,ravelry,untappd,hive social=hive,post news,cohost,pillowfort,diaspora,lemmy,misskey,pixelfed,matrix=element,session,threema,wire,wickr,imo,hike,marco polo,microsoft teams=teams,google chat,google meet,meerkat,yo,secret,whisper,ask.fm,formspring,curious cat=curiouscat,ngl,sarahah,tbh,gas,poparazzi,dispo,locket=locket widget,lapse,weverse,vlive,amino,renren,douban,tieba,mixi,ameba,gree,cyworld,studivz,skyrock=skyblog,tuenti,hyves,nasza klasa,draugiem,iwiw,taringa,sharechat,koo,moj,geocities,theglobe,friendfeed,plurk,pownce,jaiku,dodgeball,gowalla,ping=itunes ping,color,app.net=app net,airtime,noplace,sora,spill
makeoutclub

everyday | Name a famous dog, real or fictional | storm
snoopy,scooby-doo,lassie,clifford=clifford the big red dog,toto
air bud=buddy,pluto,goofy
beethoven,marley,bluey,bolt,hachiko=hachi,balto,old yeller,santa's little helper,scrappy-doo,brian griffin=brian,courage=courage the cowardly dog,pongo,perdita,blue,lady,tramp,odie,doge=kabosu,dug,slinky dog=slinky,laika,rin tin tin,cujo,fluffy,marmaduke
gromit,jake=jake the dog,benji,hooch,bingo,frank the pug=frank,copper,max,mcgruff=mcgruff the crime dog,wishbone,spuds mackenzie,ghost,argos=argus,cerberus,ren=ren hoek,spike,zero,muttley,droopy,deputy dawg,huckleberry hound,fang,sirius black=padfoot=sirius,barney,bo,spot,eddie,duke,gidget=taco bell chihuahua=taco bell dog,boo=boo the pomeranian,nipper,shiloh,hank the cowdog=hank,frankenweenie=sparky,comet,chase=chase from paw patrol,marshall,skye,rubble,rocky,zuma,poochie,astro,k9=k-9,milo,krypto=krypto the superdog,cosmo=cosmo the spacedog,isabelle,messi
greyfriars bobby,togo,strelka,belka,bullseye,checkers,fala=falla,stubby=sergeant stubby,smoky,barry,montmorency,timmy,snowy=milou,dogmatix=idefix,rowlf=rowlf the dog,tock,dogtanian,fly,rex=inspector rex,wellard,roly,schmeichel,hairy maclary,bouncer,nana,einstein,verdell,skip=my dog skip,winn-dixie=because of winn-dixie,white fang,buck,bull's-eye,cafall,garm,laelaps,maera,crab,flush,boatswain,peps,pickles,uggie,moose,terry,higgins,strongheart,pal,handsome dan,uga,smokey,reveille,bamse,gelert,just nuisance,red dog,dog on the tuckerbox,shep,owney,igloo,chips,conan,cairo,cupid,sunny,buddy clinton,millie,barney bush,major,champ,commander,him,her,king timahoe,rob roy,heidi,susan,dookie,muick,sandy,holly,willow,seaman,maida,dynomutt,hong kong phooey,mumbly,augie doggie,doggie daddy,mr peabody=peabody,underdog,scamp,trusty,jock,rowdy,dodger,rita,georgette,percy,little brother,chief,rolly,patch,lucky,dante,russell,alpha,beta,gamma,vincent,jack,bear,stella,seymour=seymour asses,brandy,charlie b barkin=charlie barkin=charlie,itchy=itchy itchiford,carface,martha=martha speaks,ribsy,henry's dog mudge=mudge,biscuit,sounder,old dan,little ann,ripper,trouble,jip,diogenes,nop,gnasher,gnipper,pilot,gaspode,dogmeat,d-dog=dd,barkspawn,rush,amaterasu,koromaru,repede,torgal,boney,duck hunt dog=duck hunt,poochy,polterpup
garryowen

everyday | Name a superhero who can't fly | storm
batman,spider-man=spiderman,captain america,hulk=the hulk=incredible hulk,the flash=flash
wolverine,black panther,deadpool
black widow,hawkeye,robin,aquaman,ant-man,daredevil,batgirl,catwoman,mr incredible,elastigirl,green arrow,cyclops,dash,violet=violet parr,the thing=thing,mr fantastic=reed richards
nightwing,punisher=the punisher,luke cage,jessica jones,iron fist,moon knight,shang-chi,she-hulk,beast,nightcrawler,gambit,mystique,kick-ass,hit-girl,blade,ghost rider,winter soldier=bucky=bucky barnes,invisible woman=sue storm,rorschach,the comedian,green hornet=the green hornet,colossus,professor x=professor xavier,frozone,black cat,miles morales,spider-gwen=ghost-spider,spider-woman,quicksilver,kitty pryde=shadowcat,psylocke,hellboy,the tick,captain underpants,mermaid man,barnacle boy,groot,rocket raccoon=rocket,drax,gamora,star-lord,ms marvel=kamala khan,plastic man,darkwing duck,all might,deku=izuku midoriya,saitama=one punch man,ladybug,cat noir,leonardo=ninja turtles=teenage mutant ninja turtles,power rangers=red ranger,black lightning,black canary,arsenal,zorro,kid flash=wally west,batwoman,lone ranger
the question=question,elongated man,huntress,mister terrific=mr terrific,wildcat,jay garrick,impulse=bart allen,spoiler=stephanie brown,orphan=cassandra cain,red hood=jason todd,oracle,speedy,vixen,congo bill,metamorpho,atom=the atom,sandman=wesley dodds,hourman,doctor mid-nite=dr mid-nite,swamp thing,john constantine=constantine,animal man,robotman,elasti-girl=elasti-woman,crazy jane,nite owl,ozymandias,silk spectre,the shadow=shadow,the phantom=phantom,the spirit=spirit,dick tracy,judge dredd,tank girl,witchblade,the crow=crow,savage dragon,the maxx,mockingbird,echo,elektra,misty knight,colleen wing,white tiger,squirrel girl,speedball,tigra,shroud,cloak,dagger,hercules,black knight,quake=daisy johnson,agent venom=venom,madrox=multiple man=jamie madrox,forge,bishop,cable,domino,longshot,jubilee,dazzler,emma frost,iceman,boom-boom,cypher,wolfsbane,magik,x-23=laura kinney,daken,puck,sasquatch,shaman,patriot,kate bishop,stature=cassie lang,scarlet spider=ben reilly,prowler,silk=cindy moon,spider-ham=peter porker,spider-man noir,silver sable,union jack,spitfire,blazing skull,mr furious,the shoveler=shoveler,the bowler=bowler,the blue raja=blue raja,invisible boy,the spleen=spleen,big daddy,red mist,eraserhead=eraser head,froppy=tsuyu asui,red riot=kirishima,todoroki=shoto todoroki,mumen rider,rena rouge,carapace,sharkboy,mystery men,freakazoid,american maid,die fledermaus,toxic avenger=toxie,defendor,crimson bolt,super
matter-eater lad

everyday | Name a movie with a number in the title | storm
101 dalmatians=one hundred and one dalmatians,ocean's eleven=ocean's 11,toy story 2=toy story 3=toy story 4=toy story,fantastic four=the fantastic four,12 angry men=twelve angry men
21 jump street,the sixth sense,se7en=seven
300,10 things i hate about you,2001 a space odyssey=2001,apollo 13,the 40-year-old virgin=40 year old virgin,127 hours,8 mile,13 going on 30,12 years a slave,home alone 2,terminator 2,50 first dates,snow white and the seven dwarfs,1917,three men and a baby,22 jump street,shrek 2
the hateful eight=hateful eight,the magnificent seven=magnificent seven,28 days later,28 weeks later,28 years later,district 9,12 monkeys=twelve monkeys,21,21 grams,500 days of summer,one flew over the cuckoo's nest,four weddings and a funeral,the fifth element=fifth element,2012,17 again,ocean's twelve,ocean's thirteen,ocean's 8=ocean's eight,friday the 13th,ready player one,three billboards outside ebbing missouri=three billboards,30 days of night,16 candles=sixteen candles,9 to 5=nine to five,the 39 steps=39 steps,48 hrs=48 hours,big hero 6,rogue one,fifty shades of grey=50 shades of grey,the hundred-foot journey,cheaper by the dozen,the whole nine yards,dirty dozen=the dirty dozen,i am number four,the 5th wave,10 cloverfield lane,super 8,now you see me 2,men in black 3,blade runner 2049,wonder woman 1984,1408,the number 23=number 23,zero dark thirty,seven psychopaths,seven pounds,seven samurai,four christmases,house of 1000 corpses,a million ways to die in the west,million dollar baby,the three musketeers=three musketeers,three amigos,two weeks notice,one battle after another,one day,27 dresses,102 dalmatians,k-19,u-571,20000 leagues under the sea,around the world in 80 days,the 6th day,air force one,the first wives club=first wives club,fahrenheit 451,1984=nineteen eighty-four,spider-man 2,iron man 2,iron man 3,deadpool 2,jackass number two,john wick chapter 2=john wick 2,frozen 2=frozen ii,the godfather part ii=godfather part ii=godfather 2,back to the future part ii=back to the future 2,rocky ii=rocky 2,creed ii=creed 2,inside out 2,moana 2,paddington 2,despicable me 2,cars 2,cars 3
the 400 blows,8 1/2=eight and a half,butterfield 8,assault on precinct 13,stalag 17,the 7th voyage of sinbad,the seventh seal=seventh seal,the seven year itch=seven year itch,seven brides for seven brothers,the thirteenth floor=13th floor,thirteen,thirteen days,thirteen ghosts=thir13en ghosts,13 hours,25th hour,the 51st state,54,71,42,61,36 hours,3 idiots,3 iron,3:10 to yuma=310 to yuma,three kings,three colours blue=three colors blue,three days of the condor,three identical strangers,three thousand years of longing,two for the road,two lovers,two mules for sister sara,the two popes=two popes,the two towers=lord of the rings the two towers,one hour photo,one false move,one from the heart,one night in miami,one crazy summer,one fine day,five easy pieces,five nights at freddy's,five feet apart,five children and it,the five heartbeats,4 months 3 weeks and 2 days,four rooms,four brothers,four lions,the four feathers,six degrees of separation,six days seven nights,seven years in tibet,eight men out,8mm,8 women,8 heads in a duffel bag,9,nine,nine lives,9 songs,the whole ten yards,10,10000 bc,the ten commandments=ten commandments,ten little indians,ten canoes,12 strong,the 12th man,the 15:17 to paris=15 17 to paris,16 blocks,18 again,20 feet from stardom,20th century women,22 july,24 hour party people,2 fast 2 furious=two fast two furious,2 guns,2 days in paris,2 days in the valley,2046,1900=novecento,1941,1776,1492 conquest of paradise=1492,1922,31,33,35 shots of rum,37 seconds,the 36th chamber of shaolin=36th chamber of shaolin,45 years,47 ronin,47 meters down,50 50,55 days at peking,84 charing cross road,88 minutes,90 minutes in heaven,99 homes,100 rifles,the 100-year-old man who climbed out the window and disappeared,200 cigarettes,633 squadron,thx 1138,20 days in mariupol,five came back,ten,the third man=third man,close encounters of the third kind,the fourth kind,the ninth gate,plan 9 from outer space=plan nine from outer space,the taking of pelham 123=taking of pelham one two three,dial 1119,mr 3000,house of 9,cleo from 5 to 7,passenger 57,slaughterhouse-five=slaughterhouse 5,catch-22,car 54 where are you,lucky number slevin,buffalo 66,summer of 42,airport 1975,airport 77,death race 2000,cherry 2000,transylvania 6-5000,1 2 3=one two three
naked gun 33 1/3=the naked gun 33 1/3=naked gun 33 1/3 the final insult

culture | Name a band or group with a one-word name
nirvana,queen,coldplay,metallica,abba
oasis,radiohead,paramore
aerosmith,blondie,genesis,journey,kiss,muse,weezer,gorillaz,outkast,slipknot,korn,megadeth,evanescence,nickelback,creed,rush,boston,chicago,foreigner,styx,toto,tool,bts,blackpink,u2,migos,hanson,incubus,garbage,sublime,disturbed,nsync,tlc
wham,erasure,eurythmics,europe,poison,ratt,warrant,cinderella,extreme,asia,yes,kansas,heart,supertramp,devo,pixies,pavement,portishead,morcheeba,sade,suede,pulp,blur,elastica,travis,keane,starsailor,elbow,idles,hole,bush,live,filter,staind,godsmack,shinedown,daughtry,skillet,flyleaf,chevelle,seether,pantera,anthrax,slayer,testament,exodus,sepultura,opeth,mastodon,gojira,tesseract,meshuggah,deftones,rammstein,nightwish,ghost,sabaton,kraftwerk,air,phoenix,justice,disclosure,rudimental,chvrches,haim,hinder,lifehouse,embrace,train,sugababes,westlife,boyzone
steps,exo,twice,seventeen,enhypen,aespa,newjeans,itzy,mamamoo,bigbang,shinee,astro,winner,ateez,fugees,salt-n-pepa,aqua,vengaboys,m83,mgmt,beirut,interpol,spoon,wilco,low,television,wire,x,fear,rancid,nofx,pennywise,lagwagon,thursday,thrice,underoath,cream,traffic,free,bread,america,badfinger,hawkwind,focus,can,neu,faust,camel,marillion,caravan,gong,magma,squeeze,madness,ultravox,visage,yazoo=yaz,sparks,roxette,ladytron,goldfrapp,stereolab,slowdive,ride,lush,mogwai,tortoise,slint,earth,sunn=sunn o))),boris,sleep,kyuss,clutch,helmet,melvins,mudhoney,soundgarden,silverchair,ween,cake,phish,moe,lettuce,khruangbin,parcels,jungle,alvvays,wednesday,geese,boygenius,muna,pentatonix,labelle,chic,parliament,funkadelic,cameo,zapp,mandrill,war,santana,redbone,ambrosia,bananarama,berlin,animotion,nena,trio,scorpions,accept,helloween,venom,bathory,mayhem,emperor,death,obituary,cynic,atheist,brujeria,mana,molotov,aventura,menudo,rbd,timbiriche,kneecap,clannad,horslips,runrig,capercaillie,pentangle,planxty,stars,metric,sloan,rheostatics,alabama,sugarland,whitesnake,rainbow,ufo,saxon,sweet,slade,mud,smokie,showaddywaddy,gwar,mudvayne,sevendust,loathe,turnstile,converge,neurosis,isis,pelican,botch,ministry,laibach,swans
hoobastank

culture | Name a US president who served one term or less | storm
jimmy carter=carter,john f kennedy=jfk=kennedy=john kennedy,joe biden=biden
george h w bush=george bush senior=george bush sr=hw bush=bush senior,gerald ford=ford,john adams
herbert hoover=hoover,william howard taft=taft=william taft
john quincy adams=quincy adams,warren g harding=harding=warren harding,james garfield=garfield=james a garfield
andrew johnson,james buchanan=buchanan,james k polk=polk=james polk,franklin pierce=pierce,martin van buren=van buren,chester a arthur=chester arthur=arthur,rutherford b hayes=hayes=rutherford hayes,benjamin harrison,zachary taylor=taylor,john tyler=tyler,millard fillmore=fillmore
william henry harrison

play | Name a Nintendo character
mario,luigi,princess peach=peach,link,yoshi
zelda=princess zelda,donkey kong,pikachu
bowser,toad,kirby,wario,waluigi,daisy=princess daisy,samus=samus aran,king boo=boo,koopa troopa=koopa,goomba,diddy kong
rosalina,ganondorf=ganon,birdo,bowser jr=bowser junior,king dedede=dedede,meta knight,fox mccloud=fox,falco=falco lombardi,ness,captain falcon,isabelle,tom nook,toadette,dixie kong,cranky kong,funky kong,marth,ike,pit,olimar=captain olimar,pikmin,villager,inkling,little mac,jigglypuff,mewtwo,charizard,lucario,greninja,eevee,ash=ash ketchum,shy guy,lakitu,navi,midna,tingle,k k slider=kk slider,dry bones,chain chomp,mii,blooper,hammer bro,snorlax,bulbasaur,charmander,squirtle,mimikyu,gengar,ditto,meowth
king k rool=k rool,professor e gadd=e gadd,cappy,pauline,nabbit,petey piranha,bullet bill,thwomp,whomp,monty mole,wiggler,king bob-omb=bob-omb,ludwig=ludwig von koopa,lemmy=lemmy koopa,iggy=iggy koopa,roy=roy koopa,wendy=wendy o koopa,larry=larry koopa,morton=morton koopa jr,kamek,wart,tatanga,ashley,mona,jimmy t,dribble,spitz,impa,sheik,zant,ghirahim,skull kid,epona,tetra,saria,darunia,ruto=princess ruto,malon,talon,mipha,sidon,revali,daruk,urbosa,beedle,fi,linebeck,kaepora gaebora,happy mask salesman,ridley,mother brain,kraid,dark samus,adam malkovich,metroid,lucina,robin,corrin,byleth,edelgard,dimitri,claude,chrom,tiki,lyn,hector,anna,camilla,tharja,lucas,paula,jeff,poo,porky=pokey minch,giygas,magolor,marx,bandana waddle dee=waddle dee,waddle doo,whispy woods,gooey,rick,kine,coo,adeleine,galacta knight,slippy toad=slippy,peppy hare=peppy,wolf o'donnell=wolf,krystal,general pepper,andross,rob 64,palutena,medusa,hades,viridi,pyrrhon,dr mario,mr game and watch=game and watch,r.o.b.=rob the robot,ice climbers=popo=nana,duck hunt dog=duck hunt,balloon fighter,excitebiker,glass joe,king hippo,soda popinjay,bald bull,mr sandman,super macho man,piston honda,von kaiser,don flamenco,great tiger,doc louis,shulk,pyra,mythra,rex,noah,mio,eunie,elma,fiora,riki,melia,isaac,starfy,sukapon,takamaru,callie,marie,pearl,marina,octoling,dj octavio,shiver,frye,big man,resetti=mr resetti,celeste,blathers,timmy,tommy,redd,gulliver,brewster,kapp'n,mabel,sable,raymond,bob,marshal,harriet,leif,min min,spring man,twintelle,ribbon girl,helix,alph,brittany,charlie,louie,bulborb,rambi,enguarde,expresso,candy kong,wrinkly kong,swanky kong,chunky kong,lanky kong,tiny kong,kiddy kong,baby mario,baby luigi,baby peach,poochy,raphael the raven,honey queen,captain toad,toadsworth,hisstocrat,goombella,vivian,koops,bobbery,mallow,geno,fawful,cackletta,starlow,luma,plessie,orbulon,9-volt,18-volt,kat and ana=kat=ana,dr crygor,lugia,rayquaza,arceus,misty,brock,professor oak,giovanni,jessie,james,cynthia,red,blue,n
stafy

culture | Name an animated movie that isn't Disney or Pixar
shrek,despicable me,kung fu panda,madagascar,minions
spider-man into the spider-verse=into the spider-verse=spiderverse=spider-verse,ice age,how to train your dragon
the lego movie=lego movie,trolls,the boss baby=boss baby,bee movie,megamind,spirited away,coraline,hotel transylvania,sing,the super mario bros movie=super mario bros movie=super mario bros=mario movie,my neighbor totoro=totoro,puss in boots=puss in boots the last wish,rio,the simpsons movie=simpsons movie,the polar express=polar express,the spongebob squarepants movie=spongebob movie=spongebob,kpop demon hunters=k-pop demon hunters,the secret life of pets=secret life of pets,shark tale,anastasia
howl's moving castle,princess mononoke,ponyo,kiki's delivery service,akira,your name,the prince of egypt=prince of egypt,the iron giant=iron giant,the land before time=land before time,cloudy with a chance of meatballs,monsters vs aliens,over the hedge,rise of the guardians,the croods=croods,chicken run,wallace and gromit the curse of the were-rabbit=wallace and gromit=curse of the were-rabbit,the nut job,sausage party,rango,robots,antz,happy feet,surf's up,open season,the mitchells vs the machines=mitchells vs the machines,the wild robot=wild robot,the bad guys=bad guys,the grinch=grinch,the lorax=lorax,horton hears a who,the emoji movie=emoji movie,smurfs=the smurfs,klaus,an american tail=american tail,all dogs go to heaven,balto,spirit stallion of the cimarron=spirit,shrek 2=shrek the third=shrek forever after,madagascar 2=madagascar escape 2 africa,kung fu panda 2,the road to el dorado=road to el dorado,sinbad=sinbad legend of the seven seas,flushed away,corpse bride,monster house,the lego batman movie=lego batman movie=lego batman,across the spider-verse,teenage mutant ninja turtles mutant mayhem=mutant mayhem,captain underpants,storks,isle of dogs,fantastic mr fox,south park bigger longer and uncut=south park movie=south park,migration,demon slayer mugen train=demon slayer=mugen train,charlotte's web,the bob's burgers movie=bob's burgers movie,flow
grave of the fireflies,castle in the sky,nausicaa=nausicaa of the valley of the wind,porco rosso,the wind rises,the boy and the heron=boy and the heron,arrietty=the secret world of arrietty,the cat returns,whisper of the heart,the tale of the princess kaguya=princess kaguya,when marnie was there,pom poko,only yesterday,from up on poppy hill,tales from earthsea,ocean waves,my neighbors the yamadas,perfect blue,paprika,millennium actress,tokyo godfathers,ghost in the shell,ninja scroll,metropolis,steamboy,redline,wolf children,the girl who leapt through time=girl who leapt through time,summer wars,mirai,belle,the boy and the beast,a silent voice,weathering with you,suzume,5 centimeters per second=5 centimetres per second,the garden of words=garden of words,look back,inu-oh,promare,the first slam dunk=first slam dunk,ne zha=nezha,ne zha 2=nezha 2,persepolis,the triplets of belleville=triplets of belleville=belleville rendez-vous,the illusionist,ernest and celestine,my life as a zucchini=my life as a courgette,i lost my body,fantastic planet,loving vincent,the breadwinner=breadwinner,song of the sea,the secret of kells=secret of kells,wolfwalkers,paranorman,kubo and the two strings=kubo,the boxtrolls=boxtrolls,missing link,anomalisa,waltz with bashir,flee,mary and max,memoir of a snail,yellow submarine,watership down,the plague dogs,when the wind blows,the snowman,the last unicorn=last unicorn,the secret of nimh=secret of nimh,thumbelina,the pebble and the penguin,rock-a-doodle,a troll in central park,titan ae,quest for camelot,the swan princess=swan princess,cats don't dance,ferngully=ferngully the last rainforest,once upon a forest,we're back=we're back a dinosaur's story,fievel goes west,the thief and the cobbler=thief and the cobbler,heavy metal,wizards,fritz the cat,american pop,fire and ice,the phantom tollbooth=phantom tollbooth,gay purr-ee,gulliver's travels,a boy named charlie brown,the peanuts movie=peanuts movie,the rugrats movie=rugrats movie,beavis and butt-head do america,jimmy neutron=jimmy neutron boy genius,barnyard,hoodwinked,igor,planet 51,9,the tale of despereaux=tale of despereaux,legend of the guardians,turbo,epic,mr peabody and sherman,home,penguins of madagascar,abominable,spies in disguise,ferdinand,the angry birds movie=angry birds movie=angry birds,sing 2,trolls world tour,orion and the dark,ruby gillman teenage kraken=ruby gillman,dog man,leo,nimona,vivo,wish dragon,over the moon,the willoughbys,the sea beast=sea beast,next gen,entergalactic,the house,guillermo del toro's pinocchio=pinocchio,wendell and wild,the magician's elephant,robot dreams,chico and rita,wrinkles,shaun the sheep movie=shaun the sheep,early man,the pirates band of misfits=pirates band of misfits,arthur christmas,vengeance most fowl,food fight=foodfight!,norm of the north,pokemon the first movie=pokemon,digimon the movie=digimon,the adventures of prince achmed=adventures of prince achmed,transformers one,transformers the movie,my little pony the movie=my little pony,the care bears movie=care bears,the brave little toaster=brave little toaster,batman mask of the phantasm=mask of the phantasm,beowulf,the adventures of tintin=adventures of tintin=tintin,final fantasy the spirits within=final fantasy,the end of evangelion=end of evangelion,cowboy bebop the movie=cowboy bebop,vampire hunter d,sword of the stranger,the wolf house,mad god,funan,marona's fantastic tale,away,it's such a beautiful day
angel's egg

nature | Name a flower that's also a person's first name | storm
rose,lily,daisy,violet
iris,jasmine,poppy
heather,lavender,marigold,dahlia,magnolia
rosemary,petunia,camellia=camelia,hyacinth,veronica,zinnia,primrose,lotus,lilac,clover,aster,azalea,begonia,myrtle,laurel,bluebell,calla,sweet william=william,black-eyed susan=susan
angelica,erica,bryony,tansy,linnea=linnaea,jonquil,narcissus,saffron,senna,acacia,columbine,lantana,valerian,yarrow,cassia,jessamine,melissa,mimosa,oleander,orchid,peony,protea,sorrel,tulip,verbena,viola,wisteria,ixia,plumeria,pansy,gardenia,althea,amaranth,anemone,betony,briar=brier,campion,celandine,daffodil,dianthus,eglantine,gentian,lobelia,malva,marguerite,nigella,snowdrop,cosmos=cosmo,freesia,herb robert=robert,joe pye weed=joe,jacob's ladder=jacob,carnation,forsythia,gloriosa=gloria,hibiscus,arnica,kerria=kerry,sakura=cherry blossom=cherry,vinca,nerine,hepatica,silene,lupin,buttercup,poinsettia,basil,sharon=rose of sharon,reseda,melia,clematis,clivia
amaryllis

kitchen | Name something people put on a hot dog or burger
ketchup=tomato sauce,mustard,cheese=cheddar=american cheese,onion=onions=raw onion,lettuce
bacon,pickles=pickle=gherkin=dill pickle,relish
tomato=tomatoes,mayonnaise=mayo,chili,sauerkraut,bbq sauce=barbecue sauce,grilled onions=fried onions=caramelized onions,jalapenos=jalapeno,avocado=guacamole=guac,hot sauce,egg=fried egg,mushrooms=mushroom
onion rings=onion ring,coleslaw=slaw,special sauce=burger sauce=thousand island=big mac sauce,blue cheese,swiss cheese=swiss,pepper jack,steak sauce=a1,sriracha,ranch,celery salt,hot peppers=sport peppers=peppers=banana peppers,crispy onions,salsa=pico de gallo,honey mustard,aioli=garlic sauce,pineapple,beetroot=beet,salt,pepper=black pepper,nacho cheese=cheese sauce,sour cream,potato chips=chips=crisps,fries=french fries,arugula=rocket,spinach,ham,pastrami,pulled pork,hash brown,truffle=truffle mayo=truffle oil,dijon mustard=dijon,wholegrain mustard,brie,cucumber,spicy mayo=chipotle mayo,worcestershire sauce,horseradish,cream cheese,baked beans=beans,mac and cheese,butter,jam=bacon jam=onion jam,brown sauce=hp sauce,gravy
kimchi,tzatziki,feta,halloumi,goat cheese,gouda,provolone,mozzarella,gruyere,raclette,pesto,chimichurri,wasabi,teriyaki,furikake=seaweed=nori,bonito flakes,remoulade,piccalilli,chutney=mango chutney,peanut butter,foie gras,lobster,crab,shrimp=prawns,smoked salmon,prosciutto,chorizo,salami,pepperoni,spam,corn=elote,cilantro=coriander,parsley,basil,chives=scallions=green onions=spring onions,sprouts=alfalfa,watercress,kale,radish,carrot,capers,olives,giardiniera,sun-dried tomatoes=sundried tomatoes,roasted red pepper=roasted peppers,eggplant=aubergine,zucchini,apple,pear,mango,grape jelly=jelly,cranberry sauce,hummus,falafel,refried beans,tortilla chips,fritos=corn chips,cheetos,doritos,cheese curds,poutine,crumbled potato stix=potato sticks,mashed potato,tartar sauce,buffalo sauce,gochujang,hoisin,soy sauce,peri peri,curry sauce=curry ketchup=curry powder,malt vinegar=vinegar,honey,maple syrup,banana ketchup,yum yum sauce,comeback sauce,alabama white sauce,duck,bone marrow,brisket,meat sauce=coney sauce=chili sauce=sauce,liver pate=pate,oregano,garlic=garlic powder,sesame seeds,sauteed peppers,romaine=iceberg,velveeta,muenster,havarti,limburger,pimento cheese,crushed pineapple
quail eggs=quail egg

world | Name a country that starts with M
mexico,morocco
malaysia,madagascar
mongolia,myanmar=burma,monaco,moldova
malta,montenegro,mali,mozambique
malawi,mauritania,mauritius,maldives,micronesia
marshall islands

world | Name a country that starts with S
spain,south africa
sweden,switzerland
south korea=korea,saudi arabia,singapore,serbia,somalia,sudan,syria
sri lanka,slovakia,slovenia,san marino,samoa,senegal,sierra leone
south sudan,seychelles,sao tome and principe=sao tome,suriname,saint lucia=st lucia,saint kitts and nevis=st kitts and nevis=st kitts,saint vincent and the grenadines=st vincent and the grenadines=st vincent
solomon islands

world | Name a country that starts with B
brazil,belgium
bulgaria,bolivia
bangladesh,bosnia and herzegovina=bosnia,belarus,bahamas
barbados,belize,botswana,burundi
benin,burkina faso,bahrain,bhutan
brunei

world | Name a country that starts with C
canada,china
cuba,colombia
chile,czechia=czech republic,croatia,costa rica
congo=republic of the congo=democratic republic of the congo=dr congo=drc,cote d'ivoire=ivory coast,cambodia,cyprus
cameroon,chad,central african republic=car,cape verde=cabo verde
comoros

world | Name a country that starts with T
thailand
turkey=turkiye
tunisia,tanzania,taiwan
trinidad and tobago=trinidad,tonga,togo
turkmenistan,tajikistan
tuvalu

world | Name a country that starts with A
australia
argentina
austria,afghanistan,algeria
armenia,azerbaijan,albania
andorra,angola
antigua and barbuda=antigua

world | Name a country that starts with G | storm
germany
greece
guatemala,ghana,georgia
gambia,guinea,gabon
guinea-bissau,guyana
grenada

world | Name a country that ends in any letter except A
united states=usa=us=america=united states of america,mexico,france,germany,italy,spain,japan
brazil,united kingdom=uk=great britain=britain,egypt,greece,ireland,sweden,norway,switzerland,portugal,poland
ukraine,israel,iran,iraq,thailand,vietnam,peru,chile,morocco,netherlands=holland,belgium,denmark,finland,iceland,turkey=turkiye,pakistan,afghanistan,philippines,new zealand,singapore,hungary,haiti,dominican republic,honduras,el salvador,ecuador,uruguay,paraguay,sudan,zimbabwe,madagascar,democratic republic of the congo=dr congo=drc=congo,lebanon
jordan,united arab emirates=uae,qatar,kuwait,yemen,nepal,bangladesh,myanmar=burma,laos,taiwan,kazakhstan,uzbekistan,azerbaijan,cyprus,vatican city=vatican=holy see,monaco,luxembourg,belarus,montenegro,kosovo,san marino,liechtenstein,bahamas,barbados,trinidad and tobago=trinidad,belize,fiji,senegal,cameroon,ivory coast=cote d'ivoire,mali,niger,chad,mozambique,sierra leone
malawi,south sudan,djibouti,burundi,gabon,togo,benin,burkina faso,mauritius,seychelles,central african republic=car,republic of the congo=congo brazzaville,guinea-bissau,lesotho,eswatini=swaziland,cape verde=cabo verde,comoros,sao tome and principe=sao tome,suriname,oman,bahrain,maldives,bhutan,brunei,east timor=timor-leste,turkmenistan,kyrgyzstan,tajikistan,saint kitts and nevis=st kitts and nevis=st kitts,saint vincent and the grenadines=st vincent and the grenadines=st vincent,vanuatu,solomon islands,marshall islands,palau,kiribati,nauru
tuvalu

world | Name a country with two or more words in its name
united states=usa=us=america=united states of america,united kingdom=uk=great britain=britain
south africa,south korea=korea,north korea
saudi arabia,new zealand,dominican republic,costa rica,el salvador,democratic republic of the congo=dr congo=drc=congo,united arab emirates=uae,sri lanka,vatican city=vatican=holy see,bosnia and herzegovina=bosnia
north macedonia=macedonia,san marino,trinidad and tobago=trinidad,papua new guinea,ivory coast=cote d'ivoire,sierra leone,south sudan,burkina faso,central african republic=car,republic of the congo=congo brazzaville
equatorial guinea,guinea-bissau,cape verde=cabo verde,sao tome and principe=sao tome,east timor=timor-leste,saint lucia=st lucia,antigua and barbuda=antigua,saint kitts and nevis=st kitts and nevis=st kitts,saint vincent and the grenadines=st vincent and the grenadines=st vincent,solomon islands
marshall islands

world | Name a country with exactly five letters in its name
china,italy
spain,japan
india,egypt,chile,kenya,haiti,ghana
sudan,libya,syria,qatar,yemen,nepal
malta,samoa,tonga,niger,gabon,benin,palau
nauru

world | Name a country with exactly six letters in its name | storm
canada,mexico
france,brazil,russia
greece,sweden,norway,poland,israel,turkey=turkiye,serbia,panama
uganda,rwanda,jordan,kuwait,taiwan,cyprus,monaco,latvia,kosovo
belize,angola,zambia,gambia,guinea,malawi,guyana,bhutan,brunei
tuvalu

world | Name a country with a double letter in its name | storm
russia
greece
morocco,philippines,andorra
cameroon,sierra leone,seychelles
guinea-bissau,saint kitts and nevis=st kitts and nevis=st kitts
marshall islands

world | Name a country with the letter Y in its name | storm
germany,italy
egypt,norway
kenya,turkey=turkiye,malaysia,hungary,uruguay
paraguay,libya,syria,yemen,myanmar=burma
cyprus,vatican city=vatican=holy see,ivory coast=cote d'ivoire,seychelles,guyana
kyrgyzstan

world | Name a country in South America
brazil
argentina
colombia,peru,chile
venezuela,ecuador,bolivia
uruguay,paraguay,guyana
suriname

world | Name a country in North America, counting the Caribbean
united states=usa=us=america=united states of america,canada
mexico,cuba
jamaica,haiti,dominican republic,costa rica,panama,guatemala
honduras,el salvador,nicaragua,bahamas,barbados,trinidad and tobago=trinidad
belize,grenada,saint lucia=st lucia,antigua and barbuda=antigua,dominica,saint kitts and nevis=st kitts and nevis=st kitts
saint vincent and the grenadines=st vincent and the grenadines=st vincent

world | Name a country in Africa that starts with a letter from A to G | storm
egypt,ethiopia
ghana,algeria
democratic republic of the congo=dr congo=drc=congo,cameroon,chad,angola,botswana,gambia
guinea,eritrea,djibouti,burundi,gabon,benin
burkina faso,central african republic=car,equatorial guinea,guinea-bissau,eswatini=swaziland,cape verde=cabo verde
comoros

world | Name a country in Africa that starts with a letter from M to Z | storm
south africa,nigeria
morocco,somalia
sudan,tunisia,uganda,rwanda,tanzania,zimbabwe,madagascar
senegal,mali,niger,zambia,mozambique,namibia,sierra leone
malawi,south sudan,togo,mauritania,mauritius,seychelles,republic of the congo=congo brazzaville
sao tome and principe=sao tome

world | Name a capital city in Asia | storm
beijing,tokyo,new delhi=delhi
moscow,jerusalem,tehran,baghdad
seoul,pyongyang,bangkok,hanoi,ankara,riyadh,islamabad,kabul,jakarta,manila,singapore,kuala lumpur,damascus
beirut,amman,abu dhabi,doha,kuwait city,sanaa,kathmandu,dhaka,colombo=sri jayawardenepura kotte=kotte,ulaanbaatar=ulan bator,phnom penh,naypyidaw,vientiane,taipei
astana=nur-sultan,tashkent,tbilisi,yerevan,baku,nicosia,muscat,manama,male,thimphu,bandar seri begawan,dili,ashgabat,bishkek
dushanbe

world | Name a capital city in Africa | storm
cairo,pretoria=cape town=bloemfontein,abuja
nairobi,rabat,addis ababa,accra
mogadishu,khartoum,tripoli,algiers,tunis,kampala,kigali,dodoma,harare,antananarivo,kinshasa,dakar,yaounde,yamoussoukro=abidjan,bamako
niamey,n'djamena,luanda,lusaka,maputo,windhoek,gaborone,freetown,monrovia,banjul,conakry,lilongwe,juba,asmara,djibouti,gitega=bujumbura
libreville,lome,porto-novo,ouagadougou,nouakchott,port louis,victoria,bangui,brazzaville,malabo,bissau,maseru,mbabane=lobamba,praia,moroni
sao tome

world | Name a capital city in the Americas | storm
washington dc=washington,ottawa
mexico city,brasilia,buenos aires
havana,kingston,bogota,lima,santiago,caracas,port-au-prince,santo domingo,san jose
panama city,guatemala city,tegucigalpa,san salvador,managua,quito,la paz=sucre,montevideo,asuncion,nassau
bridgetown,port of spain,belmopan,georgetown,paramaribo,saint george's,castries,saint john's,roseau,basseterre
kingstown

world | Name a national capital that starts with B | storm
beijing,berlin
brasilia,buenos aires
bern=berne,baghdad,bangkok,bogota,brussels,budapest
bucharest,belgrade,beirut,baku,bratislava,bridgetown,belmopan
bamako,banjul,bangui,brazzaville,bissau,bandar seri begawan,bishkek
basseterre

world | Name a national capital with five or fewer letters | storm
paris,rome
tokyo,cairo,oslo
bern=berne,kyiv=kiev,seoul,hanoi,lima,abuja,rabat,kabul,sofia
quito,la paz=sucre,accra,tunis,amman,doha,sanaa,dhaka,baku,riga
minsk,vaduz,suva,apia,dakar,juba,lome,praia,male,dili
yaren

world | Name a US state with exactly eight letters | storm
illinois
colorado
michigan,virginia,missouri
kentucky,oklahoma,maryland
arkansas,nebraska
delaware

world | Name a US state that starts with M or N
new york,nevada
michigan,massachusetts
new jersey,north carolina,maine,mississippi
minnesota,missouri,montana,new mexico
maryland,new hampshire,nebraska
north dakota

world | Name a US state that ends in A
california,florida
alaska,nevada
georgia,arizona,pennsylvania,virginia,north carolina
louisiana,alabama,south carolina,minnesota,indiana
iowa,oklahoma,montana,west virginia,nebraska,north dakota
south dakota

world | Name a US state with no letter A in its name
new york
illinois
ohio,new jersey,oregon,tennessee
mississippi,wisconsin,missouri,kentucky
wyoming,new mexico,connecticut
vermont

world | Name a US state capital that starts with a letter from A to D | storm
austin,boston
albany,denver
atlanta,columbus,baton rouge,annapolis
des moines,boise,carson city,columbia
charleston,concord,augusta,bismarck,cheyenne
dover

world | Name a US state capital that starts with a letter from M to Z | storm
sacramento,phoenix
nashville,salt lake city
tallahassee,santa fe,saint paul=st paul,madison,olympia
salem,springfield,oklahoma city,richmond,raleigh
trenton,providence,topeka,montgomery,montpelier
pierre

nature | Name a chemical element that ends in -ium | storm
helium,sodium,calcium,potassium,uranium
titanium,lithium,magnesium,plutonium,radium,chromium
beryllium,palladium,einsteinium,barium,polonium,cadmium,selenium,cesium=caesium,strontium,francium,gallium,germanium,vanadium,americium,californium,iridium,rubidium,thorium,zirconium,scandium,osmium
curium,nobelium,rhodium,indium,europium,neodymium,yttrium,tellurium,thallium,niobium,ruthenium,technetium,cerium,mendelevium,berkelium,actinium,neptunium,fermium,rhenium,hafnium,lawrencium,rutherfordium
bohrium,seaborgium,copernicium,darmstadtium,roentgenium,meitnerium,hassium,dubnium,nihonium,flerovium,moscovium,livermorium,ytterbium,erbium,terbium,gadolinium,samarium,promethium,holmium,dysprosium,thulium,lutetium,praseodymium
protactinium

nature | Name an element with a one-letter symbol | storm
hydrogen
oxygen
carbon,nitrogen,potassium,uranium
sulfur=sulphur,phosphorus,iodine,fluorine
boron,tungsten,vanadium
yttrium

nature | Name an element that starts with C | storm
carbon
copper
calcium,chlorine,cobalt
chromium,cadmium,cesium=caesium
californium,curium,cerium
copernicium

nature | Name an element that starts with S, T, or R | storm
silver,sodium
titanium,tin
silicon,sulfur=sulphur,radium,radon,tungsten,selenium,strontium
rubidium,thorium,scandium,rhodium,tellurium,thallium,ruthenium,technetium
tantalum,rhenium,rutherfordium,seaborgium,tennessine,roentgenium,terbium,samarium
thulium

nature | Name an animal that starts with B
bear,bird
beaver,bat
bee,butterfly,bison,buffalo,bobcat
boa constrictor,black mamba=mamba,baboon,badger,boar,barracuda
beetle,blue jay,budgie,binturong,bandicoot,bilby
barnacle

nature | Name an animal that starts with C
cat,cow
chicken,crocodile,cheetah
camel,crow,crab,cockroach,cricket,chameleon,caribou,coyote,cougar,cobra,chimpanzee=chimp
chinchilla,chipmunk,capybara,clownfish,clam,centipede,caterpillar,condor,cardinal,canary,crane
cockatoo,cassowary,cuckoo,cormorant,chamois,caracal,civet,coati,caiman,cuttlefish,coral
capuchin

nature | Name an animal that starts with G
giraffe,goat
gorilla,goose
guinea pig,grasshopper,gecko,gazelle,gibbon,gerbil
groundhog=woodchuck,goldfish,grouse,gnu,gaur,genet
gharial,galago,gerenuk,godwit,grebe,guppy
gar

nature | Name an animal that starts with P
pig,panda
penguin,parrot
peacock,pigeon,puma,panther,python,platypus
porcupine,prairie dog,porpoise,pufferfish,piranha,pelican
puffin,pheasant,partridge,paca,pika,pangolin
polecat

nature | Name an animal that starts with S
snake,shark,sheep
squirrel,skunk,swan
spider,seal,sloth,shrimp,squid,snail,scorpion,salamander,stoat,shrew,sea lion,stingray
salmon,swordfish,seahorse,starfish,sea urchin,scallop,slug,sparrow,seagull=gull,stork,starling,swallow
swift,springbok,serval,sea turtle,skink,sturgeon,sea cucumber,sea anemone,sponge,shoebill,sable,saiga
sidewinder

nature | Name an animal that starts with M
monkey,mouse
moose,mosquito
mandrill,marmoset,meerkat,mongoose,mink,mole,muskrat
manatee,manta ray,mussel,millipede,moth,mantis=praying mantis,magpie
macaw,mouflon,margay,monitor lizard,macaque,mastodon,mammoth
marten

nature | Name an animal that starts with T
tiger,turtle
turkey,tarantula
toad,tortoise,tasmanian devil,tapir,tuna
trout,termite,tick,toucan,terrapin
tuatara,tarsier,tern,titmouse,thrush,takin
turaco

nature | Name an animal that starts with R
rabbit=bunny,rat
rhino=rhinoceros,raccoon
reindeer,rattlesnake,raven,robin
road runner=roadrunner,red panda,rhea,racer
ray,razorbill,ringtail,rook
redstart

nature | Name an animal with exactly four letters in its name
lion,bear,duck
fish,wolf,deer,frog
bird,goat,hawk,swan,seal,crow,crab,worm,toad,newt,puma,lynx,mink
mole,vole,boar,orca=killer whale,tuna,clam,slug,moth,wasp,flea,tick,kite,ibis,kiwi
dove,lark,wren,loon,ibex,oryx,kudu,zebu,gaur,paca,hare,pika,rhea,tern
rook

nature | Name an animal with ten or more letters in its name | storm
grasshopper,salamander
komodo dragon,wildebeest,rattlesnake
boa constrictor,black mamba=mamba,chimpanzee=chimp,tasmanian devil,chinchilla,prairie dog,pufferfish,caterpillar
hummingbird,woodpecker,kingfisher,kookaburra,nightingale,road runner=roadrunner,water buffalo,monitor lizard,cuttlefish
sea cucumber,sea anemone,howler monkey,umbrellabird,vampire bat,natterjack toad,yellowjacket,zebra finch,hartebeest
sidewinder

nature | Name an animal that starts with A | storm
alligator
ant
antelope,anaconda,armadillo
anteater,aardvark,alpaca
aphid,albatross,agouti,axolotl
aye-aye

nature | Name an animal that starts with W
wolf,whale
worm,wildebeest
wombat,wallaby,wolverine,weasel
warthog,walrus,wasp,woodpecker
wren,water buffalo,wahoo,waxwing,weevil
wobbegong

nature | Name an animal that starts with L | storm
lion,leopard
llama,lizard
lobster,ladybug,lynx
lemur,leech,lark
loon,lamprey,loris,lyrebird
lemming

nature | Name an animal that starts with H
horse,hippo=hippopotamus
hawk,hamster
hedgehog,hyena,hornet
hummingbird,heron,hare
hagfish,howler monkey,hoopoe,hartebeest
hyrax

nature | Name an animal that starts with D
dog
duck
deer,dolphin,donkey,dragonfly
dove,dingo,dugong,dormouse
dhole,dik-dik,drongo
dunlin

nature | Name an animal that starts with E or F | storm
elephant,fish
fox,frog
eagle,ferret,flamingo,fly,elk
echidna,eel,flea,firefly,earwig
falcon,finch,egret,emu,eland,fossa
ermine

nature | Name an animal with exactly five letters in its name
tiger,horse,zebra,snake
shark,mouse,sheep,whale,hippo=hippopotamus,rhino=rhinoceros
koala,panda,camel,llama,moose,skunk,otter,eagle,goose,sloth,squid,snail,gecko,bison,hyena,cobra,viper,lemur,stoat
shrew,tapir,okapi,trout,leech,aphid,raven,robin,finch,heron,crane,stork,egret,macaw,quail,swift,eland,civet,genet,fossa
coati,bilby,quoll,dingo,skink,krill,coral,loris,urial,xerus,dhole,hyrax,sable,saiga,takin,wahoo,racer,grebe,guppy
krait

kitchen | Name a food that starts with B
burger=hamburger,bread
banana,bacon,broccoli
beef,burrito=burritos,butter,bagel=bagels,brownie=brownies,blueberry=blueberries,blackberry=blackberries,bean=beans,beet=beets=beetroot,brussels sprouts=brussel sprouts,bok choy
brisket,bologna=baloney,baklava,biscuit=biscuits,black beans,barley,bruschetta,bratwurst=brat,borscht,black pudding,bangers and mash,bouillabaisse
bibimbap,bulgogi,bao=baozi=bao buns,biryani,banana split,beignet=beignets,biscotti,bison,bamboo shoots,bean sprouts,breadfruit,boysenberry=boysenberries
baba ganoush

kitchen | Name a food that starts with S
steak,salad,soup
sandwich,strawberry=strawberries,sushi,shrimp
sausage=sausages,spaghetti,spinach,squash,sweet potato=sweet potatoes,salmon,scallops=scallop,sardines=sardine,salami,stew,spring roll=spring rolls,shawarma,salsa,sorbet,souffle
scone=scones,stuffing,seaweed=nori,sauerkraut,stromboli,schnitzel,strudel,shepherds pie,sourdough,sashimi,soba,samosa=samosas,satay,star fruit=starfruit=carambola,sunflower seeds,snow cone
sundae,shortbread,sweetbreads,spam,scrapple,succotash,swordfish,snapper=red snapper,sea bass,shallot=shallots,scallion=scallions=green onion=spring onion,sunchoke=jerusalem artichoke,salsify,soursop,souvlaki,spanakopita,shakshuka
sopapilla=sopapillas

world | Name a country that borders Germany | storm
france
poland
austria,switzerland
belgium,netherlands=holland
denmark,czechia=czech republic
luxembourg

world | Name a country that borders China | storm
russia
india
mongolia,north korea,vietnam,nepal
pakistan,kazakhstan,afghanistan,myanmar=burma
laos,kyrgyzstan,tajikistan
bhutan

world | Name a country that borders Russia | storm
ukraine
china
finland,north korea,mongolia,norway
poland,georgia,kazakhstan,belarus
estonia,latvia,lithuania
azerbaijan

world | Name a country where Spanish is an official language
spain,mexico
argentina,colombia
cuba,peru,chile,venezuela,puerto rico
costa rica,dominican republic,guatemala,ecuador,panama
honduras,el salvador,bolivia,uruguay,nicaragua,paraguay
equatorial guinea

world | Name a city that has hosted the Summer Olympics | storm
los angeles=la,london
paris,tokyo
rio de janeiro=rio,beijing,atlanta,athens,sydney,barcelona
rome,berlin,munich,mexico city,moscow,seoul
montreal,melbourne,st louis=saint louis,amsterdam,helsinki,stockholm
antwerp

world | Name a US national park
yellowstone,yosemite,grand canyon,zion
glacier,grand teton,great smoky mountains=smoky mountains=smokies,everglades,joshua tree
death valley,acadia,rocky mountain,arches,sequoia,redwood,denali,bryce canyon,olympic,mount rainier=rainier,badlands,big bend,shenandoah,crater lake,carlsbad caverns,mammoth cave,hawaii volcanoes=volcanoes
haleakala,canyonlands,capitol reef,mesa verde,white sands,petrified forest,saguaro,kings canyon,lassen volcanic=lassen,pinnacles,channel islands,north cascades,theodore roosevelt,wind cave,great basin,black canyon of the gunnison=black canyon,great sand dunes,guadalupe mountains
hot springs,cuyahoga valley,indiana dunes,new river gorge,congaree,biscayne,dry tortugas,virgin islands,american samoa,isle royale,voyageurs,gateway arch,kenai fjords,katmai,glacier bay,wrangell-st elias,lake clark,kobuk valley
gates of the arctic

world | Name a US city with 'New', 'San', 'Los', or 'Saint' in its name
los angeles,new york=new york city=nyc
san francisco,san diego,new orleans
san antonio,san jose,st louis=saint louis,saint paul=st paul,new haven,st petersburg=saint petersburg,san bernardino,san juan,los alamos,new rochelle,new bedford
san mateo,san luis obispo,st augustine=saint augustine,san rafael,san marcos,los gatos,new brunswick,new britain,san clemente,st cloud=saint cloud,st george=saint george,new london
los altos,new canaan,new braunfels,san angelo,st joseph=saint joseph,san leandro,san ramon,new smyrna beach,saint charles=st charles,new castle,new bern,st johnsbury=saint johnsbury
new iberia

world | Name a city in California
los angeles=la,san francisco=sf,san diego,sacramento,san jose
oakland,fresno,long beach,santa monica,beverly hills,anaheim
malibu,pasadena,berkeley,santa barbara,bakersfield,santa cruz,irvine,riverside,compton,burbank,palo alto,palm springs,huntington beach,stockton,santa ana,monterey,glendale,torrance,san bernardino,inglewood
oceanside,carlsbad,napa,modesto,santa clara,santa rosa,fremont,newport beach,laguna beach,mountain view,cupertino,sunnyvale,redding,san luis obispo,ventura,oxnard,escondido,chula vista,temecula,pomona,ontario,fontana
costa mesa,fullerton,garden grove,orange,culver city,west hollywood,calabasas,san mateo,redwood city,vallejo,concord,walnut creek,hayward,visalia,merced,chico,eureka,salinas,carmel,barstow,needles,truckee
yreka

world | Name a city in Texas
dallas,houston,austin
san antonio,fort worth,el paso,arlington
corpus christi,plano,lubbock,waco,galveston,amarillo,laredo,irving,frisco,college station,midland,odessa,denton,mckinney
garland,abilene,beaumont,brownsville,mcallen,tyler,round rock,san marcos,wichita falls,katy,sugar land,the woodlands,temple,killeen,nacogdoches
san angelo,texarkana,longview,new braunfels,grand prairie,mesquite,marfa,uvalde,victoria,port arthur,del rio,eagle pass,huntsville,bryan,kerrville
paris

world | Name a city in the United Kingdom
london,manchester,liverpool,edinburgh
birmingham,glasgow,oxford,cambridge,belfast
cardiff,bristol,leeds,york,newcastle,bath,sheffield,nottingham,brighton,aberdeen,southampton,plymouth,portsmouth,leicester,coventry,sunderland
norwich,swansea,dundee,inverness,derby,exeter,canterbury,durham,chester,winchester,salisbury,hull,stoke,wolverhampton,bradford,preston,lincoln
lancaster,carlisle,worcester,gloucester,peterborough,perth,stirling,newport,bangor,londonderry=derry,truro,lichfield,wells,ely,ripon,st davids=saint davids
st asaph

world | Name a Canadian city
toronto,vancouver,montreal,ottawa
calgary,quebec city=quebec,edmonton,winnipeg,victoria
halifax,hamilton,london,windsor,mississauga,regina,saskatoon,kingston,niagara falls,whistler,banff,brampton,surrey,burnaby,richmond,kitchener
waterloo,guelph,barrie,sudbury,thunder bay,kelowna,fredericton,moncton,saint john,st john's=saint john's,charlottetown,laval,gatineau,sherbrooke,oshawa,markham,vaughan
oakville,burlington,nanaimo,kamloops,red deer,lethbridge,medicine hat,moose jaw,brandon,sault ste marie,yellowknife,whitehorse,iqaluit,prince george,fort mcmurray,sarnia,trois-rivieres
flin flon

world | Name a European city that isn't a capital
barcelona,milan,venice,munich,manchester
florence,liverpool,geneva,naples,frankfurt,hamburg,nice
cologne,marseille,seville,zurich,istanbul,lyon,valencia,pisa,turin,cannes,dusseldorf,rotterdam,bordeaux,porto,saint petersburg=st petersburg,krakow,glasgow,birmingham,verona,bologna,ibiza,granada,malaga
bilbao,stuttgart,dresden,leipzig,nuremberg,salzburg,innsbruck,antwerp,bruges,ghent,basel,lucerne,lausanne,strasbourg,toulouse,nantes,lille,montpellier,avignon,palermo,genoa,siena,dubrovnik,split
thessaloniki,gdansk,wroclaw,gothenburg,malmo,bergen,aarhus,cork,galway,odesa=odessa,lviv,kharkiv,brno,utrecht,eindhoven,maastricht,cordoba,zaragoza,braga,trieste,bari,plovdiv,cluj=cluj-napoca,tartu
kosice

world | Name a language spoken in Europe
english,french,spanish,german
italian,russian,greek,portuguese,dutch
polish,swedish,norwegian,danish,irish=gaelic,welsh,finnish,ukrainian,turkish,latin,hungarian,romanian,czech,icelandic,croatian,serbian
bulgarian,albanian,catalan,basque,slovak,slovenian=slovene,lithuanian,latvian,estonian,bosnian,macedonian,belarusian,maltese,luxembourgish,galician,breton,yiddish
romani,scottish gaelic=scots gaelic,scots,cornish,frisian,faroese,sami,corsican,sardinian,occitan,armenian,georgian,tatar,chechen,sicilian,manx
romansh

world | Name an airline
delta,united,american=american airlines,southwest
jetblue,spirit,alaska,british airways,emirates,frontier
lufthansa,air france,qatar airways=qatar,virgin atlantic=virgin,ryanair,qantas,air canada,hawaiian,easyjet,turkish airlines=turkish,singapore airlines=singapore,klm,etihad,allegiant,iberia,korean air,japan airlines=jal,cathay pacific,aer lingus,swiss
air india,aeromexico,avianca,latam,finnair,sas=scandinavian airlines,air new zealand,westjet,alitalia=ita airways,tap air portugal=tap,el al,thai airways,ana=all nippon,breeze,sun country,volaris,copa,norwegian,wizz air,vueling,icelandair
porter,eva air,china airlines,air china,china southern,china eastern,saudia,ethiopian,kenya airways,egyptair,royal air maroc,vietnam airlines,garuda,philippine airlines,cebu pacific,airasia,indigo,pan am,twa,avelo,cape air,royal jordanian
sata

world | Name a mountain
everest,k2,kilimanjaro,fuji
mckinley=denali,rainier,matterhorn,rushmore,st helens=saint helens
mont blanc,hood,olympus,vesuvius,etna,whitney,kangchenjunga,annapurna,lhotse,makalu,nanga parbat,aconcagua,elbrus,sinai,ararat,washington,pikes peak
snowdon,ben nevis,shasta,half dome,el capitan,eiger,table mountain,cook=aoraki,logan,mitchell,elbert,longs peak,grand teton,dhaulagiri,manaslu,cho oyu,gasherbrum,vinson=vinson massif
puncak jaya=carstensz pyramid,kosciuszko,jungfrau,monte rosa,zugspitze,sugarloaf,huascaran,chimborazo,cotopaxi,popocatepetl,erebus,kenya,toubkal,baker,adams,scafell pike,triglav
meru

world | Name a lake
superior,michigan,erie,ontario
huron,tahoe,great salt lake=salt lake,victoria,como,champlain
powell,mead,titicaca,geneva,placid,loch ness=ness,okeechobee,winnebago,baikal,louise,garda,tanganyika,winnipeg,pontchartrain,crater lake=crater,havasu,lucerne,george,maggiore
malawi=nyasa,chad,ladoga,nicaragua,maracaibo,balaton,windermere,lake of the ozarks=ozarks,norman,lanier,travis,shasta,moraine,great bear,great slave,athabasca,constance,lugano,bled,ohrid
turkana,volta,onega,vanern,atitlan,chapala,eyre,taupo,wakatipu,wanaka,tonle sap,inle,qinghai,van,issyk-kul,balkhash,aral sea=aral,caspian sea=caspian,dead sea,poyang
saimaa

world | Name an island in the Caribbean | storm
jamaica,cuba,puerto rico
aruba,bahamas,barbados,haiti=hispaniola=dominican republic
st lucia=saint lucia,trinidad,cayman islands=grand cayman,curacao,grenada,antigua,st thomas=saint thomas,turks and caicos,st barts=saint barthelemy=st barths,st martin=saint martin=st maarten=sint maarten,martinique,guadeloupe
dominica,tobago,st kitts=saint kitts,nevis,anguilla,montserrat,bonaire,st croix=saint croix,st john=saint john,st vincent=saint vincent,british virgin islands=tortola,virgin gorda
mustique,barbuda,bequia,saba,st eustatius=sint eustatius=statia,culebra,vieques,cayman brac,isla mujeres,cozumel,roatan,necker island
carriacou

world | Name a famous bridge, tower, or skyscraper
golden gate bridge,eiffel tower,empire state building
brooklyn bridge,burj khalifa,tower bridge,leaning tower of pisa=tower of pisa
london bridge,big ben=elizabeth tower,chrysler building,willis tower=sears tower,space needle,one world trade center=freedom tower,cn tower,tower of london,sydney harbour bridge,the shard=shard,taipei 101,tokyo tower,tokyo skytree=skytree
petronas towers,shanghai tower,flatiron building,transamerica pyramid,rialto bridge,ponte vecchio,bridge of sighs,bay bridge=san francisco bay bridge,manhattan bridge,george washington bridge,the gherkin=gherkin,30 rock=rockefeller center,stratosphere,john hancock center=hancock
trump tower,charles bridge,millau viaduct,mackinac bridge,verrazzano bridge=verrazano-narrows bridge,chesapeake bay bridge,sunshine skyway,forth bridge,oriental pearl tower,burj al arab,akashi kaikyo bridge,oresund bridge,royal gorge bridge,galata tower
torre glories

world | Name a famous palace, castle, or fortress | storm
buckingham palace,versailles,windsor castle
neuschwanstein,alhambra,edinburgh castle,cinderella castle=disney castle
tower of london,kremlin,forbidden city,bran castle=dracula's castle,hearst castle,balmoral,kensington palace,louvre,alamo,prague castle,himeji castle,osaka castle,schonbrunn
hampton court,blenheim palace,topkapi palace,winter palace,catherine palace,doge's palace,royal palace of madrid=palacio real,pena palace,potala palace,fontainebleau,chambord,chenonceau,sanssouci,peterhof
highclere castle,leeds castle,warwick castle,stirling castle,dover castle,caernarfon castle,blarney castle,bastille,carcassonne,red fort,amber fort,agra fort,malbork,wawel
predjama castle

nature | Name a bird of prey or scavenger | storm
eagle=bald eagle=golden eagle,hawk
falcon,owl
vulture,condor,osprey,buzzard,kite,red-tailed hawk,peregrine falcon=peregrine
barn owl,snowy owl,kestrel,harrier,harpy eagle,merlin,great horned owl,sparrowhawk
goshawk,secretary bird,screech owl,cooper's hawk,burrowing owl,caracara,gyrfalcon,hobby
lammergeier=bearded vulture

nature | Name a bird with a one-word name
eagle,robin,owl,parrot,crow,pigeon,penguin
hawk,cardinal,sparrow,chicken,duck,turkey,swan,goose,flamingo
ostrich,peacock,dove,raven,seagull=gull,falcon,hummingbird,woodpecker,pelican,vulture,canary,finch,toucan,stork,heron,crane,puffin,quail,emu,wren,magpie,oriole,starling,swallow,lark,jay,cuckoo,kingfisher,kiwi,albatross,macaw
cockatoo,cockatiel,parakeet,budgie,nightingale,ibis,egret,loon,cormorant,pheasant,partridge,grouse,swift,martin,thrush,warbler,tanager,chickadee,nuthatch,titmouse,tit,mockingbird,grackle,blackbird,bluebird,bunting,sandpiper,plover,tern,osprey,condor,kestrel,kite
buzzard,mallard,teal,coot,grebe,booby,frigatebird,hornbill,kookaburra,lyrebird,cassowary,rhea,mynah=myna,waxwing,junco,vireo,phoebe,kinglet,roadrunner,killdeer,curlew,snipe,woodcock,rail,bittern,spoonbill,hoopoe,lapwing,avocet,jackdaw,rook,ptarmigan,guinea fowl=guineafowl,shoebill
shrike

nature | Name a breed of cat | storm
siamese,persian,maine coon
ragdoll,sphynx,bengal,russian blue
scottish fold,british shorthair,american shorthair,manx,abyssinian,himalayan,burmese,munchkin,norwegian forest,savannah,siberian,birman,cornish rex
devon rex,turkish angora=angora,egyptian mau,turkish van,exotic shorthair,american curl,tonkinese,balinese,ocicat,bombay,chartreux,korat,american bobtail,japanese bobtail
somali,selkirk rex,singapura,oriental shorthair=oriental,toyger,laperm,snowshoe,ragamuffin,havana brown,american wirehair,nebelung,pixie-bob,peterbald,lykoi
kurilian bobtail

nature | Name a breed or type of horse | storm
mustang,clydesdale,arabian
pony=shetland pony=shetland,thoroughbred,quarter horse=american quarter horse
appaloosa,palomino,paint,shire,friesian,percheron,draft horse,morgan,belgian,andalusian,lipizzaner=lipizzan,pinto
hanoverian,tennessee walker=tennessee walking horse,standardbred,icelandic,welsh pony=welsh,connemara,saddlebred=american saddlebred,akhal-teke,miniature,warmblood=dutch warmblood,gypsy vanner,haflinger
trakehner,paso fino,przewalski's horse=przewalski,criollo,lusitano,suffolk punch,cleveland bay,exmoor,fjord,oldenburg,holsteiner,marwari
knabstrupper

nature | Name an insect
ant,bee,fly,mosquito
butterfly,beetle,wasp,grasshopper,cockroach=roach
ladybug=ladybird,cricket,moth,dragonfly,termite,hornet,praying mantis=mantis,firefly=lightning bug,flea,gnat,cicada,locust,louse=lice,stick insect=walking stick,bed bug=bedbug,stink bug,aphid
earwig,silverfish,katydid,damselfly,horsefly,mayfly,weevil,dung beetle,yellow jacket,bumblebee,fruit fly,water strider,lacewing,midge,junebug=june bug,crane fly,stag beetle,scarab
assassin bug,leafhopper,treehopper,froghopper=spittlebug,thrips,antlion,caddisfly,stonefly,botfly,tsetse fly,boll weevil,emerald ash borer,lanternfly,velvet ant,rove beetle,whirligig beetle,snakefly,scorpionfly
webspinner

nature | Name a rodent | storm
rat,mouse
squirrel,hamster,guinea pig
beaver,gerbil,chipmunk,porcupine,groundhog=woodchuck,gopher,prairie dog,chinchilla,capybara
vole,muskrat,lemming,nutria=coypu,dormouse,marmot,agouti,degu,jerboa
naked mole rat=mole rat,kangaroo rat,flying squirrel,paca,mara=patagonian mara,hutia,springhare,cane rat,gundi
viscacha=vizcacha

nature | Name a marsupial | storm
kangaroo,koala
opossum=possum,wallaby
wombat,tasmanian devil,sugar glider,bandicoot,quokka,numbat
quoll,bilby,tasmanian tiger=thylacine,potoroo,wallaroo,glider
cuscus,tree kangaroo,pademelon,dunnart,bettong,marsupial mole
monito del monte

nature | Name a primate | storm
monkey,gorilla
chimpanzee=chimp,human,orangutan
baboon,lemur,gibbon,bonobo,marmoset,spider monkey,capuchin,howler monkey,macaque,mandrill
tamarin,squirrel monkey,tarsier,aye-aye,bush baby=bushbaby=galago,loris=slow loris,proboscis monkey,colobus,rhesus monkey=rhesus,vervet,langur
sifaka,indri,gelada,siamang,uakari,saki,guenon,drill,mangabey,titi,potto
snub-nosed monkey

nature | Name an animal with horns, antlers, or tusks
deer,elephant,moose
rhino=rhinoceros,bull=cow=ox,goat,elk,walrus
reindeer=caribou,ram=sheep=bighorn sheep,antelope,buffalo=bison,gazelle,yak,narwhal,giraffe,warthog,boar,triceratops,ibex,impala,wildebeest=gnu,kudu
water buffalo,oryx,horned lizard,jackson's chameleon,mountain goat,eland,pronghorn,springbok,mammoth,mastodon,rhinoceros beetle,stag beetle,hartebeest,sable antelope,bongo,mouflon
markhor,chamois,muskox=musk ox,okapi,babirusa,duiker,dik-dik,gemsbok,waterbuck,bushbuck,nyala,addax,saiga,horned viper,cassowary,horned frog,hippo=hippopotamus
hyrax

nature | Name an animal with stripes or spots
zebra,tiger,leopard,cheetah
giraffe,skunk,jaguar,dalmatian=dog,hyena
raccoon,ladybug,bee,cow,chipmunk,clownfish,cat,snake=coral snake,deer=fawn,okapi,ocelot,lemur=ring-tailed lemur,bobcat,lynx,frog=poison dart frog,seal=leopard seal
whale shark,tiger shark,badger,trout,bongo,serval,tapir,quoll,numbat,tasmanian tiger=thylacine,genet,civet,kudu,angelfish,zebrafish,lionfish,appaloosa=horse
stingray,moray eel=eel,perch,salamander,gecko=leopard gecko,wasp,caterpillar=monarch caterpillar,butterfly,octopus=blue-ringed octopus,skink,bandicoot,guineafowl=guinea fowl,starling,woodpecker,turtle,aardwolf,margay,snow leopard
trilobite beetle

nature | Name an animal that lays eggs, but isn't a bird
snake,turtle,frog,crocodile
alligator,fish,lizard,platypus,spider
tortoise,octopus,toad,salmon,ant,bee,fly,butterfly,cockroach,beetle,gecko,iguana,newt,salamander,squid,crab,lobster
snail,echidna,komodo dragon,python,shark,dinosaur,seahorse,mosquito,wasp,grasshopper,cricket,dragonfly,louse=lice,moth,sea turtle,chameleon,skate,shrimp
worm=earthworm,slug,axolotl,starfish,clam,oyster,cuttlefish,jellyfish,termite,caiman,trout,sturgeon,nautilus,tuatara,horseshoe crab,sea urchin,cobra,tick,praying mantis=mantis
ray

nature | Name a farm animal
cow,pig,chicken
horse,sheep,goat,duck
donkey,turkey,rooster,goose,bull,lamb,dog,cat,llama,hen,rabbit,alpaca
mule,ox,calf,pony,bee,piglet,guinea fowl,quail,emu,ostrich,buffalo=bison=water buffalo,yak
camel,mouse,fish=tilapia=catfish,peacock,pigeon,ram,ewe,pheasant,deer,mink,reindeer,silkworm
snail

nature | Name an animal that's active at night
owl,bat,raccoon,opossum=possum
skunk,hedgehog,moth,firefly,fox
coyote,wolf,cockroach,hamster,leopard,mouse,rat,badger,cat,cricket,aardvark,bush baby,sugar glider,tarsier,hyena,beaver,koala
armadillo,gecko,scorpion,mosquito,lion,tiger,red panda,flying squirrel,kiwi,tasmanian devil,wombat,porcupine,slow loris,aye-aye,kinkajou,pangolin,platypus,frog
toad,nightingale,nightjar=whippoorwill,ocelot,civet,chinchilla,crocodile,snake,bobcat,deer,jaguar,bed bug,earwig,octopus,kakapo,night heron,bilby,gerbil,tapir
spider

nature | Name an extinct animal | storm
dodo,dinosaur=t rex=tyrannosaurus rex=triceratops=stegosaurus=velociraptor,woolly mammoth=mammoth
saber-toothed tiger=sabertooth=smilodon=saber tooth tiger,megalodon,tasmanian tiger=thylacine
mastodon,passenger pigeon,great auk,dire wolf,giant sloth=ground sloth=megatherium,moa,quagga,trilobite,pterodactyl=pteranodon=pterosaur,woolly rhino=woolly rhinoceros,steller's sea cow,cave bear
cave lion,aurochs,irish elk,neanderthal,elephant bird,golden toad,carolina parakeet,ammonite,archaeopteryx,plesiosaur,ichthyosaur,mosasaur
dimetrodon,megalania,western black rhinoceros,pyrenean ibex,caribbean monk seal,baiji=yangtze river dolphin,haast's eagle,glyptodon,titanoboa,dunkleosteus,labrador duck,laysan rail
falkland islands wolf=warrah

nature | Name a flower
rose,tulip,daisy,sunflower,lily,daffodil
orchid,violet,carnation,lavender,marigold,peony,iris,poppy
hydrangea,lilac,dandelion,chrysanthemum=mum,petunia,hibiscus,pansy,jasmine,magnolia,lotus,snapdragon,geranium,buttercup,begonia,dahlia,hyacinth,cherry blossom,gardenia,azalea,zinnia,aster,forget-me-not,bluebell,crocus,honeysuckle,foxglove,primrose
impatiens,morning glory,poinsettia,camellia,ranunculus,baby's breath,black-eyed susan,cosmos,anemone,gladiolus,freesia,rhododendron,wisteria,delphinium,larkspur,hollyhock,snowdrop,lily of the valley,edelweiss,amaryllis,bird of paradise,passion flower=passionflower,plumeria=frangipani,verbena,lupine=lupin,columbine,coneflower=echinacea,cornflower=bachelor's button,sweet pea
water lily,protea,yarrow,heather,phlox,salvia,nasturtium,fuchsia,bougainvillea,oleander,lobelia,alyssum,gerbera,stephanotis,hellebore,trillium,cyclamen,corpse flower,statice,thistle,bluebonnet,astilbe,calla lily,lantana,goldenrod,periwinkle,dianthus,aconite=monkshood,scabiosa
gypsophila

nature | Name a kind of extreme or dangerous weather
tornado,hurricane=typhoon=cyclone
blizzard,thunderstorm,lightning
hail=hailstorm,flood=flash flood,drought,heat wave=heatwave,ice storm,snowstorm=snow,windstorm=high winds=wind,fog,dust storm=sandstorm=haboob,freezing rain
monsoon,tropical storm,cold snap=polar vortex=deep freeze,sleet,waterspout,storm surge,derecho,nor'easter,microburst=downburst,dust devil,supercell
whiteout,black ice,atmospheric river,bomb cyclone,squall,gale,acid rain,heavy rain=rain=downpour,firestorm=fire whirl=fire tornado,thundersnow,ball lightning
graupel

nature | Name a natural disaster that isn't caused by weather | storm
earthquake,tsunami=tidal wave
volcanic eruption=volcano=eruption,landslide
avalanche,sinkhole,asteroid=meteor=asteroid impact=meteorite,wildfire=forest fire
mudslide=mudflow,solar flare=solar storm=geomagnetic storm,famine,pandemic=epidemic=plague
rockslide=rockfall,lahar,pyroclastic flow,geyser eruption=hydrothermal explosion
limnic eruption

nature | Name a kind of rock | storm
granite,limestone,marble
sandstone,slate,basalt,obsidian
lava=lava rock,pumice,shale,coal,quartzite,chalk,flint,gneiss,schist,conglomerate,travertine,soapstone
dolomite,chert,gabbro,diorite,andesite,rhyolite,tuff,mudstone,siltstone,breccia,komatiite,peridotite,phyllite
serpentinite,anthracite,bauxite,scoria,pegmatite,igneous,sedimentary,metamorphic,dunite,alabaster,porphyry,hornfels
mylonite

nature | Name a constellation | storm
big dipper=ursa major,orion,little dipper=ursa minor,leo,scorpius=scorpio
gemini,cassiopeia,taurus,aquarius,pisces,cancer,virgo
libra,sagittarius,capricornus=capricorn,aries,pegasus,hercules,andromeda,draco,perseus,southern cross=crux,centaurus,canis major,canis minor,cygnus,lyra,hydra,phoenix,aquila,cepheus,corona borealis,bootes,ophiuchus,delphinus,auriga
cetus,lepus,corvus,carina,vela,serpens,lupus,monoceros,eridanus,pavo,tucana,vulpecula,lynx,triangulum,crater,columba,ara,grus,puppis,volans,pictor,fornax,sculptor,camelopardalis,leo minor,canes venatici
coma berenices,sagitta,equuleus,lacerta,scutum,corona australis,piscis austrinus,hydrus,dorado,indus,musca,apus,chamaeleon,octans,mensa,horologium,reticulum,caelum,pyxis,antlia,sextans,norma,circinus,triangulum australe,telescopium
microscopium

nature | Name a star or a galaxy by name | storm
sun,north star=polaris,milky way
andromeda=andromeda galaxy,sirius=dog star,betelgeuse,alpha centauri
proxima centauri,rigel,vega,antares,arcturus,aldebaran,pollux,castor,altair,deneb,canopus,procyon,spica,regulus
capella,bellatrix,whirlpool galaxy=whirlpool,sombrero galaxy=sombrero,triangulum galaxy=triangulum,large magellanic cloud=magellanic clouds=small magellanic cloud,pinwheel galaxy=pinwheel,cartwheel galaxy,algol,mira,achernar,fomalhaut,barnard's star,trappist-1,vy canis majoris
uy scuti,stephenson 2-18,eta carinae,alnitak,mintaka,saiph,mizar,alcor,dubhe,merak,messier 87=m87,tabby's star,wolf 359,cigar galaxy,epsilon eridani
tau ceti

nature | Name an organ inside the human body
heart,brain
lung,liver,kidney
stomach,intestine=small intestine=large intestine=intestines,bladder,pancreas,spleen,gallbladder,appendix,uterus=womb,colon,esophagus,prostate
ovary=ovaries,thyroid,rectum,trachea=windpipe,larynx=voice box,adrenal gland=adrenal glands,pituitary gland=pituitary,thymus,tonsil=tonsils,duodenum,diaphragm,ureter
hypothalamus,lymph node=lymph nodes,pineal gland,parathyroid,spinal cord,pharynx,fallopian tube=fallopian tubes,urethra,bronchi,cerebellum,jejunum
ileum

nature | Name a body part with four letters or fewer
arm,leg,eye
ear,toe,hand,foot
nose,head,knee,hip,lip,neck,chin,hair,jaw,heel,skin,back,rib,shin,nail
palm,calf,brow,gum,lash,lung,vein,bone,sole,lid,butt=rear=bum,cell,iris,ulna,womb,lobe
nape,face,cord,arch,lap,tear,gut,disc,pore,anus,limb,fist,ball,lens,cusp,axon
coxa

nature | Name a muscle in the human body | storm
bicep=biceps,tricep=triceps,heart=cardiac muscle=cardiac
quad=quadriceps=quads,hamstring=hamstrings,glute=gluteus maximus=glutes=gluteus,ab=abs=abdominals=abdominal
calf=calves=gastrocnemius,pec=pectoral=pecs=pectorals=pectoralis major=pectoralis,deltoid=delt=delts,trapezius=traps=trap,lat=latissimus dorsi=lats,tongue,diaphragm,oblique=obliques,forearm,soleus,rhomboid=rhomboids,hip flexor=iliopsoas=psoas,rotator cuff
groin=adductor=adductors,masseter,sartorius,rectus abdominis,brachialis,brachioradialis,tibialis anterior=tibialis,erector spinae,gluteus medius,gluteus minimus,serratus anterior=serratus,sternocleidomastoid,infraspinatus,supraspinatus
teres major,teres minor,subscapularis,vastus lateralis,vastus medialis,rectus femoris,biceps femoris,piriformis,pronator teres,gracilis,transverse abdominis,orbicularis oculi,orbicularis oris,buccinator
stapedius

nature | Name a word for a baby animal | storm
puppy=pup,kitten,calf
cub,chick,lamb,foal
piglet,duckling,tadpole,joey,fawn,kid,gosling,cygnet,fry,owlet,hatchling,kit
bunny,caterpillar=larva=grub,colt,filly,whelp,eaglet,leveret,infant,fledgling,nestling,elver,poult,spiderling
snakelet,squab,maggot,nymph,parr,cria,puggle,polliwog=pollywog,spat,porcupette,cheeper,eyas,shoat,codling
ephyra

nature | Name something you'd find at the bottom of the ocean
sand,shipwreck=sunken ship=titanic,coral
crab,treasure,starfish,seaweed=kelp
shell=seashell=shells,rock=rocks,fish,anchor,lobster,octopus,clam,submarine,oyster,anglerfish,trash=garbage=plastic,squid=giant squid,sea cucumber,eel,sea urchin
stingray=ray,sea anemone=anemone,bones=whale bones=skeleton,volcano,pearl,shark,hydrothermal vent=vent=black smoker,sponge=sea sponge,trench=mariana trench,cable=undersea cable=internet cable,mud,fossil,tube worm=tube worms,oil,flounder=flatfish=halibut,isopod=giant isopod
worm,pipeline,bacteria,snail,jellyfish,cannon,coins=coin=gold,plane=airplane,shrimp,sea slug=nudibranch,ooze,manganese nodule=manganese nodules,brittle star,sea lily=crinoid,atlantis,tectonic plate=ridge=mid-ocean ridge,methane=methane ice
whale fall

nature | Name something made by an animal
honey,milk,egg=eggs
web=spider web,nest,silk,wool
poop=manure=dung,honeycomb,dam=beaver dam,beeswax=wax,pearl,cocoon,shell,anthill=ant hill,burrow=den=hole,hive=beehive,venom=poison,fur,feather=feathers
coral reef=coral=reef,ivory,musk=scent,guano,termite mound=mound,royal jelly,ink,antler=antlers,saliva=spit,slime,footprint=tracks,noise=sound,kopi luwak=civet coffee,ambergris
lodge=beaver lodge,tunnel=tunnels,cashmere,lanolin,snakeskin=shed skin,methane=gas,honeydew,propolis,bubble net,shellac=lac,carmine=cochineal,castoreum,chrysalis
byssus=sea silk

kitchen | Name a pizza topping
pepperoni,cheese=mozzarella,sausage=italian sausage
mushroom=mushrooms,pineapple,ham,bacon,olives=black olives=olive
onion=onions=red onion,peppers=green pepper=bell pepper=green peppers=pepper,chicken=bbq chicken,anchovies=anchovy,basil,tomato=tomatoes,spinach,garlic,jalapeno=jalapenos,ground beef=beef=hamburger,feta,salami,prosciutto,ricotta,meatball=meatballs
parmesan,arugula=rocket,artichoke=artichokes,banana peppers=banana pepper,sun-dried tomato=sun dried tomatoes,corn=sweetcorn,eggplant=aubergine,egg,shrimp=prawns,tuna,broccoli,goat cheese,oregano,pesto,zucchini=courgette,capers
pepperoncini,chorizo,steak,gorgonzola=blue cheese,hot honey=honey,red pepper flakes=chili flakes,pulled pork,canadian bacon,truffle oil=truffle=truffles,nduja,fig=figs,potato,pear,clams=clam,soppressata,pancetta,squid
banana

kitchen | Name something people put on a sandwich
cheese,ham,turkey,lettuce
mayo=mayonnaise,tomato,mustard,bacon,peanut butter
jelly=jam,chicken,pickles=pickle,onion,salami,tuna=tuna salad,roast beef=beef,egg=egg salad,butter,avocado,pepperoni,bologna,cucumber,peppers,olives,hummus
pastrami,honey,ketchup,oil and vinegar=oil=vinegar,spinach,banana,sprouts=alfalfa sprouts,hot sauce,meatballs=meatball,arugula,coleslaw,chicken salad,corned beef,prosciutto,ranch,pesto,cream cheese
horseradish,sauerkraut,steak,nutella,smoked salmon=salmon=lox,chips=crisps,bbq sauce,shrimp,mortadella,marmite=vegemite,capicola=capocollo,falafel,liverwurst,watercress,chutney,pimento cheese,aioli,giardiniera
fluff=marshmallow fluff

kitchen | Name something in a salad besides lettuce
tomato=tomatoes,cucumber=cucumbers,carrot=carrots,croutons=crouton
cheese,onion=onions=red onion,chicken,ranch=dressing=salad dressing,spinach
peppers=bell pepper=pepper,egg=eggs,bacon=bacon bits,olives=olive,avocado,mushrooms=mushroom,kale,radish=radishes,feta,corn,nuts=walnuts=almonds=pecans,cabbage,broccoli,parmesan,cranberries=dried cranberries,strawberries,arugula=rocket
celery,sunflower seeds=seeds,beets=beet=beetroot,apple=apples,chickpeas=garbanzo beans,vinegar=balsamic vinegar,olive oil=oil,ham,turkey,beans=black beans,raisins,shrimp,tuna,salmon,quinoa,mandarin oranges=orange=oranges,goat cheese,anchovies=anchovy
sprouts,artichoke=artichokes,peas,pepperoncini,lemon=lemon juice,blue cheese,pear,tortilla strips,pasta,grapes,capers,wonton strips,pomegranate,edamame,hearts of palm,radicchio,jicama,watercress,endive
nasturtium

kitchen | Name something people eat for breakfast
eggs=egg=scrambled eggs,cereal,pancakes=pancake,bacon
toast=bread,waffles=waffle,oatmeal=porridge,sausage,bagel=bagels
yogurt,fruit,donut=doughnut=donuts,french toast,muffin,banana,omelet=omelette,hash browns,croissant,granola,orange juice=juice,coffee,breakfast burrito=burrito,smoothie,apple,biscuits and gravy=biscuits,cinnamon roll,english muffin
avocado toast,pop-tarts=pop tart,berries=strawberries=blueberries,milk,ham,grits,cream of wheat,eggs benedict,quiche,crepes,danish,scone,home fries=potatoes,breakfast sandwich,grapefruit,peanut butter,steak=steak and eggs,granola bar,beans=baked beans
pizza,black pudding,acai bowl,corned beef hash=hash,chilaquiles,huevos rancheros,lox=smoked salmon,shakshuka,kippers=kipper,congee=jook,muesli,croque madame,overnight oats,rice,miso soup,frittata,dosa,scrapple
kedgeree

kitchen | Name an ice cream flavor
vanilla,chocolate,strawberry,mint chocolate chip=mint chip=mint
cookies and cream=cookies n cream=oreo,cookie dough=chocolate chip cookie dough,rocky road,butter pecan,coffee
pistachio,neapolitan,chocolate chip,birthday cake=cake batter,caramel=salted caramel=dulce de leche,cherry=black cherry,peanut butter=peanut butter cup,mango,moose tracks,rainbow sherbet=sherbet,cotton candy,bubblegum=bubble gum,coconut,banana,lemon,rum raisin
cherry garcia,green tea=matcha,peach,blueberry,raspberry,superman,maple walnut,phish food,butterscotch,cheesecake,s'mores,praline=pralines and cream,chunky monkey,orange creamsicle=creamsicle=orange,fudge ripple=fudge swirl,tiger tail,half baked
red velvet,pumpkin,eggnog,black raspberry,blue moon,ube,lavender,honeycomb,hazelnut,stracciatella,spumoni,black sesame=sesame,red bean,taro,earl grey,olive oil,horchata
garlic

kitchen | Name a fruit with 6 or fewer letters
apple,banana,orange
grape=grapes,pear,peach
lemon,lime,cherry,plum,mango,kiwi,melon,fig=figs,date=dates,papaya,guava,tomato
olive,lychee=litchi,prune,quince,raisin,pomelo,citron,loquat,longan,durian,yuzu,ackee
damson,medlar,sloe,ugli,feijoa,salak,acai,noni,pawpaw,jujube,mamey,marula
bael

kitchen | Name a fruit that's red | storm
apple=apples,strawberry=strawberries
cherry=cherries,raspberry=raspberries,watermelon
tomato=tomatoes,cranberry=cranberries,pomegranate,grape=grapes=red grapes,plum,red pear=pear,blood orange,dragon fruit=pitaya,red currant=redcurrant=currants=currant
goji berry=goji berries,lychee=litchi,rambutan,peach=nectarine,grapefruit,bell pepper=red pepper=pepper=chili pepper,prickly pear=cactus pear,guava,lingonberry=lingonberries,acerola
rose hip=rosehip=rose hips,mountain apple,hawthorn berry=haw,crab apple=crabapple,ackee,loganberry,tayberry,salmonberry,rowan berry=rowanberry,jujube
arbutus=yumberry=yangmei

kitchen | Name a berry | storm
strawberry=strawberries,blueberry=blueberries,raspberry=raspberries
blackberry=blackberries,cranberry=cranberries,huckleberry,boysenberry
gooseberry,elderberry,mulberry,acai=acai berry,goji berry=goji=wolfberry,juniper berry=juniper,holly berry=holly,black raspberry,marionberry,lingonberry,currant=blackcurrant=redcurrant,loganberry
bilberry,dewberry,cloudberry,grape,banana,tomato,salmonberry,chokeberry=aronia,tayberry,hackberry,golden berry=ground cherry=physalis,serviceberry=juneberry=saskatoon berry=saskatoon,sea buckthorn
olallieberry,barberry,bearberry,crowberry,thimbleberry,youngberry,jostaberry,partridgeberry,snowberry,maqui=maqui berry,miracle berry=miracle fruit,beautyberry,wineberry
rowan berry=rowanberry

kitchen | Name a green vegetable | storm
broccoli,lettuce,spinach
green beans=green bean=string beans,cucumber,peas=pea,celery
kale,asparagus,cabbage,zucchini=courgette,brussels sprouts=brussel sprouts,green pepper=bell pepper=pepper,pickle,artichoke,leek=leeks,okra,arugula=rocket,avocado,bok choy=pak choi,collard greens=collards
green onion=scallion=spring onion,swiss chard=chard,jalapeno,edamame,romaine,snow peas=snap peas=sugar snap peas,turnip greens,mustard greens,watercress,broccolini,endive=escarole,broccoli rabe=rapini,lima beans=lima bean,fennel,poblano
savoy cabbage,romanesco,seaweed,kohlrabi,beet greens=beet tops,dandelion greens,tomatillo,fiddleheads=fiddlehead,cactus=nopales=nopal,chayote,samphire,mache=lamb's lettuce,bitter melon,sorrel
celtuce

kitchen | Name a type of bean | storm
black=black beans,pinto=pinto beans,kidney=kidney beans
green=green beans=string bean,lima=lima beans=butter bean,baked=baked beans
jelly bean=jelly=jelly beans,coffee=coffee beans,garbanzo=chickpea=chickpeas=garbanzo beans,soy=soybean=soya bean=edamame,navy=navy beans,refried=refried beans,white=white beans,vanilla=vanilla bean,cocoa=cacao=cocoa bean,mung=mung bean,red=red beans
fava=broad bean=fava bean=broad beans,cannellini=cannellini beans,great northern,black-eyed pea=black eyed peas,lentil=lentils,adzuki=azuki=adzuki bean,runner=runner bean,pole=pole bean,wax=wax bean,castor=castor bean,cranberry=borlotti=cranberry bean,haricot=haricot vert
tonka=tonka bean,flageolet,anasazi,tepary,mayocoba=canary=peruano,pigeon pea,lupini=lupin,winged=winged bean,scarlet runner,hyacinth=hyacinth bean,yardlong=long bean=yardlong bean,jumping=mexican jumping bean
velvet=velvet bean

kitchen | Name a nut or seed people eat | storm
peanut=peanuts,almond=almonds,cashew=cashews
walnut=walnuts,pecan=pecans,pistachio=pistachios,sunflower=sunflower seeds=sunflower seed
macadamia=macadamia nut,pumpkin=pumpkin seeds=pepitas=pumpkin seed,hazelnut=filbert=hazelnuts,chia=chia seeds=chia seed,sesame=sesame seeds=sesame seed,brazil nut=brazil nuts,flax=flaxseed=flax seed=linseed,chestnut=chestnuts,pine nut=pine nuts=pignoli,poppy=poppy seed=poppy seeds,coconut,acorn=acorns
hemp=hemp seeds=hemp hearts,quinoa,pomegranate=pomegranate seeds,watermelon=watermelon seeds,mustard=mustard seed,fennel=fennel seed,cumin=cumin seed,caraway=caraway seed,coriander=coriander seed,ginkgo=ginkgo nut,soy nut=soybean,hickory=hickory nut
cola nut=kola nut,tiger nut=tigernut,lotus seed=lotus=makhana=fox nut,nigella=black cumin=kalonji,beechnut,candlenut=kukui nut,celery seed,black walnut,butternut,annatto=achiote,baru nut,pili nut
egusi=melon seed

kitchen | Name something you put on toast
butter,jam=jelly=strawberry jam,peanut butter
avocado,honey,egg=eggs,nutella=chocolate spread=hazelnut spread
cheese,cinnamon=cinnamon sugar,cream cheese,beans=baked beans,margarine,marmalade=orange marmalade,sugar,apple butter,almond butter,banana=bananas,bacon,maple syrup=syrup,tomato=tomatoes,vegemite
marmite,garlic=garlic butter,gravy=sausage gravy=chipped beef,hummus,tuna=tuna salad,strawberries=berries,ricotta,cottage cheese,smoked salmon=lox=salmon,olive oil,ham,sardines=sardine,mayonnaise=mayo,lemon curd,sprinkles=hundreds and thousands=fairy bread
mushrooms,cookie butter=biscoff=speculoos,tahini,goat cheese,pate,clotted cream,anchovies=anchovy=anchovy paste,condensed milk,liverwurst,feta,quince paste=membrillo,labneh,dulce de leche,bone marrow=marrow,kaya=coconut jam
gentleman's relish

kitchen | Name something you'd find in a kitchen drawer
fork=forks,spoon=spoons,knife=knives,spatula
scissors,whisk,can opener=tin opener,tongs,ladle
measuring cups=measuring spoons=measuring cup=measuring spoon,peeler=potato peeler=vegetable peeler,rolling pin,batteries=battery,pizza cutter,bottle opener,tape,towel=dish towel=towels=tea towel,foil=tin foil=aluminum foil,plastic wrap=saran wrap=cling film,corkscrew=wine opener,ziploc bags=sandwich bags=bags=plastic bags=baggies,ice cream scoop=scoop,garlic press,grater=cheese grater=zester,chopsticks=chopstick,straws=straw,rubber bands=rubber band,pen=pens=pencil
oven mitt=oven mitts=potholder,parchment paper=wax paper,thermometer=meat thermometer,matches=lighter,takeout menu=menus=menu,toothpicks=toothpick,napkins=napkin,skewers=skewer,potato masher=masher,birthday candles=candles,basting brush=brush=pastry brush,cookie cutter=cookie cutters,soy sauce packets=ketchup packets=sauce packets,trivet=coaster,slotted spoon,cheese slicer,apple corer=corer,baster=turkey baster,melon baller,chip clip=bag clip
funnel,knife sharpener,twine=string,coupons=coupon,screwdriver,cheesecloth,egg slicer,nutcracker,cookbook=recipe cards=recipe,strainer=sieve,meat tenderizer=mallet,corn holders=corn cob holders,mandoline,lemon squeezer=juicer=reamer,microplane,cherry pitter,cake tester,lobster cracker=crab cracker=lobster pick,honey dipper
spaetzle maker

kitchen | Name a kitchen appliance
oven,microwave,toaster
fridge=refrigerator,blender,stove=range=cooktop,dishwasher
mixer=stand mixer=hand mixer=kitchenaid,air fryer,coffee maker=coffee machine=coffee pot,freezer,crock pot=slow cooker=crockpot,kettle=electric kettle,toaster oven,food processor,waffle maker=waffle iron,rice cooker,instant pot=pressure cooker,juicer,electric griddle=griddle,garbage disposal
keurig,espresso machine,ice maker,panini press=sandwich press=sandwich maker,can opener=electric can opener,deep fryer=fryer,grill=george foreman grill=indoor grill,bread maker=bread machine,popcorn maker=popcorn machine,ice cream maker,hot plate,trash compactor,coffee grinder,sous vide=immersion circulator,immersion blender=stick blender
food dehydrator=dehydrator,vacuum sealer,electric knife,steamer,range hood=hood=extractor fan,sodastream=soda maker,egg cooker,milk frother=frother,meat grinder,wine cooler=wine fridge,quesadilla maker,fondue pot,rotisserie,yogurt maker,spiralizer,warming drawer
raclette grill

kitchen | Name a pot, pan, or baking dish | storm
frying pan=skillet=fry pan,saucepan,cast iron=cast iron skillet=cast iron pan
wok,baking sheet=cookie sheet=sheet pan=baking tray,stock pot=stockpot=soup pot,muffin tin=cupcake tin=muffin pan
cake pan=cake tin,casserole dish=casserole,dutch oven,pressure cooker,griddle,crock pot=slow cooker,loaf pan=bread pan=loaf tin,pie pan=pie dish=pie plate=pie tin,roasting pan=roaster,teapot=tea kettle=kettle,saute pan,double boiler=bain marie,coffee pot
bundt pan=bundt,pizza pan=pizza stone,pyrex=glass dish,grill pan,nonstick pan=non-stick pan=teflon pan,springform pan=springform,crepe pan,fondue pot,steamer=steamer basket,milk pan,omelet pan=omelette pan,ramekin,brownie pan,broiler pan
paella pan=paellera,tart pan=tart tin,tagine=tajine,jelly roll pan,cauldron,sauciere,clay pot=donabe,comal,madeleine pan,rondeau,cocotte,terrine,fish poacher=fish kettle,karahi=kadai,brazier=braiser
cataplana

kitchen | Name a cut of beef | storm
ribeye=rib eye,sirloin,filet mignon=filet=tenderloin
t-bone,brisket,new york strip=strip=strip steak=ny strip
flank=flank steak,chuck=chuck roast,porterhouse,rump,skirt=skirt steak,round=bottom round=top round,short rib=short ribs=ribs,prime rib=rib roast=rib,tomahawk,ground beef=mince,flat iron
shank,tri-tip,london broil,hanger=hanger steak=onglet,eye of round,shoulder,cube steak,picanha=rump cap=coulotte,denver=denver steak,plate,oxtail,cheek=beef cheek
tongue,chateaubriand,silverside,topside,bavette,ranch steak,bistro filet=teres major,delmonico,tournedos,blade=blade steak,merlot steak=merlot,vegas strip=vegas strip steak
spider steak=oyster steak

kitchen | Name a cut of pork, or something made from a pig | storm
bacon,ham,pork chop=chop=pork chops
sausage,ribs=spare ribs=baby back ribs,pulled pork,tenderloin=pork tenderloin
hot dog=hot dogs,pork loin=loin,pork belly=belly,pork rinds=pork rind=chicharron=crackling=pork scratchings,pepperoni,salami,prosciutto,spam,lard,shoulder=pork shoulder=pork butt=boston butt,canadian bacon=back bacon,carnitas,chorizo,pancetta
bologna,ham hock=hock=ham hocks,trotters=pig's feet=pig feet,bratwurst=brat,gelatin=jello,roast pork,schnitzel,guanciale,tonkatsu,chitterlings=chitlins,football,leather=pigskin,char siu,jowl=pork jowl,fatback=salt pork
scrapple,liverwurst=liver pate,mortadella,capicola=capocollo=coppa,black pudding=blood sausage,snout,pig's ears=pig ear,soppressata,porchetta,speck,gammon,head cheese,heparin,nduja,lardo
culatello

kitchen | Name a kind of sausage or cured meat | storm
hot dog=frankfurter=wiener=frank,bratwurst=brat,pepperoni
salami=genoa salami,italian sausage=italian,chorizo,ham
bacon,bologna,breakfast sausage=breakfast links=sausage links,prosciutto,kielbasa,pastrami,summer sausage,andouille,corned beef,jerky=beef jerky,polish sausage=polish,knockwurst=knackwurst,liverwurst=braunschweiger,pancetta,capicola=capocollo=coppa=gabagool
mortadella,blood sausage=black pudding,soppressata,weisswurst=white sausage,boudin,currywurst,cumberland=cumberland sausage,vienna sausage=vienna,slim jim,merguez,linguica,serrano ham=jamon=jamon serrano=jamon iberico=iberico ham,bresaola,speck,chipolata,guanciale
haggis,nduja,biltong,longaniza,saucisson,toulouse=toulouse sausage,morcilla,lap cheong=chinese sausage,landjager,boerewurst=boerewors,bockwurst,sujuk=sucuk,droewors,cotechino,finocchiona,thuringer=thuringian
culatello

kitchen | Name something from the ocean that people eat
shrimp=prawns=prawn,fish,crab
lobster,salmon,tuna,oyster=oysters
clam=clams,squid=calamari,octopus,mussels=mussel,scallops=scallop,cod,seaweed=nori=kelp,halibut,shark=shark fin,eel=unagi,swordfish,sardine=sardines,anchovy=anchovies,mahi mahi,sea bass
snapper=red snapper,haddock,flounder,caviar=roe,sea urchin=uni,mackerel,herring,salt=sea salt,crawfish,sole,conch,grouper,abalone,sea cucumber,pollock,monkfish
cuttlefish,whale,turbot,jellyfish,sea snail=whelk=periwinkle,langoustine=scampi,puffer fish=pufferfish=fugu=blowfish,stingray=skate=ray,krill,geoduck,cockles=cockle,barnacles=goose barnacles=percebes=barnacle,samphire=sea beans,sea turtle=turtle,limpet=limpets,razor clam=razor clams,bottarga
sea squirt=sea pineapple=hoya

kitchen | Name a food that's usually yellow | storm
banana=bananas,lemon=lemons,corn
cheese,butter,mustard,pineapple
egg yolk=egg=yolk,mac and cheese=macaroni=macaroni and cheese,popcorn,squash=yellow squash=summer squash,yellow pepper=pepper=bell pepper,pasta=noodles,honey,mango,chips=potato chips,french fries=fries,potato=potatoes,custard,cake=pound cake,curry
cornbread,scrambled eggs,pancakes=pancake,grits,turmeric,grapefruit,pear,lemonade,banana pudding=pudding,star fruit=starfruit=carambola,saffron rice=yellow rice,polenta,spaghetti squash,cheetos=cheese puffs,twinkie=twinkies
wax beans=wax bean,golden delicious=apple=yellow apple,peeps,tortilla chips=nachos,hollandaise,plantain=plantains,lemon meringue pie=lemon bar=lemon bars,piccalilli,ghee,quince,yellow tomato,golden beet=golden beets,canary melon,jackfruit,durian,ackee
passion fruit

kitchen | Name a food that's usually orange | storm
orange=oranges,carrot=carrots,pumpkin=pumpkin pie
cheetos=cheeto,sweet potato=sweet potatoes=yam=yams,cheddar=cheddar cheese=cheese=american cheese,mac and cheese=macaroni and cheese
tangerine,doritos=dorito,goldfish=goldfish crackers,cantaloupe,peach=peaches,apricot=apricots,orange pepper=bell pepper=orange bell pepper,buffalo wings=wings=hot wings,salmon,cheez-its=cheez-it,clementine=cuties=mandarin,butternut squash=squash,mango,papaya
reese's pieces,creamsicle=orange sherbet=sherbet,candy corn,persimmon,orange chicken,nectarine,shrimp=cooked shrimp,nacho cheese=queso=cheese sauce=cheese whiz=cheez whiz,egg yolk,kumquat,buffalo sauce=hot sauce,lobster,circus peanuts,lox=smoked salmon,marmalade
baked beans,tikka masala,thousand island,spaghettios,lentils=red lentils,satsuma,tang,masago=tobiko=roe=ikura,sea urchin=uni,habanero,mimolette,thai tea=thai iced tea,loquat,physalis=cape gooseberry
golden beet

kitchen | Name a spicy food or sauce
hot sauce=tabasco,jalapeno=jalapenos,buffalo wings=hot wings=wings=chicken wings
salsa,curry,habanero,chili=chilli,ghost pepper
hot cheetos=flamin' hot cheetos=takis,sriracha,kimchi,wasabi,horseradish,cayenne=cayenne pepper,chili pepper=chile=red pepper,ramen=spicy ramen,nashville hot chicken=hot chicken,vindaloo,carolina reaper,kung pao chicken=kung pao,enchiladas=enchilada,tacos=taco,serrano=serrano pepper,jerk chicken=jerk
chipotle,jambalaya,gumbo,pad thai,red pepper flakes=chili flakes,chorizo,tom yum=tom yum soup,mapo tofu,arrabbiata=penne all'arrabbiata,ginger,pepper jack=pepperjack,tikka masala,szechuan chicken=szechuan beef=sichuan chicken,andouille,harissa,cholula,scotch bonnet
gochujang,hot pot,sambal=sambal oelek,dan dan noodles,frank's=frank's redhot,peri peri=piri piri,red hots=hot tamales,fireball,green curry,laksa,tteokbokki,phaal=phall,berbere=doro wat,papaya salad=som tam,zhug=zhoug,aguachile
nduja

kitchen | Name a type of pepper | storm
bell=bell pepper=green pepper=red pepper,jalapeno,black=black pepper=peppercorn
ghost=ghost pepper=bhut jolokia,habanero,cayenne,chili=chile
banana=banana pepper,serrano,poblano,carolina reaper=reaper,chipotle,anaheim,scotch bonnet,pepperoncini=peperoncino,paprika,thai=thai chili=bird's eye=birds eye chili,white=white pepper,ancho,shishito
cherry=cherry pepper,cubanelle,tabasco,szechuan=sichuan=szechuan pepper,trinidad scorpion=scorpion=scorpion pepper,hatch=hatch chile,guajillo,pimento=pimiento,arbol=chile de arbol,hungarian wax=hungarian,fresno,pasilla,aleppo,pequin
cascabel,pepper x,padron,espelette=piment d'espelette,long pepper,pink=pink peppercorn,calabrian=calabrian chili,mulato,rocoto,aji amarillo=aji,datil,korean=gochugaru,urfa=urfa biber,peppadew,kashmiri=kashmiri chili
malagueta

kitchen | Name something made with eggs
omelet=omelette,cake,scrambled eggs,french toast
quiche,cookies=cookie,pancakes=pancake,frittata,mayonnaise=mayo
deviled eggs=deviled egg,brownies=brownie,eggs benedict=egg benedict,custard,meringue,egg salad,bread,waffles=waffle,pasta=egg noodles=noodles,eggnog,fried rice,souffle,hollandaise=hollandaise sauce,flan,breakfast burrito,egg mcmuffin=egg sandwich,creme brulee,muffins=muffin
egg drop soup,pudding,carbonara=spaghetti carbonara,crepes=crepe,ice cream,donuts=donut,tiramisu,egg foo young=egg fu yung,shakshuka,huevos rancheros,meatloaf=meatballs,egg roll,macarons=macaron,cheesecake,caesar salad=caesar dressing,challah,angel food cake,lemon curd,spanish tortilla=tortilla espanola
scotch egg=scotch eggs,pavlova,brioche,egg tart,tamagoyaki=tamago,eclair=cream puff=choux pastry,pickled eggs,tempura,bibimbap,cloud bread,zabaglione=sabayon,aioli,marshmallow,century egg=thousand year egg,tempera=paint=tempera paint,menemen,chawanmushi,oeufs en cocotte=shirred eggs=baked eggs,avgolemono
royal icing

kitchen | Name something made from milk
cheese,yogurt,butter,ice cream
cream=heavy cream,milkshake,chocolate milk,pudding,cottage cheese
sour cream,whipped cream,cream cheese,custard,kefir,buttermilk,half and half,condensed milk=evaporated milk,gelato,hot chocolate=cocoa=hot cocoa,latte=cappuccino,milk chocolate=chocolate,frozen yogurt,ricotta,alfredo sauce=alfredo,ghee
whey=whey protein,creamer,flan,curds=cheese curds,sherbet,powdered milk=milk powder,smoothie,bechamel=white sauce,macaroni and cheese=mac and cheese,dulce de leche,eggnog,caramel,mozzarella=cheddar=brie,creme fraiche,panna cotta,fudge,paneer
rice pudding,lassi,tres leches=tres leches cake,skyr,clotted cream,quark,mascarpone,casein,ayran,labneh,junket,kulfi,koumiss=kumis,malted milk,leben,milk paint,rasgulla=gulab jamun,posset
galalith

kitchen | Name something made from corn | storm
popcorn,tortilla=tortillas=corn tortilla,corn bread=cornbread
corn chips=tortilla chips=fritos=doritos=nachos,corn flakes=cornflakes=cereal,corn syrup=high fructose corn syrup,taco shells=taco=tacos
grits,cornstarch=corn starch,tamales=tamale,corn dog=corndog,ethanol=fuel,cornmeal,corn on the cob,whiskey=bourbon,polenta,creamed corn,corn chowder,corn nuts,corn oil,corn muffin
hominy,corn pops=kix,cheetos,candy corn,masa=masa harina,hush puppies=hushpuppies,enchiladas,elote=esquites=street corn,kettle corn,caramel corn=cracker jack,moonshine,succotash,pozole=posole,arepa=arepas,pupusa=pupusas
johnnycake=johnny cakes,animal feed=feed,plastic=bioplastic=biodegradable plastic,corn fritters=corn fritter,sope=sopes=gordita=gorditas,corn husk doll=corn dolly,corn salsa,tostada=tostadas,chicha=chicha morada,atole=champurrado,ugali=pap=nshima=sadza,spoonbread,scrapple,baby corn,kenkey=banku,corn cob pipe=corncob pipe=pipe
huitlacoche

kitchen | Name something made from grapes | storm
wine=red wine=white wine,raisins=raisin
juice=grape juice,jelly=grape jelly,jam
champagne=sparkling wine=prosecco,vinegar=wine vinegar=balsamic vinegar=balsamic,brandy,sangria,cognac,port,fruit salad,grapeseed oil=grape seed oil,vermouth,sherry
popsicle=grape popsicle,fruit leather,grappa,currants=zante currants,sultanas=sultana=golden raisins,verjus=verjuice,cream of tartar=tartaric acid,grape leaves=dolmas=dolma,madeira,marsala
pisco,armagnac,mulled wine=gluhwein,ice wine=icewine=eiswein,raki=arak=ouzo,raisin bread,must=grape must,molasses=pekmez=grape molasses,saba=vincotto,resveratrol=grape seed extract
churchkhela

kitchen | Name a wine or a wine grape | storm
merlot,chardonnay,cabernet sauvignon=cabernet=cab sauv,pinot noir
pinot grigio=pinot gris,champagne,rose,moscato=muscat,sauvignon blanc
riesling,prosecco,malbec,zinfandel=white zinfandel,chianti,bordeaux,syrah=shiraz,port,sangria,burgundy,cava,sangiovese,tempranillo,rioja,sherry,beaujolais=gamay,chablis
concord,barolo,cabernet franc,montepulciano,gewurztraminer,chenin blanc,madeira,marsala,barbera,petite sirah=petite syrah,grenache=garnacha,nebbiolo,amarone,barbaresco,vinho verde,viognier,lambrusco,asti=asti spumante
mourvedre,sancerre,primitivo,brunello=brunello di montalcino,gruner veltliner=gruner,soave,albarino,chateauneuf-du-pape,pinotage,carmenere,semillon,petit verdot,pinot blanc,nero d'avola,sauternes,verdejo,tokaji=tokay=furmint,pinot meunier
assyrtiko

kitchen | Name a kind of tea | storm
green=green tea,black=black tea,chamomile,earl grey
iced=iced tea=sweet tea,mint=peppermint,chai=masala chai,oolong,english breakfast
matcha,white=white tea,herbal=herbal tea,lemon=lemon tea,ginger,bubble=boba=bubble tea,hibiscus,jasmine,raspberry=raspberry leaf,rooibos=red tea,darjeeling,irish breakfast,lavender,ceylon,assam,orange pekoe,spearmint
echinacea,thai=thai tea=thai iced tea,sencha,pu-erh=puerh,yerba mate=mate,lapsang souchong,kombucha,long island iced tea=long island,genmaicha,dandelion,gunpowder,turmeric,lady grey,rose hip=rosehip,barley=barley tea=mugicha,russian caravan,ginseng,nettle
keemun,sassafras,passionflower=passion fruit,hojicha,valerian,butter=yak butter tea=butter tea,london fog,constant comment,linden,gyokuro,tulsi=holy basil,chrysanthemum,dragonwell=longjing,nilgiri,yellow=yellow tea,tieguanyin,buckwheat=soba-cha
silver needle

kitchen | Name a drink that's not water
coke=coca-cola=cola=soda=pop,milk,coffee,juice=orange juice=apple juice
tea,beer,wine,lemonade,sprite,pepsi
dr pepper,gatorade=powerade=sports drink,red bull=energy drink=monster,hot chocolate=cocoa,vodka,whiskey=whisky,smoothie,iced tea,milkshake,root beer,mountain dew,rum,tequila,ginger ale,fanta,margarita,kool-aid,gin,champagne,cider=apple cider
cranberry juice,sparkling water=seltzer=club soda,arizona,la croix=lacroix,hawaiian punch=fruit punch,coconut water,kombucha,snapple,martini,cream soda,eggnog,almond milk=oat milk=soy milk,bubble tea=boba,tomato juice=v8,sake,7up=7-up,brandy,sangria,capri sun,mead,bourbon
slurpee=icee=slushie,tonic water,horchata,yoo-hoo=yoohoo=chocolate milk,prune juice,ginger beer,kefir,mate=yerba mate,irn-bru,mojito,absinthe,lassi,moxie,sarsaparilla,ouzo,soju,ovaltine=horlicks,tang,kvass,birch beer,pisco sour,chicha
tepache

kitchen | Name a brand of soda
coke=coca-cola,pepsi,sprite,dr pepper
mountain dew=mtn dew,fanta,root beer=a&w,7up=7-up,sierra mist=starry,barq's
mug=mug root beer,canada dry,crush=orange crush,sunkist,mello yello,rc cola=royal crown=rc,big red,jones=jones soda,cherry coke=cherry coca-cola,squirt,tab,fresca,surge,crystal pepsi,schweppes,pibb=mr pibb=pibb xtra,poppi,olipop,faygo
shasta,jarritos,ibc,stewart's,inca kola,vernors,cheerwine,san pellegrino=sanpellegrino,irn-bru,moxie,slice,vault,orangina,ramune,dad's=dad's root beer,virgil's,hansen's,zevia,big k,sun drop=sundrop
ale-8-one=ale 8,josta,dr thunder,jolt=jolt cola,diet rite,hires,cactus cooler,boylan,nehi,bundaberg,vimto,double cola,green river,cott,topo chico,club mate,tizer,grapico,thums up
lilt

kitchen | Name a fast food or chain restaurant
mcdonald's,burger king,wendy's,taco bell,kfc=kentucky fried chicken,subway
chick-fil-a=chickfila,pizza hut,domino's,chipotle,in-n-out,five guys,starbucks,dunkin=dunkin donuts
popeyes,arby's,panera=panera bread,panda express,sonic,dairy queen=dq,little caesars,papa john's,jack in the box,carl's jr,olive garden,applebee's,chili's,denny's,ihop,whataburger,culver's,shake shack,white castle,jimmy john's,cheesecake factory,red lobster,outback=outback steakhouse,texas roadhouse,buffalo wild wings,raising cane's=canes
waffle house,del taco,wingstop,jersey mike's,hardee's,cracker barrel,tim hortons,red robin,tgi fridays=fridays,krispy kreme,bojangles,qdoba,long john silver's,zaxby's,quiznos,papa murphy's,jollibee,el pollo loco,firehouse subs=firehouse,noodles and company,church's chicken=churchs,cinnabon,steak n shake,auntie anne's,jamba juice=jamba,habit burger=the habit,pf chang's,portillo's
a&w,checkers=rally's,baskin robbins,captain d's,krystal,nando's,bob evans,golden corral,perkins,mod pizza,dutch bros,einstein bros=einstein bagels,sbarro,wienerschnitzel,taco cabana,cook out=cookout,wawa,boston market,moe's,greggs,pret a manger=pret,zoup,roy rogers,wimpy,schlotzsky's,bonchon,skyline chili,quick
arctic circle

kitchen | Name something sold at a movie theater snack bar
popcorn,candy,soda=coke=drink=pop
nachos,hot dog=hot dogs,m&ms,pretzel=soft pretzel=pretzels
icee=slushie=slurpee,milk duds,water,sour patch kids,skittles,twizzlers=licorice,reese's=reese's pieces,junior mints,raisinets,red vines,chocolate,gummy bears=gummies,ice cream,swedish fish,whoppers
butter,snickers,kit kat=kitkat,starburst,dots,buncha crunch=bunch a crunch,cookie dough bites,mike and ike=mike and ikes,dibs,sno-caps=snowcaps,jujubes=jujyfruits,hot tamales,beer=wine,pizza,cotton candy,goobers
chips,chicken tenders,peanuts,pickle,coffee,lemonade,butterfinger=butterfinger bites,good & plenty,popcorn bucket=bucket,mozzarella sticks,red hots,haribo,maltesers,bon bons=bonbons,cheese cup=jalapenos
now and later

kitchen | Name something you'd cook on a barbecue grill
burger=hamburger=burgers=hamburgers,hot dog=hot dogs,steak
chicken,ribs,corn=corn on the cob,sausage=bratwurst=brats=sausages,kebab=kebabs=shish kebab=kabobs=kabob
shrimp,salmon,pork chops=pork chop=pork,fish,brisket,veggies=vegetables,peppers=bell peppers,onions=onion,wings=chicken wings,zucchini,asparagus,pineapple,mushrooms=portobello=portobello mushroom,potatoes=potato,veggie burger=garden burger=impossible burger
lamb=lamb chops,turkey=turkey burger,eggplant,pizza,peaches=peach,tri-tip,lobster,buns=bread=bun,bacon,smores=marshmallows=marshmallow,pulled pork,halloumi,cheeseburger,tofu,oysters=clams,watermelon
quesadilla,jalapenos=jalapeno poppers=jalapeno,tuna,octopus=squid,duck,banana=bananas,romaine=lettuce=romaine lettuce,tomatoes=tomato,cabbage,avocado,venison,scallops,spatchcock chicken=beer can chicken,flatbread=naan=tortilla,cedar plank=planked salmon,artichoke=artichokes,boerewors
angel food cake=pound cake

kitchen | Name something people eat at Thanksgiving
turkey,stuffing=dressing,mashed potatoes=potatoes
pumpkin pie=pie,gravy,cranberry sauce=cranberries=cranberry,green bean casserole=green beans
sweet potatoes=sweet potato casserole=yams=candied yams,ham,corn,rolls=bread=dinner rolls,mac and cheese=macaroni and cheese,apple pie,pecan pie,cornbread,sweet potato pie,deviled eggs,brussels sprouts,corn casserole=corn pudding=creamed corn,salad,squash=butternut squash,carrots=glazed carrots
wine,biscuits,leftovers=turkey sandwich,cherry pie,apple cider=cider,chicken,soup,peas,cheese=cheese board=cheese ball,whipped cream=cool whip,ambrosia=ambrosia salad,duck=turducken,tofurky=tofu turkey,collard greens=greens,olives,pickles=relish tray
jello=jello salad,lasagna,pumpkin bread,prime rib=roast beef,creamed spinach=spinach,cheesecake=pumpkin cheesecake,pumpkin roll,creamed onions=pearl onions,parsnips,turnips=rutabaga=turnip,sauerkraut,mincemeat pie=mince pie,oysters=oyster stuffing=oyster dressing,giblets=giblet gravy=neck,watergate salad=pistachio salad,wild rice,tamales
succotash

kitchen | Name a Mexican dish or food
taco=tacos,burrito=burritos,quesadilla=quesadillas
nachos,enchilada=enchiladas,guacamole=guac,salsa,tamale=tamales
fajitas=fajita,churro=churros,tortilla=tortillas,rice and beans=refried beans=beans=rice,tostada=tostadas,carne asada,queso,carnitas,chimichanga=chimichangas,torta=tortas,pozole=posole,al pastor=tacos al pastor,elote=street corn=esquites,mole=mole poblano,flautas=flauta=taquitos=taquito,birria
pico de gallo,chile relleno=chiles rellenos=chili relleno,menudo,huevos rancheros,chilaquiles,tres leches=tres leches cake,barbacoa,ceviche,sopapilla=sopapillas,chorizo,horchata,gordita=gorditas,empanada=empanadas,flan,tortilla soup=sopa de tortilla,sope=sopes,chicharron=chicharrones
concha=conchas=pan dulce,cochinita pibil,tinga=chicken tinga,albondigas,machaca,paleta=paletas,huarache=huaraches,cemita=cemitas,lengua,cabrito,aguachile,tlayuda=tlayudas,chiles en nogada=chile en nogada,michelada,chapulines=grasshoppers,huitlacoche
capirotada

kitchen | Name an Italian dish or food
pizza,spaghetti,lasagna=lasagne,pasta
ravioli,fettuccine alfredo=alfredo=fettuccine,tiramisu,chicken parmesan=chicken parm,gelato
risotto,gnocchi,meatballs=meatball=spaghetti and meatballs,cannoli,bruschetta,carbonara,minestrone,calzone,bolognese=spaghetti bolognese=ragu,eggplant parmesan=eggplant parm,pesto,focaccia,caprese=caprese salad,prosciutto,mozzarella,linguine,penne=penne alla vodka
antipasto=antipasti,parmesan,polenta,chicken marsala=marsala,stromboli,salami,cacio e pepe,osso buco=ossobuco,biscotti,tortellini,panini,arancini,panna cotta,ciabatta,chicken piccata=piccata,manicotti,saltimbocca,calamari
amatriciana=bucatini all'amatriciana,frittata,aglio e olio=spaghetti aglio e olio,carpaccio,panettone,pasta e fagioli=pasta fagioli,puttanesca=spaghetti alla puttanesca,porchetta,caponata,ribollita,panzanella,sfogliatella=sfogliatelle,vitello tonnato,supplì,bagna cauda,zeppole=zeppola,semifreddo,bistecca alla fiorentina=florentine steak,panforte
trippa=tripe

kitchen | Name a Japanese dish or food | storm
sushi,ramen,rice,teriyaki=teriyaki chicken=chicken teriyaki
sashimi,tempura,miso soup=miso,udon,soba
mochi,edamame,tofu,gyoza,onigiri=rice ball,katsu=tonkatsu=chicken katsu,wasabi,seaweed=nori,yakisoba,bento=bento box,wagyu=kobe beef,yakitori,takoyaki,matcha,okonomiyaki,dango
curry=japanese curry=curry rice=katsu curry,donburi=gyudon=beef bowl=oyakodon,shabu shabu,sukiyaki,taiyaki,pocky,unagi=eel,natto,karaage=fried chicken,nigiri,maki=sushi roll,tamagoyaki=tamago,omurice,senbei=rice crackers,umeboshi,dorayaki,sake
hibachi,anko=red bean paste,daifuku,takuan=tsukemono=pickles,oden,chawanmushi,melonpan=melon pan,okayu,ikura,fugu=puffer fish,soy sauce,yuzu,konjac=shirataki=konnyaku,yokan,nikujaga,champon,basashi
shiokara

kitchen | Name an Indian dish or food | storm
curry,naan,tikka masala=chicken tikka masala,samosa=samosas
butter chicken,rice,biryani,tandoori chicken=tandoori,chai
dal=daal=lentils,paneer,vindaloo,roti=chapati,korma,saag paneer=palak paneer=saag=palak,dosa=masala dosa,lassi=mango lassi,chutney,pakora=pakoras=bhaji,raita,gulab jamun,papadum=poppadom=papad=pappadum,chana masala=chole=chickpea curry,aloo gobi,idli,mango=mangoes,pani puri=golgappa=puchka
basmati=basmati rice,rogan josh,kheer,paratha,vada pav,kebab=seekh kebab,jalebi,madras,pav bhaji,ghee,ladoo=laddu=laddoo,rasmalai,bhel puri,kulfi,malai kofta=kofta,sambar,puri=poori=chole bhature=bhature,chaat=aloo tikki,uttapam
halwa,masala,mutter paneer=matar paneer,khichdi,upma,vada=medu vada,baingan bharta,poha,barfi=burfi,jalfrezi,dhansak,bhindi masala=bhindi,dhokla,thali,rasam,rasgulla,nihari,haleem
litti chokha

kitchen | Name a food or drink named after a place | storm
french fries,hamburger=burger,swiss cheese=swiss,french toast,belgian waffle=belgian waffles
philly cheesesteak=philly,buffalo wings,champagne,cheddar,italian sausage=italian sub,brussels sprouts
danish,new york strip=new york cheesecake,boston cream pie=boston cream,kentucky fried chicken,canadian bacon,english muffin,frankfurter,greek yogurt=greek salad,parmesan,long island iced tea,california roll,black forest cake=black forest ham=black forest gateau,irish coffee=irish stew=irish cream,bologna,mongolian beef,baked alaska,chicago deep dish=deep dish=chicago dog=chicago style pizza,key lime pie=key lime,bourbon,turkish delight,scotch,dijon=dijon mustard
yorkshire pudding,vienna sausage=wiener,peking duck,moscow mule,singapore sling=singapore noodles,manhattan,mandarin orange=mandarin,spanish rice=spanish omelette,texas toast,nashville hot chicken,szechuan chicken=szechuan beef,swedish meatballs=swedish fish,cayenne=cayenne pepper,tabasco,hawaiian pizza=hawaiian roll,worcestershire sauce=worcestershire,russian dressing,berliner,denver omelet=denver omelette,neapolitan ice cream=neapolitan,bakewell tart=bakewell,tequila,cognac
burgundy=beef bourguignon,bordeaux,cornish pasty=cornish hen=cornish game hen,scotch egg,jerusalem artichoke,lima beans=lima bean,bolognese,chicken kiev=chicken kyiv,mocha,java,darjeeling=ceylon tea,brazil nut,gouda,edam,gorgonzola,welsh rarebit,kobe beef=kobe,basque cheesecake,pilsner,port,seville orange,currant=currants,lancashire hotpot
eccles cake

kitchen | Name something that's usually pickled, or tastes good pickled | storm
cucumber=cucumbers=pickle=pickles,onion=onions=red onion,egg=eggs
cabbage=sauerkraut=kimchi,beet=beets=beetroot,jalapeno=jalapenos,pepper=peppers=bell pepper
herring,okra,ginger,carrot=carrots,garlic,olive=olives,radish=radishes=daikon,green bean=green beans=dilly beans,pigs feet,cauliflower,fish,asparagus,banana pepper=banana peppers=pepperoncini
tomato=tomatoes=green tomatoes,watermelon rind=watermelon,mushroom=mushrooms,corn=baby corn,mango,turnip=turnips,capers=caper,lemon=lemons,relish,celery,zucchini,artichoke=artichoke hearts=artichokes,plum=plums=umeboshi,sausage=hot dog=sausages
brussels sprouts,grape leaves=grapes=grape,lime=limes,cherry=cherries,peach=peaches,walnut=walnuts,eggplant,garlic scapes=ramps,mustard greens,crab apple=crabapple=crab apples,beef=corned beef=tongue,rhubarb,fiddleheads=fiddlehead,eel,lotus root
samphire

kitchen | Name something you'd find in a baker's pantry | storm
flour,sugar,yeast,baking soda
salt,baking powder,vanilla=vanilla extract,chocolate chips=chocolate,butter
eggs,cocoa powder=cocoa,brown sugar,sprinkles,cinnamon,powdered sugar=icing sugar=confectioners sugar,oil=vegetable oil,milk,nuts=walnuts=pecans=almonds,food coloring,cornstarch,oats,honey,raisins,shortening=crisco,frosting=icing,molasses,cream of tartar,almond extract
nutmeg,ginger,corn syrup,cloves,coconut=coconut flakes=shredded coconut,maple syrup=syrup,parchment paper,peanut butter,condensed milk=evaporated milk=sweetened condensed milk,marshmallows,gelatin,whole wheat flour,buttermilk powder=buttermilk=milk powder,bread flour,almond flour,sesame seeds=poppy seeds,allspice,cardamom,sourdough starter=starter,dried fruit=cranberries
rye flour,lemon extract=lemon,fondant,espresso powder,pudding mix,semolina,vital wheat gluten=gluten,xanthan gum,malt=malt powder=diastatic malt,meringue powder,cake flour,rolling pin,tapioca starch,marzipan=almond paste,mace,turbinado sugar=demerara,dragees,citric acid,orange blossom water=rose water
lye

kitchen | Name a way to cook something | storm
bake=baking,fry=frying=pan fry,boil=boiling
grill=grilling=barbecue=bbq,roast=roasting,microwave=microwaving=nuke,steam=steaming
saute=sauteing,broil=broiling,deep fry=deep frying,simmer=simmering,smoke=smoking,poach=poaching,toast=toasting,air fry=air frying,slow cook=slow cooking,braise=braising,stir fry=stir frying,sear=searing
stew=stewing,sous vide,scramble=scrambling,blanch=blanching,pressure cook=pressure cooking,char=charring=blacken,rotisserie=spit roast,caramelize=caramelizing,parboil,scald=scalding,griddle,flambe,brown
reduce=reducing,confit,hard boil=soft boil,fricassee,baste,coddle,sweat,en papillote=papillote,shirr,torch=blowtorch,velvet=velveting,cure=curing,jug,tandoor=tandoori
planking=plank

kitchen | Name a dessert that isn't a cake or cookie
ice cream,brownie=brownies,pie=apple pie=pumpkin pie,pudding
cheesecake,sundae,tiramisu,jello=jelly=jell-o,fudge,cannoli
creme brulee,donut=doughnut=donuts,candy,chocolate=chocolate mousse=mousse,flan,cobbler,milkshake,sorbet=sherbet,gelato,smores,eclair=eclairs,rice krispies treats=rice krispie treats=rice krispies treat,churro=churros,parfait,frozen yogurt,banana split,souffle,baklava,custard,popsicle
crisp=apple crisp=crumble,cream puff=cream puffs=profiteroles=profiterole,panna cotta,fruit salad=fruit,strudel=apple strudel,trifle,truffle=truffles,tart=fruit tart,caramel apple=candy apple,funnel cake,bread pudding,fondue,banana pudding,mochi,crepe=crepes,beignet=beignets,danish,macaron=macarons,turnover=apple turnover,bananas foster,blondie=blondies,yogurt
cherries jubilee,meringue,rice pudding,baked alaska,pavlova,sticky toffee pudding,granita,shaved ice=snow cone,gulab jamun,zabaglione=sabayon,peach melba,halva=halwa,spumoni,affogato,clafoutis,semifreddo,eton mess,syllabub,blancmange,spotted dick,junket,floating island=ile flottante
posset

kitchen | Name something that melts | storm
ice,ice cream,chocolate
butter,cheese,snow,candle=wax=candles,popsicle
marshmallow=marshmallows,snowman,crayon=crayons,plastic,metal,gold,iron,glacier=glaciers=ice cap,ice cube=ice cubes,steel,sugar,lead,silver,margarine,lava=rock=rocks,cotton candy
solder,glass,jello,aluminum=aluminium,coconut oil,slushie=slurpee,rubber,fat=lard,igloo,icicle=icicles,wicked witch=wicked witch of the west=witch,lip balm=chapstick=lipstick,copper,tin,frost,asphalt=tar,mercury
gallium,fondue,caramel,sherbet=sorbet=gelato,cough drop=lozenge=pill=tablet,frosting=icing,soap,heart=hearts,hail,permafrost,nuclear reactor=reactor core,olaf,iceberg=icebergs,gummy bear=gummy bears,salt,deodorant
your face=brain

culture | Name a Disney princess or heroine
cinderella,ariel=little mermaid
belle,snow white,elsa
jasmine,rapunzel,mulan,moana,aurora=sleeping beauty,tiana,anna,pocahontas,merida
tinker bell=tinkerbell,raya,mirabel=mirabel madrigal,megara=meg,alice,esmeralda,lilo,jane=jane porter,vanellope=vanellope von schweetz,wendy=wendy darling
maid marian,judy hopps,nala,minnie mouse=minnie,giselle,kida=kidagakash,nani,isabela=isabela madrigal,asha
eilonwy

culture | Name an animated Disney movie
frozen,lion king,little mermaid,cinderella
aladdin,snow white=snow white and the seven dwarfs,moana,beauty and the beast,mulan
tangled,bambi,encanto,dumbo,pinocchio,peter pan,zootopia,lilo & stitch,sleeping beauty,alice in wonderland,tarzan,big hero 6,hercules,princess and the frog,pocahontas,jungle book,wreck-it ralph
101 dalmatians=one hundred and one dalmatians,lady and the tramp,winnie the pooh,hunchback of notre dame,aristocats,fox and the hound,robin hood,bolt,frozen 2=frozen ii,raya and the last dragon,moana 2,fantasia,emperor's new groove,sword in the stone,atlantis=atlantis the lost empire,treasure planet,rescuers,brother bear
wish,chicken little,strange world,meet the robinsons,zootopia 2,ralph breaks the internet,oliver & company,great mouse detective,black cauldron,rescuers down under,home on the range,saludos amigos,three caballeros,fantasia 2000,melody time,make mine music,adventures of ichabod and mr toad
fun and fancy free

culture | Name a Disney or Pixar villain
ursula,scar,maleficent
jafar,captain hook=hook,cruella de vil=cruella,evil queen=queen grimhilde
gaston,hades,lotso=lotso huggin bear,syndrome,hans=prince hans,queen of hearts,mother gothel=gothel,dr facilier=doctor facilier=shadow man,lady tremaine=evil stepmother=stepmother=wicked stepmother,sid=sid phillips,randall=randall boggs,shere khan,kaa,yzma,frollo=judge claude frollo=claude frollo
governor ratcliffe=ratcliffe,shan yu,emperor zurg=zurg,king candy=turbo,oogie boogie,hopper,stinky pete=prospector,chick hicks,ernesto de la cruz,te ka,tamatoa,bellwether=dawn bellwether,professor ratigan=ratigan,prince john,madam mim=mad madam mim,clayton
darla=darla sherman,chef skinner=skinner,auto,charles muntz=muntz,al mcwhiggin=al,anton ego,screenslaver,gabby gabby,horned king,mcleach=percival mcleach,madame medusa=medusa,rourke=commander rourke,edgar=edgar balthazar,stromboli,honest john,sykes,captain gantu=gantu
alameda slim

culture | Name a Harry Potter character
harry potter=harry,hermione granger=hermione,ron weasley=ron,voldemort=lord voldemort=tom riddle,dumbledore=albus dumbledore
snape=severus snape,hagrid=rubeus hagrid,draco malfoy=draco=malfoy,sirius black=sirius,dobby,ginny weasley=ginny,neville longbottom=neville
luna lovegood=luna,mcgonagall=minerva mcgonagall=professor mcgonagall,bellatrix lestrange=bellatrix,fred weasley=fred,george weasley=george,hedwig,lupin=remus lupin,cedric diggory=cedric,umbridge=dolores umbridge,crabbe=vincent crabbe,goyle=gregory goyle,cho chang=cho,dudley dursley=dudley,mad-eye moody=moody=alastor moody,lucius malfoy=lucius,peter pettigrew=pettigrew=wormtail,molly weasley=molly=mrs weasley,arthur weasley=arthur=mr weasley,percy weasley=percy,seamus finnigan=seamus,dean thomas,lily potter=lily,james potter=james
petunia dursley=aunt petunia=petunia,vernon dursley=uncle vernon=vernon,filch=argus filch,flitwick=filius flitwick=professor flitwick,trelawney=sybill trelawney=professor trelawney,tonks=nymphadora tonks,gilderoy lockhart=lockhart,quirrell=professor quirrell=quirinus quirrell,fleur delacour=fleur,viktor krum=krum=victor krum,moaning myrtle=myrtle,nearly headless nick=sir nicholas,peeves,kreacher,fawkes,crookshanks,scabbers,buckbeak,bill weasley=bill,charlie weasley=charlie,sprout=professor sprout=pomona sprout,cornelius fudge=fudge,rita skeeter=rita,aragog
nagini,fluffy,oliver wood,lavender brown=lavender,parvati patil=parvati,padma patil=padma,slughorn=horace slughorn,narcissa malfoy=narcissa,barty crouch=barty crouch jr=barty crouch sr,ollivander=garrick ollivander,griphook,mrs norris,kingsley shacklebolt=kingsley,lee jordan,colin creevey,madam pomfrey=poppy pomfrey,grindelwald=gellert grindelwald,winky,fenrir greyback=greyback,xenophilius lovegood,mundungus fletcher=mundungus,madam hooch=hooch,pansy parkinson=pansy,bathilda bagshot,professor binns=binns
ludo bagman

culture | Name a Star Wars character
darth vader=anakin skywalker=vader=anakin,luke skywalker=luke,yoda,princess leia=leia=leia organa
han solo=han,chewbacca=chewie,r2-d2=r2d2,c-3po=c3po,obi-wan kenobi=obi wan=ben kenobi
palpatine=emperor palpatine=darth sidious=emperor=the emperor,grogu=baby yoda,boba fett,rey=rey skywalker=rey palpatine,kylo ren=ben solo,darth maul=maul,jar jar binks=jar jar,padme=padme amidala=queen amidala,finn,bb-8=bb8,jabba the hutt=jabba,mandalorian=din djarin=mando,ahsoka=ahsoka tano,lando calrissian=lando,mace windu,count dooku=dooku,general grievous=grievous,qui-gon jinn=qui gon,poe dameron=poe
jango fett,snoke=supreme leader snoke,captain phasma=phasma,cassian andor=andor=cassian,jyn erso=jyn,ackbar=admiral ackbar,grand moff tarkin=tarkin,k-2so=k2so,captain rex=rex,ezra bridger=ezra,sabine wren=sabine,hera syndulla=hera,thrawn=grand admiral thrawn,rose tico=rose,maz kanata=maz,general hux=hux,greedo,watto,sebulba,bossk
wicket=wicket w warrick,wedge antilles=wedge,uncle owen=owen lars,aunt beru=beru,shmi skywalker=shmi,bo-katan=bo-katan kryze,moff gideon,saw gerrera,cad bane,asajj ventress=ventress,greef karga,kit fisto,plo koon,bib fortuna,ig-88,nien nunb,salacious crumb=salacious b crumb,captain panaka,boss nass
max rebo

culture | Name a Marvel hero
spider-man=spiderman=peter parker,iron man=tony stark,captain america=steve rogers,hulk=bruce banner,thor
wolverine=logan,black widow=natasha romanoff,deadpool=wade wilson,black panther=t'challa,doctor strange=dr strange=stephen strange,ant-man=scott lang
captain marvel=carol danvers,hawkeye=clint barton,groot,star-lord=peter quill,scarlet witch=wanda maximoff=wanda,professor x=charles xavier,storm=ororo munroe,rocket raccoon=rocket,daredevil=matt murdock,vision,cyclops=scott summers,winter soldier=bucky=bucky barnes,falcon=sam wilson,human torch=johnny storm,thing=ben grimm,mr fantastic=mister fantastic=reed richards,invisible woman=sue storm=invisible girl,gamora,drax,shang-chi,moon knight=marc spector
ghost rider=johnny blaze,punisher=frank castle,jean grey=phoenix,wasp=hope van dyne,war machine=rhodey=james rhodes,quicksilver=pietro maximoff,rogue,gambit=remy lebeau,nightcrawler=kurt wagner,beast=hank mccoy,iceman=bobby drake,she-hulk=jennifer walters,ms marvel=kamala khan,luke cage,jessica jones,iron fist=danny rand,miles morales,kitty pryde=shadowcat,colossus,jubilee,silver surfer,blade
mantis,nebula,nick fury,valkyrie,wong,nova,cable,domino,psylocke,elektra,cloak=dagger=cloak and dagger,ironheart=riri williams,adam warlock,sentry,squirrel girl=doreen green,hercules,wonder man=simon williams,havok,longshot,beta ray bill,howard the duck,moon girl
darkhawk

culture | Name a comic book or superhero movie villain
joker,thanos,lex luthor,green goblin=norman osborn,loki
penguin=oswald cobblepot,magneto,venom,bane,two-face=harvey dent,riddler=edward nygma
doctor octopus=doc ock=dr octopus=otto octavius,catwoman=selina kyle,ultron,harley quinn=harley,doctor doom=dr doom=victor von doom,scarecrow,poison ivy,mr freeze=mister freeze=victor fries,red skull,sandman,general zod=zod,hela,killmonger=erik killmonger,mystique,galactus,lizard=curt connors,ra's al ghul,carnage=cletus kasady,darkseid,kingpin=wilson fisk,mysterio=quentin beck
electro=max dillon,vulture=adrian toomes,rhino,sabretooth=victor creed,agatha harkness=agatha,juggernaut,deathstroke=slade wilson,brainiac,apocalypse=en sabah nur,black adam,doomsday,sinestro,kang=kang the conqueror,ronan=ronan the accuser,ego,killer croc,deadshot,clayface,cheetah,ares,reverse flash=eobard thawne,captain cold
gorilla grodd,black manta,steppenwolf,dormammu,namor,hobgoblin,mandarin,mad hatter,taskmaster,bizarro,mr mxyzptlk=mister mxyzptlk=mxyzptlk,modok,bullseye,dark phoenix,enchantress,abomination=emil blonsky,whiplash=ivan vanko,zemo=baron zemo=helmut zemo,stryker=william stryker,king shark,peacemaker,starro,sauron
amora

culture | Name a DC Comics hero
batman=bruce wayne,superman=clark kent,wonder woman=diana prince
flash=barry allen=the flash,aquaman=arthur curry,green lantern=hal jordan,robin=dick grayson,supergirl=kara zor-el
batgirl=barbara gordon,cyborg=victor stone,shazam=billy batson=captain marvel,green arrow=oliver queen,nightwing,catwoman,black canary,beast boy=garfield logan,raven,starfire,batwoman,martian manhunter=j'onn j'onzz,blue beetle=jaime reyes,constantine=john constantine,harley quinn
zatanna,superboy,hawkman,hawkgirl,peacemaker,red hood=jason todd,swamp thing,booster gold,huntress,kid flash=wally west,john stewart,atom=ray palmer,doctor fate=dr fate,plastic man,red robin=tim drake,vixen
black lightning,static=static shock=virgil hawkins,mister terrific=mr terrific,rorschach=dr manhattan=doctor manhattan=nite owl=silk spectre=ozymandias,firestorm,steel,metamorpho,question=the question,orphan=cassandra cain,krypto,guy gardner,animal man,elongated man,big barda,mister miracle=mr miracle,ragman,wildcat
deadman

culture | Name a sitcom
friends,the office=office,seinfeld,big bang theory,modern family,full house
how i met your mother,parks and recreation=parks and rec,brooklyn nine-nine=brooklyn 99,simpsons,fresh prince of bel-air=fresh prince,two and a half men,cheers,frasier
30 rock,abbott elementary,new girl,family matters,arrested development,fuller house,the middle=middle,it's always sunny in philadelphia=always sunny=its always sunny,i love lucy,everybody loves raymond,community,schitt's creek,home improvement,that '70s show,young sheldon,king of queens,george lopez,black-ish=blackish,malcolm in the middle,gilligan's island,mash=m*a*s*h,married with children,golden girls,brady bunch,superstore,the good place=good place,will and grace
scrubs,ghosts,happy days,roseanne,three's company,martin,living single,everybody hates chris,boy meets world,cosby show,curb your enthusiasm,the nanny=nanny,last man standing,mom,family guy,fawlty towers,mr bean,3rd rock from the sun,the jeffersons=jeffersons,all in the family,good times,sanford and son,the goldbergs=goldbergs,2 broke girls,fresh off the boat,king of the hill,honeymooners,the it crowd=it crowd,peep show
veep,step by step,mike and molly,diff'rent strokes,sister sister,bewitched,i dream of jeannie,taxi,alf,night court,wings,newhart,becker,andy griffith show,leave it to beaver,designing women,mork & mindy,laverne & shirley,the inbetweeners=inbetweeners,blackadder,only fools and horses,dharma and greg,spin city,just shoot me,newsradio,perfect strangers,wkrp in cincinnati,mary tyler moore show=mary tyler moore,father ted
'allo 'allo

culture | Name a reality or competition TV show
survivor,american idol,the voice=voice,big brother,america's got talent=agt
bachelor=bachelorette,dancing with the stars,amazing race,love island,shark tank,keeping up with the kardashians=kardashians
hell's kitchen,masterchef,ninja warrior=american ninja warrior,real housewives=real housewives of beverly hills,jersey shore,rupaul's drag race=drag race,project runway,great british bake off=great british baking show=bake off,masked singer,top chef,chopped,the traitors=traitors,love is blind,teen mom=16 and pregnant,pawn stars,duck dynasty,the apprentice=apprentice,america's next top model=antm,storage wars,squid game the challenge
biggest loser,fear factor,the x factor=x factor,so you think you can dance,too hot to handle,naked and afraid,deadliest catch,the challenge=challenge,dance moms,cake boss,iron chef,kitchen nightmares,nailed it,the mole=mole,ink master,forged in fire,below deck,vanderpump rules,married at first sight,90 day fiance,queer eye,britain's got talent
the osbournes=osbournes,toddlers and tiaras,here comes honey boo boo,the circle=circle,undercover boss,wipeout,sister wives,selling sunset,the real world=real world,the simple life=simple life,cops,house hunters,ultimate fighter,face off,the hills=hills=laguna beach,alone,dating naked,flavor of love,rock of love,making the band,joe millionaire,blown away
the repair shop=repair shop

culture | Name a game show
jeopardy,wheel of fortune,price is right=the price is right,family feud
deal or no deal,who wants to be a millionaire,let's make a deal,are you smarter than a 5th grader=are you smarter than a fifth grader,cash cab,hollywood squares
newlywed game,password,the weakest link=weakest link,double dare,minute to win it,match game,the wall=wall,the chase=chase,supermarket sweep,1 vs 100=one vs 100,press your luck,dating game,legends of the hidden temple,pyramid=$25000 pyramid=100000 pyramid,name that tune,the floor=floor,figure it out,wipeout,1% club=the 1% club,don't forget the lyrics
beat shazam,to tell the truth,pictionary,gong show,concentration,the cube=cube,card sharks,win ben stein's money,hole in the wall,win lose or draw,whose line is it anyway,catch 21,blockbusters,countdown,pointless,mastermind,tic-tac-dough,tattletales,sale of the century,what's my line,joker's wild
you bet your life,beat the clock,celebrity name game,lingo,only connect,taskmaster,the hustler,tipping point,scrabble,university challenge,truth or consequences,whammy,chain reaction,american gladiators,remote control,singled out,street smarts,bullseye,takeshi's castle=mxc,twenty one,finders keepers
million pound drop=million dollar money drop

culture | Name a Netflix original series
stranger things,squid game,wednesday,bridgerton,orange is the new black
house of cards,the crown=crown,ozark,you,cobra kai,money heist=la casa de papel,queen's gambit
black mirror,13 reasons why,outer banks,the witcher=witcher,ginny and georgia,emily in paris,narcos,love is blind,bojack horseman,tiger king,big mouth,umbrella academy,mindhunter,russian doll,never have i ever,unbreakable kimmy schmidt,altered carbon,lupin,dark,daredevil,one piece,arcane,adolescence,virgin river,locke and key
beef,baby reindeer,the haunting of hill house=haunting of hill house,maid,dahmer=monster,making a murderer,chilling adventures of sabrina=sabrina,fuller house,glow,the ranch=ranch,santa clarita diet,grace and frankie,sweet tooth,avatar the last airbender,shadow and bone,midnight mass,inventing anna,firefly lane,nobody wants this,sense8,master of none,atypical,heartstopper,lost in space,the diplomat=diplomat,the night agent=night agent,3 body problem=three body problem
the lincoln lawyer=lincoln lawyer,sandman,somebody feed phil,ratched,behind her eyes,hollywood,halston,jessica jones,luke cage,kaos,the good place=good place,the oa=oa,unorthodox,the society=society,chef's table,castlevania,disenchantment,godless,the kominsky method=kominsky method,sweet magnolias,ripley,a man in full,bodkin,lilyhammer,hemlock grove,marco polo
bloodline

culture | Name a TV drama
breaking bad,game of thrones,grey's anatomy,the walking dead=walking dead,stranger things,sopranos
law and order=svu=law and order svu,better call saul,succession,the wire=wire,mad men,house=house md,ncis,csi,yellowstone
lost,downton abbey,house of the dragon,last of us,criminal minds,er,euphoria,ozark,the crown=crown,suits,peaky blinders,prison break,dexter,sherlock,vampire diaries,riverdale,severance,this is us,the bear=bear,supernatural,gossip girl,chicago fire,the boys=boys,scandal,the west wing=west wing,outlander,24,homeland,handmaid's tale
house of cards,white lotus,orange is the new black,bones,the x-files=x-files,twin peaks,blue bloods,9-1-1=911,the good doctor=good doctor,friday night lights,how to get away with murder,the mentalist=mentalist,true detective,fargo,the americans=americans,hannibal,true blood,sons of anarchy,the pitt=pitt,shogun,andor,chernobyl,band of brothers,the shield=shield,six feet under,deadwood,hill street blues,nypd blue,buffy=buffy the vampire slayer,dallas,dynasty
boardwalk empire,one tree hill,dawson's creek,the oc=oc,veronica mars,gilmore girls,westworld,mr robot,the good wife=good wife,oz,rome,vikings,the tudors=tudors,ray donovan,billions,bridgerton,matlock,murder she wrote,columbo,miami vice,magnum pi,st elsewhere,thirtysomething,la law,justified,treme,halt and catch fire,the leftovers=leftovers,line of duty,broadchurch,luther,rectify
slow horses

culture | Name a cartoon TV show
spongebob=spongebob squarepants,simpsons,tom and jerry,scooby-doo,family guy,south park
rick and morty,looney tunes=bugs bunny,flintstones,adventure time,phineas and ferb,bluey,peppa pig,rugrats
avatar=avatar the last airbender,fairly oddparents=fairly odd parents,teen titans=teen titans go,powerpuff girls,pokemon,futurama,bob's burgers,american dad,jetsons,smurfs,dora the explorer=dora,king of the hill,arthur,regular show,gravity falls,kim possible,paw patrol,ben 10,mickey mouse clubhouse=mickey mouse,hey arnold,dexter's laboratory,garfield=garfield and friends,transformers,he-man=he-man and the masters of the universe,teenage mutant ninja turtles=tmnt=ninja turtles,x-men,batman=batman the animated series,johnny bravo
ed edd n eddy=ed edd and eddy,courage the cowardly dog,invader zim,popeye,bojack horseman,big mouth,danny phantom,jimmy neutron,archer,steven universe,animaniacs,doug,catdog,ren and stimpy,wild thornberrys,my little pony,amazing world of gumball=gumball,total drama island=total drama,yogi bear=yogi bear show,inspector gadget,recess,ducktales,thundercats,beavis and butt-head=beavis and butthead,daria,the boondocks=boondocks,samurai jack,the owl house=owl house,codename kids next door=kids next door,foster's home for imaginary friends
rocko's modern life,pink panther,care bears,caillou,magic school bus,the proud family=proud family,woody woodpecker,pinky and the brain,speed racer,g.i. joe,rocky and bullwinkle,darkwing duck,the critic=critic,wacky races,top cat,space ghost=space ghost coast to coast,the tick=tick,jem=jem and the holograms,jonny quest,captain planet,heathcliff,home movies,duckman,dr katz,clone high,underdog,rocket power,mr magoo,huckleberry hound,secret squirrel
gerald mcboing-boing

culture | Name an anime series or movie
naruto=naruto shippuden,dragon ball z=dragon ball=dbz=dragonball z,pokemon,one piece,attack on titan,demon slayer
death note,my hero academia,spirited away,sailor moon,jujutsu kaisen,bleach,my neighbor totoro=totoro,hunter x hunter
fullmetal alchemist=fullmetal alchemist brotherhood,yu-gi-oh=yugioh,one punch man,howl's moving castle,cowboy bebop,princess mononoke,spy x family,tokyo ghoul,akira,black clover,chainsaw man,sword art online,ponyo,kiki's delivery service,neon genesis evangelion=evangelion,digimon,astro boy,speed racer,haikyuu=haikyu,inuyasha,fairy tail,ghost in the shell,beyblade,your name,solo leveling,jojo's bizarre adventure=jojo
code geass,gundam=mobile suit gundam,mob psycho 100=mob psycho,re:zero,black butler,soul eater,vinland saga,blue lock,grave of the fireflies,castle in the sky,boy and the heron,the wind rises=wind rises,nausicaa=nausicaa of the valley of the wind,trigun,samurai champloo,yu yu hakusho,frieren,steins;gate,berserk,oshi no ko,food wars,assassination classroom,ouran high school host club=ouran,fruits basket,dr stone,the promised neverland=promised neverland,made in abyss,cardcaptor sakura=cardcaptors
lupin iii=lupin the third,paprika,perfect blue,a silent voice=silent voice,rurouni kenshin,dandadan,monster,hellsing,flcl,slam dunk,ranma 1/2=ranma,parasyte,psycho-pass,k-on,zatch bell,azumanga daioh,porco rosso,whisper of the heart,weathering with you,kaguya-sama=kaguya sama love is war,violet evergarden,gurren lagann,serial experiments lain=lain,mushishi,revolutionary girl utena=utena,barakamon,ping pong=ping pong the animation
legend of the galactic heroes

culture | Name a Steven Spielberg movie | storm
jaws,jurassic park
e.t.=e.t. the extra-terrestrial,indiana jones=raiders of the lost ark=indiana jones and the raiders of the lost ark,saving private ryan
schindler's list,ready player one,hook,war of the worlds,catch me if you can,close encounters of the third kind=close encounters,west side story,the fabelmans=fabelmans,lincoln,minority report
the bfg=bfg,the lost world=lost world=jurassic park 2=the lost world jurassic park,war horse,indiana jones and the last crusade=last crusade,indiana jones and the temple of doom=temple of doom,indiana jones and the kingdom of the crystal skull=kingdom of the crystal skull,ai=artificial intelligence=a.i. artificial intelligence,the terminal=terminal,bridge of spies,the post=post
the color purple=color purple,munich,adventures of tintin=tintin,amistad,empire of the sun,duel,1941,always,sugarland express,twilight zone the movie
disclosure day

culture | Name a Tom Hanks movie | storm
forrest gump,toy story,cast away=castaway,saving private ryan
big,polar express,apollo 13,green mile,the da vinci code=da vinci code
the terminal=terminal,captain phillips,sully,you've got mail,sleepless in seattle,a league of their own=league of their own,catch me if you can,philadelphia,splash,a man called otto=man called otto,elvis,turner & hooch,the post=post,toy story 3,toy story 2,toy story 4
a beautiful day in the neighborhood=beautiful day in the neighborhood,saving mr banks,joe versus the volcano=joe vs the volcano,angels & demons,the burbs=burbs,bridge of spies,road to perdition,pinocchio,cloud atlas,news of the world,greyhound,inferno,that thing you do,the money pit=money pit,larry crowne,bachelor party,extremely loud and incredibly close
finch,charlie wilson's war,asteroid city,here,dragnet,the ladykillers=ladykillers,the bonfire of the vanities=bonfire of the vanities,volunteers,a hologram for the king=hologram for the king,the circle=circle,punchline,the man with one red shoe=man with one red shoe,ithaca,phoenician scheme=the phoenician scheme,mazes and monsters,nothing in common,he knows you're alone
every time we say goodbye

culture | Name a horror movie
halloween,it,saw,scream,friday the 13th,the exorcist=exorcist
nightmare on elm street=a nightmare on elm street,the conjuring=conjuring,the shining=shining,get out,psycho,texas chainsaw massacre=texas chain saw massacre,annabelle,insidious,us
jaws,paranormal activity,child's play=chucky,the ring=ring,a quiet place=quiet place,smile,the nun=nun,five nights at freddy's=fnaf,blair witch project=the blair witch project,terrifier,final destination,the grudge=grudge,hereditary,midsommar,alien,the purge=purge,carrie,m3gan=megan,poltergeist,barbarian,nosferatu,talk to me,sinister,night of the living dead,dawn of the dead,hellraiser,pet sematary,28 days later,candyman
the omen=omen,rosemary's baby,the thing=thing,the birds=birds,nope,weapons,sinners,the babadook=babadook,the witch=witch=the vvitch,longlegs,pearl,x,the hills have eyes=hills have eyes,i know what you did last summer,the evil dead=evil dead,dracula,frankenstein,black phone=the black phone,it follows,the strangers=strangers,hostel,orphan,the descent=descent,cabin in the woods,the lighthouse=lighthouse,split,misery,the amityville horror=amityville horror,the cabinet of dr caligari=cabinet of dr. caligari,suspiria,train to busan
the wicker man=wicker man,jeepers creepers,gremlins,cujo,christine,children of the corn,the fly=fly,the others=others,the human centipede=human centipede,cloverfield,the invisible man=invisible man,creature from the black lagoon,the wolf man=wolf man=wolfman,the mummy=mummy,ready or not,let the right one in,rec,audition,black christmas,phantasm,sleepaway camp,the fog=fog,the substance=substance,the blob=blob,the haunting=haunting,re-animator=reanimator,house of 1000 corpses,ginger snaps,ringu,eraserhead,peeping tom,house=hausu
eyes without a face

culture | Name a Christmas movie
home alone,elf,the grinch=grinch=how the grinch stole christmas,polar express
santa clause=the santa clause,a christmas story=christmas story,it's a wonderful life,die hard,national lampoon's christmas vacation=christmas vacation,nightmare before christmas
miracle on 34th street,a christmas carol=christmas carol,rudolph=rudolph the red-nosed reindeer,love actually,frosty the snowman=frosty,home alone 2,a charlie brown christmas=charlie brown christmas,white christmas,jingle all the way,klaus,muppet christmas carol,the holiday=holiday,four christmases,gremlins,red one,arthur christmas,the christmas chronicles=christmas chronicles,bad santa,violent night
scrooged,fred claus,jack frost,deck the halls,krampus,spirited,daddy's home 2,candy cane lane,holiday inn,the preacher's wife=preacher's wife,meet me in st louis,last christmas,the holdovers=holdovers,office christmas party,the family stone=family stone,the shop around the corner=shop around the corner,holidate,noelle,a christmas prince=christmas prince,princess switch
lethal weapon,eyes wide shut,batman returns,trading places,ernest saves christmas,this christmas,santa claus is comin' to town=santa claus is coming to town,the year without a santa claus=year without a santa claus,unaccompanied minors,surviving christmas,black christmas,christmas with the kranks,bishop's wife=the bishop's wife,christmas in connecticut,santa claus conquers the martians,rare exports,tokyo godfathers,tangerine,carol,emmet otter's jug-band christmas=emmet otter
remember the night

culture | Name a Christmas song or carol
jingle bells,silent night,all i want for christmas is you,rudolph the red-nosed reindeer=rudolph,frosty the snowman=frosty
deck the halls,joy to the world,santa claus is comin' to town=santa claus is coming to town,last christmas,white christmas,we wish you a merry christmas,jingle bell rock
o holy night,rockin' around the christmas tree=rocking around the christmas tree,twelve days of christmas=12 days of christmas,let it snow,little drummer boy,winter wonderland,o come all ye faithful=oh come all ye faithful,o christmas tree=oh christmas tree,feliz navidad,hark the herald angels sing,away in a manger,the first noel=first noel,blue christmas,baby it's cold outside,carol of the bells,grandma got run over by a reindeer,santa baby,the christmas song=chestnuts roasting on an open fire,it's beginning to look a lot like christmas,sleigh ride,here comes santa claus,you're a mean one mr grinch,up on the housetop,have yourself a merry little christmas
do you hear what i hear,silver bells,we three kings,god rest ye merry gentlemen=god rest you merry gentlemen,holly jolly christmas=a holly jolly christmas,it's the most wonderful time of the year=most wonderful time of the year,i'll be home for christmas,o little town of bethlehem=oh little town of bethlehem,angels we have heard on high,what child is this,wonderful christmastime,i saw mommy kissing santa claus,all i want for christmas is my two front teeth,underneath the tree,i want a hippopotamus for christmas,happy xmas=happy xmas war is over=war is over,mary did you know,santa tell me,run rudolph run=run run rudolph,merry christmas everyone,do they know it's christmas,driving home for christmas,mele kalikimaka,christmas baby please come home,my favorite things,little saint nick
dominick the donkey,it came upon a midnight clear=it came upon the midnight clear,o come o come emmanuel=oh come oh come emmanuel,good king wenceslas,the holly and the ivy=holly and the ivy,fairytale of new york,pretty paper,merry christmas darling,i believe in father christmas,step into christmas,christmas in hollis,the chipmunk song=chipmunk song=christmas don't be late,i heard the bells on christmas day,in the bleak midwinter,go tell it on the mountain,nuttin' for christmas,christmas time is here,christmas wrapping,jolly old saint nicholas,ding dong merrily on high,once in royal david's city,coventry carol,i saw three ships,linus and lucy,2000 miles,lo how a rose e'er blooming
the wexford carol=wexford carol

culture | Name a Taylor Swift song
shake it off,love story,blank space,anti-hero,cruel summer,you belong with me,bad blood
all too well,22,cardigan,fortnight,karma,look what you made me do,we are never ever getting back together=never getting back together,i knew you were trouble,style
lover,august,fate of ophelia=the fate of ophelia,willow,teardrops on my guitar,wildest dreams,our song,fearless,me,enchanted,delicate,betty,mean,bejeweled,red,mine,tim mcgraw,i can do it with a broken heart,you need to calm down,back to december,out of the woods,fifteen,the man=man,is it over now,ready for it,getaway car,speak now,exile,mastermind,lavender haze,white horse
sparks fly,champagne problems,the archer=archer,opalite,picture to burn,begin again,maroon,don't blame me,no body no crime,welcome to new york,down bad,vigilante shit,midnight rain,end game,marjorie,the last great american dynasty=last great american dynasty,long live,elizabeth taylor,paper rings,dear john,the 1,who's afraid of little old me,father figure,wood,cornelia street,you're on your own kid,illicit affairs,this is me trying,haunted,everything has changed,change,safe & sound,new romantics
evermore,ivy,mirrorball,invisible string,mad woman,gorgeous,new year's day,call it what you want,guilty as sin,the smallest man who ever lived=smallest man who ever lived,so long london,clara bow,ours,stay stay stay,holy ground,treacherous,the story of us=story of us,clean,this love,king of my heart,dress,right where you left me,tolerate it,cowboy like me,the lakes=lakes,epiphany,seven,marys song,carolina,ronan,the bolter=bolter,peter,starlight,crazier
i heart ?

culture | Name a Michael Jackson song
thriller,billie jean,beat it,smooth criminal
man in the mirror,bad,black or white,don't stop til you get enough,rock with you
remember the time,the way you make me feel=way you make me feel,abc,pyt=pretty young thing,they don't care about us,heal the world,you are not alone,human nature,i want you back,wanna be startin' somethin'=wanna be starting something,off the wall,dirty diana,scream,ben,i just can't stop loving you,earth song,i'll be there
you rock my world,jam,in the closet,say say say,the girl is mine=girl is mine,leave me alone,will you be there,who is it,stranger in moscow,she's out of my life,got to be there,love never felt so good,another part of me,liberian girl,speed demon,butterflies,ghosts,dangerous
rockin' robin,blood on the dance floor,this is it,the lady in my life=lady in my life,baby be mine,give in to me,smile,hollywood tonight,xscape,gone too soon,childhood,2 bad,workin' day and night=working day and night,break of dawn,money,tabloid junkie,cry
whatever happens

culture | Name a rock band whose name starts with "The" | storm
beatles=the beatles,rolling stones=the rolling stones,who=the who,doors=the doors,eagles=the eagles
beach boys=the beach boys,killers=the killers,police=the police,cure=the cure,clash=the clash,smiths=the smiths,strokes=the strokes
white stripes=the white stripes,black keys=the black keys,kinks=the kinks,monkees=the monkees,fray=the fray,lumineers=the lumineers,cranberries=the cranberries,smashing pumpkins=the smashing pumpkins,bangles=the bangles,byrds=the byrds,cars=the cars,offspring=the offspring,b-52's=the b-52s=b52s,band=the band,allman brothers band=the allman brothers band=allman brothers,zombies=the zombies,stooges=the stooges,velvet underground=the velvet underground,yardbirds=the yardbirds,animals=the animals,hollies=the hollies,pretenders=the pretenders
go-go's=the go-go's=gogos,runaways=the runaways,replacements=the replacements,script=the script,all-american rejects=the all-american rejects,black crowes=the black crowes,neighbourhood=the neighbourhood=the neighborhood,1975=the 1975,hives=the hives,vines=the vines,wallflowers=the wallflowers,national=the national,shins=the shins,verve=the verve,decemberists=the decemberists,turtles=the turtles,guess who=the guess who,moody blues=the moody blues,flaming lips=the flaming lips,cult=the cult,damned=the damned,breeders=the breeders,used=the used,knack=the knack
romantics=the romantics,stone roses=the stone roses,libertines=the libertines,donnas=the donnas,postal service=the postal service,mars volta=the mars volta,avett brothers=the avett brothers,raconteurs=the raconteurs,pogues=the pogues,jam=the jam,undertones=the undertones,church=the church,dandy warhols=the dandy warhols,troggs=the troggs,small faces=the small faces,mamas and the papas=the mamas and the papas,outfield=the outfield,fixx=the fixx,psychedelic furs=the psychedelic furs,jesus and mary chain=the jesus and mary chain,fall=the fall,sonics=the sonics,feelies=the feelies,gun club=the gun club
shaggs=the shaggs

culture | Name a famous rapper
eminem,drake,snoop dogg=snoop,jay-z,kanye west=kanye=ye,tupac=2pac=tupac shakur,kendrick lamar=kendrick
lil wayne,50 cent,notorious b.i.g.=biggie=biggie smalls,travis scott,nicki minaj,cardi b,dr dre,ice cube,post malone,j cole
megan thee stallion=megan the stallion,lil nas x,nas,doja cat,21 savage,future,will smith=fresh prince,chance the rapper,missy elliott,childish gambino=donald glover,wiz khalifa,tyler the creator,juice wrld,lil uzi vert,pitbull,flo rida,mac miller,xxxtentacion,macklemore,playboi carti,vanilla ice,ludacris,ll cool j,dmx,lil baby,dababy,a$ap rocky=asap rocky,mc hammer,ice-t,eazy-e,migos=quavo=offset=takeoff,nelly,t-pain,busta rhymes
gucci mane,big sean,2 chainz,machine gun kelly=mgk,logic,nf,pop smoke,ice spice,jack harlow,lil jon,iggy azalea,coolio,mf doom,common,andre 3000=outkast,big boi,queen latifah,lauryn hill,method man,wu-tang clan=rza,gza,ghostface killah,raekwon,q-tip,rakim,slick rick,ti,young thug,rick ross,meek mill,central cee,stormzy,skepta,lil kim,foxy brown,azealia banks
glorilla,latto,sexyy red,polo g,roddy ricch,nipsey hussle,kid cudi,lupe fiasco,mos def=yasiin bey,talib kweli,vince staples,danny brown,earl sweatshirt,schoolboy q,joey bada$$=joey badass,mia,little simz,twista,tech n9ne,krs-one,chuck d,flavor flav,big daddy kane,kurtis blow,biz markie,chamillionaire,mike jones,soulja boy,sir mix-a-lot,big l,big pun,scarface,noname,rapsody,aesop rock
roxanne shante

culture | Name a famous singer who goes by one name
beyonce,rihanna,adele,madonna,cher
prince,lizzo,shakira,usher,lorde,pink=pnk
sia,bono,sting,elvis,sza,selena,kesha=ke$ha,seal,bjork,enya,dido,ciara,ashanti,brandy,moby,akon,mika,raye,halsey,zendaya,zayn
rosalia,aaliyah,monica,jewel,maluma,ozuna,anitta,bebe,birdy,duffy,hozier,feist,beck,mya,grimes,robyn,kelis,sade,joji,khalid,giveon,maxwell,tinashe
morrissey,donovan,nico,melanie,lulu,des'ree,liberace,yanni,dion,fabian,odetta,basia,ginuwine,normani,aurora,mitski,nena,falco,haddaway,yungblud,laufey,cascada,kiesza
anohni

culture | Name a jazz musician | storm
louis armstrong,miles davis,duke ellington,ella fitzgerald,john coltrane,billie holiday
frank sinatra,charlie parker,dizzy gillespie,nat king cole,count basie,thelonious monk,herbie hancock,dave brubeck
nina simone,kenny g,benny goodman,norah jones,glenn miller,etta james,chet baker,charles mingus,wynton marsalis,michael buble,tony bennett,cab calloway,sonny rollins,art blakey,bill evans,sarah vaughan,stan getz,jelly roll morton,max roach,buddy rich,quincy jones,django reinhardt,oscar peterson,ornette coleman,cannonball adderley,fats waller
wes montgomery,pat metheny,chick corea,keith jarrett,wayne shorter,art tatum,jaco pastorius,coleman hawkins,lester young,scott joplin,vince guaraldi,diana krall,harry connick jr,gene krupa,bix beiderbecke,esperanza spalding,kamasi washington,jon batiste,branford marsalis,dinah washington,ron carter,mccoy tyner,elvin jones,lionel hampton,sun ra,horace silver,erroll garner,sidney bechet
kid ory,earl hines,artie shaw,woody herman,clifford brown,lee morgan,dexter gordon,joe henderson,ahmad jamal,alice coltrane,pharoah sanders,mary lou williams,king oliver,laufey,george benson,bobby mcferrin,snarky puppy,samara joy,eric dolphy,freddie hubbard,milt jackson,gil evans,hugh masekela,stephane grappelli,charlie christian,albert ayler,gerry mulligan,paul desmond
carla bley

culture | Name a classical composer | storm
mozart=wolfgang amadeus mozart,beethoven=ludwig van beethoven,bach=johann sebastian bach,chopin=frederic chopin,tchaikovsky=pyotr tchaikovsky,vivaldi=antonio vivaldi
handel=george frideric handel,brahms=johannes brahms,debussy=claude debussy,haydn=joseph haydn,wagner=richard wagner,schubert=franz schubert,strauss=johann strauss=richard strauss
liszt=franz liszt,verdi=giuseppe verdi,rachmaninoff=rachmaninov=sergei rachmaninoff,stravinsky=igor stravinsky,mendelssohn=felix mendelssohn,schumann=robert schumann=clara schumann,puccini=giacomo puccini,mahler=gustav mahler,dvorak=antonin dvorak,grieg=edvard grieg,rossini=gioachino rossini,holst=gustav holst,pachelbel=johann pachelbel,ravel=maurice ravel,copland=aaron copland,prokofiev=sergei prokofiev,shostakovich=dmitri shostakovich,bizet=georges bizet,gershwin=george gershwin,satie=erik satie,elgar=edward elgar,salieri=antonio salieri,saint-saens=camille saint-saens,bernstein=leonard bernstein,philip glass=glass
john williams,hans zimmer,sibelius=jean sibelius,berlioz=hector berlioz,mussorgsky=modest mussorgsky,rimsky-korsakov,offenbach=jacques offenbach,purcell=henry purcell,monteverdi=claudio monteverdi,scarlatti=domenico scarlatti,telemann,paganini=niccolo paganini,bartok=bela bartok,schoenberg=arnold schoenberg,john cage=cage,vaughan williams=ralph vaughan williams,barber=samuel barber,britten=benjamin britten,faure=gabriel faure,corelli=arcangelo corelli,rameau=jean-philippe rameau,lully=jean-baptiste lully,bruckner=anton bruckner,smetana=bedrich smetana,borodin=alexander borodin,ives=charles ives,messiaen=olivier messiaen
gounod=charles gounod,massenet=jules massenet,steve reich=reich,arvo part=part,palestrina,gluck,boccherini,donizetti=gaetano donizetti,bellini=vincenzo bellini,khachaturian=aram khachaturian,albinoni=tomaso albinoni,byrd=william byrd,tallis=thomas tallis,hildegard=hildegard von bingen=hildegard of bingen,janacek=leos janacek,scriabin=alexander scriabin,poulenc=francis poulenc,webern,berg=alban berg,ligeti,orff=carl orff,buxtehude,couperin,sousa=john philip sousa,amy beach,florence price
gesualdo

culture | Name a famous painter | storm
picasso=pablo picasso,van gogh=vincent van gogh,da vinci=leonardo da vinci=leonardo,monet=claude monet,michelangelo,rembrandt
bob ross,frida kahlo=kahlo,dali=salvador dali,andy warhol=warhol,jackson pollock=pollock,georgia o'keeffe=o'keeffe=georgia okeefe,raphael
matisse=henri matisse,vermeer=johannes vermeer,edvard munch=munch,cezanne=paul cezanne,degas=edgar degas,renoir=pierre-auguste renoir,manet=edouard manet,botticelli=sandro botticelli,klimt=gustav klimt,caravaggio,gauguin=paul gauguin,edward hopper=hopper,rothko=mark rothko,norman rockwell=rockwell,basquiat=jean-michel basquiat,kandinsky=wassily kandinsky,grant wood,mondrian=piet mondrian,seurat=georges seurat,roy lichtenstein=lichtenstein,banksy,diego rivera=rivera,goya=francisco goya,magritte=rene magritte,titian
el greco,velazquez=diego velazquez,rubens=peter paul rubens,hieronymus bosch=bosch,keith haring=haring,david hockney=hockney,turner=j.m.w. turner,mary cassatt=cassatt,paul klee=klee,marc chagall=chagall,joan miro=miro,francis bacon=bacon,toulouse-lautrec,thomas kinkade=kinkade,jan van eyck=van eyck,bruegel=pieter bruegel=brueghel,john singer sargent=sargent,winslow homer=homer,whistler=james mcneill whistler,albrecht durer=durer,hokusai,delacroix=eugene delacroix,jasper johns=johns,pissarro=camille pissarro,egon schiele=schiele,kehinde wiley,yayoi kusama=kusama
cy twombly=twombly,lucian freud,willem de kooning=de kooning,artemisia gentileschi=gentileschi,giotto,tintoretto,hilma af klint=af klint,rousseau=henri rousseau,john constable=constable,gainsborough=thomas gainsborough,david=jacques-louis david,ingres,courbet,caspar david friedrich=friedrich,berthe morisot=morisot,max ernst=ernst,modigliani=amedeo modigliani,andrew wyeth=wyeth,grandma moses,jacob lawrence,amy sherald,helen frankenthaler=frankenthaler,lee krasner=krasner,tamara de lempicka=lempicka,leonora carrington,remedios varo,sofonisba anguissola=anguissola
judith leyster

culture | Name a famous painting | storm
mona lisa,starry night=the starry night,last supper=the last supper,the scream=scream,girl with a pearl earring
american gothic,the birth of venus=birth of venus,guernica,water lilies,creation of adam=the creation of adam,persistence of memory=the persistence of memory
the kiss=kiss,sunflowers,night watch=the night watch,campbell's soup cans,a sunday on la grande jatte=sunday afternoon on the island of la grande jatte=a sunday afternoon on the island of la grande jatte,nighthawks,whistler's mother,the son of man=son of man,las meninas,school of athens=the school of athens,the great wave=great wave off kanagawa=great wave,cafe terrace at night,dogs playing poker,the two fridas=two fridas,washington crossing the delaware,impression sunrise,garden of earthly delights=the garden of earthly delights,christina's world,the potato eaters=potato eaters,wanderer above the sea of fog,liberty leading the people
arnolfini portrait=the arnolfini portrait,self-portrait with thorn necklace and hummingbird,the card players=card players,les demoiselles d'avignon,the treachery of images=treachery of images=this is not a pipe,saturn devouring his son,the third of may 1808=third of may,the swing=swing,the hay wain=hay wain,luncheon of the boating party,bal du moulin de la galette,a bar at the folies-bergere=bar at the folies bergere,olympia,the luncheon on the grass=luncheon on the grass,the milkmaid=milkmaid,ophelia,primavera,no 5 1948,broadway boogie woogie,the blue boy=blue boy,madame x=portrait of madame x,the gleaners=gleaners,the raft of the medusa=raft of the medusa
the ambassadors=ambassadors,the tower of babel=tower of babel,the death of marat=death of marat,salvator mundi,lady with an ermine,the fighting temeraire=fighting temeraire,the anatomy lesson of dr nicolaes tulp=anatomy lesson,the sleeping gypsy=sleeping gypsy,the hunters in the snow=hunters in the snow,the calling of st matthew=calling of saint matthew,judith slaying holofernes,the problem we all live with,nude descending a staircase=nude descending a staircase no 2,woman with a parasol,the old guitarist=old guitarist,irises,almond blossoms=almond blossom,bedroom in arles=the bedroom,composition viii,drowning girl,the elephants=elephants,the ninth wave=ninth wave,the fallen angel=fallen angel
stag at sharkey's

culture | Name a famous novel you might read in school | storm
to kill a mockingbird,great gatsby=the great gatsby,of mice and men,lord of the flies,animal farm,1984
catcher in the rye=the catcher in the rye,fahrenheit 451,the outsiders=outsiders,pride and prejudice,frankenstein,holes,scarlet letter=the scarlet letter,adventures of huckleberry finn=huckleberry finn=huck finn
tom sawyer=adventures of tom sawyer,the giver=giver,brave new world,dracula,grapes of wrath=the grapes of wrath,moby-dick,wuthering heights,jane eyre,a tale of two cities=tale of two cities,great expectations,old man and the sea=the old man and the sea,things fall apart,little women,crime and punishment,the color purple=color purple,beloved,the hunger games=hunger games,the kite runner=kite runner,war and peace,the pearl=pearl,number the stars,hatchet,heart of darkness,the picture of dorian gray=picture of dorian gray,charlotte's web,bridge to terabithia,where the red fern grows,les miserables,don quixote
all quiet on the western front,slaughterhouse-five,the call of the wild=call of the wild,a separate peace=separate peace,the bell jar=bell jar,the strange case of dr jekyll and mr hyde=jekyll and hyde=dr jekyll and mr hyde,the hobbit=hobbit,a wrinkle in time=wrinkle in time,treasure island,the sun also rises=sun also rises,emma,sense and sensibility,the count of monte cristo=count of monte cristo,their eyes were watching god,invisible man=the invisible man,catch-22,the metamorphosis=metamorphosis,a christmas carol=christmas carol,oliver twist,robinson crusoe,the handmaid's tale=handmaid's tale,the book thief=book thief,the joy luck club=joy luck club,the things they carried=things they carried,life of pi,ender's game,one flew over the cuckoo's nest,east of eden,a farewell to arms=farewell to arms,the house on mango street=house on mango street,flowers for algernon
speak,the chocolate war=chocolate war,roll of thunder hear my cry,the red badge of courage=red badge of courage,ethan frome,the awakening=awakening,the stranger=stranger,anna karenina,gulliver's travels,my antonia,the alchemist=alchemist,persuasion,the time machine=time machine,war of the worlds=the war of the worlds,siddhartha,middlemarch,tess of the d'urbervilles,the poisonwood bible=poisonwood bible,as i lay dying,the sound and the fury=sound and the fury,native son,kindred,a clockwork orange=clockwork orange,never let me go,maniac magee,johnny tremain,the jungle=jungle,the turn of the screw=turn of the screw,ulysses,silas marner
the mayor of casterbridge=mayor of casterbridge

culture | Name a Stephen King book | storm
it,the shining=shining,carrie,misery,pet sematary
the green mile=green mile,cujo,the stand=stand,the shawshank redemption=rita hayworth and shawshank redemption=shawshank redemption,doctor sleep,salem's lot,christine
under the dome,11/22/63=11.22.63,the dark tower=dark tower=gunslinger=the gunslinger,firestarter,the running man=running man,the outsider=outsider,children of the corn,the mist=mist,the long walk=long walk,the dead zone=dead zone,the institute=institute,mr mercedes,dreamcatcher,gerald's game,dolores claiborne,fairy tale,the dark half=dark half,needful things,thinner,holly,cell,the body=stand by me
the tommyknockers=tommyknockers,joyland,bag of bones,insomnia,billy summers,lisey's story,desperation,the girl who loved tom gordon=girl who loved tom gordon,night shift,different seasons,1408,wizard and glass,the drawing of the three=drawing of the three,the waste lands=waste lands,on writing,hearts in atlantis,the talisman=talisman,finders keepers,end of watch,if it bleeds,rose madder,revival,duma key
the langoliers=langoliers,sleeping beauties,never flinch,later,cycle of the werewolf,eyes of the dragon=the eyes of the dragon,skeleton crew,full dark no stars,the regulators=regulators,from a buick 8,black house,the colorado kid=colorado kid,elevation,danse macabre,roadwork,rage,blaze,wolves of the calla,four past midnight,just after sunset,secret window secret garden=secret window,nightmares & dreamscapes,you like it darker,gwendy's button box
the wind through the keyhole=wind through the keyhole

culture | Name a Dr. Seuss book | storm
the cat in the hat=cat in the hat,green eggs and ham,how the grinch stole christmas=the grinch=grinch
the lorax=lorax,one fish two fish red fish blue fish=one fish two fish,horton hears a who,oh the places you'll go
hop on pop,fox in socks,horton hatches the egg,the sneetches=sneetches=the sneetches and other stories,there's a wocket in my pocket,mr brown can moo can you,yertle the turtle=yertle the turtle and other stories,the cat in the hat comes back=cat in the hat comes back,if i ran the zoo,and to think that i saw it on mulberry street=mulberry street,dr seuss's abc=abc,the foot book=foot book
the butter battle book=butter battle book,if i ran the circus,the 500 hats of bartholomew cubbins=500 hats of bartholomew cubbins,oh the thinks you can think,i can read with my eyes shut,bartholomew and the oobleck,happy birthday to you,thidwick the big-hearted moose=thidwick,mcelligot's pool,scrambled eggs super,dr seuss's sleep book=sleep book,on beyond zebra,i had trouble in getting to solla sollew=solla sollew
what pet should i get,marvin k mooney will you please go now,the king's stilts=king's stilts,hunches in bunches,you're only old once,great day for up,did i ever tell you how lucky you are,oh say can you say,i am not going to get up today,hooray for diffendoofer day,the shape of me and other stuff=shape of me and other stuff,daisy-head mayzie
the seven lady godivas=seven lady godivas

culture | Name a children's book series | storm
harry potter,diary of a wimpy kid,percy jackson,captain underpants,magic tree house,goosebumps
junie b jones,magic school bus,dog man,narnia=chronicles of narnia,series of unfortunate events=a series of unfortunate events,boxcar children,nancy drew,berenstain bears
curious george,clifford=clifford the big red dog,dork diaries,babysitters club=baby-sitters club,hardy boys,american girl,hunger games,wings of fire,warriors=warrior cats,animorphs,i survived,little house on the prairie=little house,ramona=ramona quimby,amelia bedelia,winnie the pooh,eragon=inheritance cycle,frog and toad,encyclopedia brown,sweet valley high,the 39 clues=39 clues,artemis fowl,big nate,wayside school,spiderwick chronicles=spiderwick,maximum ride
pete the cat,arthur,judy moody,cam jansen,henry and mudge,bone,cirque du freak,geronimo stilton,rainbow magic,ranger's apprentice,redwall,the land of stories=land of stories,choose your own adventure,flat stanley,bad guys=the bad guys,madeline,paddington=paddington bear,mr men=little miss,a to z mysteries,time warp trio,inkheart,his dark materials=golden compass,guardians of ga'hoole,the princess diaries=princess diaries,twilight,divergent,kane chronicles
heroes of olympus,keeper of the lost cities,the last kids on earth=last kids on earth,ivy and bean=ivy + bean,elephant and piggie,fancy nancy,bunnicula,indian in the cupboard,the borrowers=borrowers,mrs piggle-wiggle,alex rider,famous five=the famous five,the secret seven=secret seven,noddy,horrible histories,horrid henry,the worst witch=worst witch,moomins=moomin,asterix,tintin,bobbsey twins,betsy-tacy,swallows and amazons,anne of green gables,mary poppins,pippi longstocking,the dark is rising=dark is rising
prydain=chronicles of prydain

culture | Name a famous poet | storm
shakespeare=william shakespeare,edgar allan poe=poe,robert frost=frost,emily dickinson=dickinson,maya angelou=angelou,langston hughes=hughes
dr seuss,shel silverstein=silverstein,walt whitman=whitman,homer,sylvia plath=plath,dante=dante alighieri,william wordsworth=wordsworth,lord byron=byron
john keats=keats,t.s. eliot=eliot,e.e. cummings=cummings,oscar wilde=wilde,amanda gorman=gorman,pablo neruda=neruda,percy shelley=shelley=percy bysshe shelley,william blake=blake,henry wadsworth longfellow=longfellow,rudyard kipling=kipling,rumi,allen ginsberg=ginsberg,rupi kaur=kaur,alfred lord tennyson=tennyson,john milton=milton,virgil,sappho,ovid,w.b. yeats=yeats=william butler yeats,robert burns=burns,john donne=donne,elizabeth barrett browning,robert browning=browning,samuel taylor coleridge=coleridge,geoffrey chaucer=chaucer,charles bukowski=bukowski,dylan thomas,gwendolyn brooks
ezra pound=pound,mary oliver,william carlos williams,seamus heaney=heaney,anne sexton=sexton,phillis wheatley=wheatley,w.h. auden=auden,wallace stevens=stevens,carl sandburg=sandburg,basho=matsuo basho,charles baudelaire=baudelaire,arthur rimbaud=rimbaud,ted hughes,robert louis stevenson,lewis carroll,wilfred owen=owen,dorothy parker=parker,billy collins,ogden nash=nash,octavio paz=paz,federico garcia lorca=lorca,khalil gibran=gibran,rabindranath tagore=tagore,pushkin=alexander pushkin,goethe,horace,petrarch,rilke=rainer maria rilke,louise gluck=gluck,rita dove=dove
audre lorde=lorde,nikki giovanni=giovanni,lucille clifton,countee cullen,claude mckay,edna st vincent millay=millay,christina rossetti=rossetti,elizabeth bishop,robert lowell,philip larkin=larkin,john ashbery,adrienne rich,derek walcott=walcott,joy harjo,ada limon,ocean vuong,hafez=hafiz,li bai=li po,du fu,catullus,hesiod,pindar,edmund spenser=spenser,andrew marvell=marvell,thomas hardy,emma lazarus,jack prelutsky,marianne moore,hart crane,wislawa szymborska=szymborska,joyce kilmer
sara teasdale

culture | Name a fairy tale or folk tale
cinderella,snow white=snow white and the seven dwarfs,little red riding hood,goldilocks and the three bears=goldilocks
three little pigs,hansel and gretel,rapunzel,sleeping beauty,jack and the beanstalk,beauty and the beast
little mermaid,rumpelstiltskin,the ugly duckling=ugly duckling,gingerbread man,princess and the pea,pinocchio,the frog prince=frog prince=princess and the frog,peter pan,pied piper=pied piper of hamelin,aladdin,puss in boots,the tortoise and the hare=tortoise and the hare,thumbelina,the boy who cried wolf=boy who cried wolf,emperor's new clothes=the emperor's new clothes,three billy goats gruff=billy goats gruff,the snow queen=snow queen,the little match girl=little match girl,chicken little=henny penny,little red hen=the little red hen
paul bunyan,johnny appleseed,ali baba=ali baba and the forty thieves,the golden goose=golden goose,tom thumb,bluebeard,the elves and the shoemaker=elves and the shoemaker,steadfast tin soldier=the steadfast tin soldier,stone soup,the city mouse and the country mouse=town mouse and the country mouse,john henry,pecos bill,rip van winkle,legend of sleepy hollow=sleepy hollow,twelve dancing princesses=the twelve dancing princesses,the red shoes=red shoes,the golden egg=goose that laid the golden egg=goose that laid the golden eggs,snow-white and rose-red,the goose girl=goose girl,the nightingale=nightingale,robin hood
king arthur=sword in the stone,sinbad=sinbad the sailor,the wild swans=wild swans=six swans=the six swans,baba yaga=vasilisa the beautiful,anansi=anansi the spider,the bremen town musicians=bremen town musicians=town musicians of bremen,dick whittington=dick whittington and his cat,the fisherman and his wife=fisherman and his wife,the valiant little tailor=brave little tailor=valiant little tailor,donkeyskin=donkey skin,east of the sun and west of the moon,the firebird=firebird,momotaro=peach boy,brer rabbit,the lion and the mouse=lion and the mouse,king thrushbeard,mother holle=mother hulda=frau holle,the juniper tree=juniper tree,iron john,the six servants
hans in luck

culture | Name a nursery rhyme or children's song
twinkle twinkle little star=twinkle twinkle,mary had a little lamb,humpty dumpty,itsy bitsy spider=the itsy bitsy spider=incy wincy spider,row row row your boat=row your boat
old macdonald=old macdonald had a farm,baa baa black sheep,jack and jill,wheels on the bus=the wheels on the bus,baby shark,hickory dickory dock,three blind mice
abc song=abcs=the alphabet song=alphabet song,ring around the rosie=ring a ring o' roses=ring around the rosy,london bridge=london bridge is falling down,hey diddle diddle,rock-a-bye baby=rockabye baby,this old man,five little monkeys=five little monkeys jumping on the bed,bingo,little miss muffet,if you're happy and you know it,the farmer in the dell=farmer in the dell,pop goes the weasel,little bo peep=bo peep,head shoulders knees and toes,old mother hubbard,patty cake=pat-a-cake,the ants go marching=ants go marching,rain rain go away,happy birthday,hush little baby,are you sleeping=frere jacques=brother john,yankee doodle,the muffin man=muffin man
little boy blue,hot cross buns,i'm a little teapot,you are my sunshine,there was an old lady who swallowed a fly=old lady who swallowed a fly,little jack horner=jack horner,jack be nimble,the hokey pokey=hokey pokey,this little piggy,mary mary quite contrary,one two buckle my shoe,there was an old woman who lived in a shoe=old woman who lived in a shoe,georgie porgie,five little ducks,peter piper,ladybug ladybug=ladybird ladybird,it's raining it's pouring,peter peter pumpkin eater,simple simon,old king cole,sing a song of sixpence,here we go round the mulberry bush=mulberry bush,jack sprat,star light star bright,apples and bananas
down by the bay,skip to my lou,miss mary mack,little bunny foo foo,wee willie winkie,five little speckled frogs=five green and speckled frogs,john jacob jingleheimer schmidt,oranges and lemons,the grand old duke of york=grand old duke of york,ding dong bell,solomon grundy,there was a crooked man=crooked man,goosey goosey gander,kookaburra,alouette,skinnamarink,tom tom the piper's son,the queen of hearts=queen of hearts,monday's child,who killed cock robin=cock robin,pussycat pussycat=pussy cat pussy cat,ride a cock horse=ride a cock-horse to banbury cross,little tommy tucker,polly put the kettle on,lavender's blue
bobby shafto

culture | Name a Roman god or goddess | storm
mars,jupiter=jove,venus,neptune
mercury,pluto,cupid,saturn,minerva
apollo,diana,vulcan,juno,bacchus,ceres,vesta,janus,sol,luna,aurora,faunus,fortuna,proserpina=proserpine,victoria,bellona,somnus
flora,terra=tellus,hercules,quirinus,pomona,nox,trivia,juventas,discordia,invidia,justitia,pax,concordia,libertas,veritas,portunus,vertumnus,silvanus
lucina,pales,cybele=magna mater,cloacina,terminus,robigus,mithras,salacia,caelus,dis pater=dis,liber,ops,summanus,orcus,aesculapius,morta,viduus
cardea

culture | Name a Norse or Egyptian god or goddess | storm
thor,ra=re,odin,loki
anubis,osiris,isis,horus,bastet=bast
set=seth,freya=freyja,hel=hela,thoth,heimdall,sekhmet,hathor,balder=baldur=baldr,frigg=frigga,tyr,freyr=frey,ptah,amun=amon=amun-ra,geb,nut,sobek,skadi,njord
khonsu,bes,maat,aten,sif,idun=idunn,bragi,nephthys,khnum,atum,tefnut,shu,ammit,taweret,hapi,vidar,apep=apophis,ullr=ull,forseti
vali,hodr=hod,neith,serket=selket,nekhbet,wadjet,min,hermod,khepri,ran,aegir,seshat,anuket,satis,nanna,imhotep,eir,mimir,hoenir
medjed

culture | Name a mythical creature
unicorn,dragon,mermaid=merman=mermaids,phoenix,bigfoot=sasquatch,centaur
griffin=gryphon,minotaur,pegasus,cyclops,vampire,werewolf,medusa=gorgon,fairy=fairies
loch ness monster=nessie,troll,kraken,goblin,giant,hydra,ghost,elf=elves,siren,leprechaun,yeti=abominable snowman,ogre,sphinx,gnome,zombie,chupacabra,chimera,cerberus,dwarf,basilisk,genie=djinn=jinn,satyr=faun,harpy,nymph,hippogriff,witch,mothman,demon
cockatrice,banshee,angel,gargoyle,sea serpent,imp,wendigo,manticore,orc,jackalope,thunderbird,pixie,wyvern,golem,naga,kelpie,selkie,kitsune,roc,leviathan,jersey devil,hippocampus=hippocamp,brownie,changeling,baku,qilin=kirin,tengu,kappa,sprite,ghoul
succubus=incubus,lamia,boogeyman=bogeyman,tooth fairy=santa=easter bunny,bunyip,barghest=black shuck,wraith,skinwalker,simurgh,ouroboros,garuda,oni,cait sith=cat sith,nuckelavee,quetzalcoatl,behemoth,dryad,sleipnir,fenrir,jormungandr,valkyrie,dullahan=headless horseman,rusalka,lindworm,krampus,peryton,questing beast,amphisbaena,catoblepas,wolpertinger
squonk

culture | Name a famous scientist or inventor | storm
albert einstein=einstein,isaac newton=newton,thomas edison=edison,nikola tesla=tesla,marie curie=curie,benjamin franklin=ben franklin=franklin
alexander graham bell=bell,stephen hawking=hawking,charles darwin=darwin,galileo=galileo galilei,wright brothers=orville wright=wilbur wright,leonardo da vinci=da vinci,henry ford=ford,neil degrasse tyson
bill nye,louis pasteur=pasteur,robert oppenheimer=oppenheimer=j robert oppenheimer,george washington carver=carver,jane goodall=goodall,copernicus=nicolaus copernicus,eli whitney=whitney,carl sagan=sagan,archimedes,johannes kepler=kepler,alan turing=turing,gregor mendel=mendel,alexander fleming=fleming,rosalind franklin,aristotle,guglielmo marconi=marconi,johannes gutenberg=gutenberg,samuel morse=morse,steve jobs=steve wozniak,niels bohr=bohr,richard feynman=feynman,werner heisenberg=heisenberg,erwin schrodinger=schrodinger,ada lovelace=lovelace,james watt=watt,alfred nobel=nobel,jonas salk=salk,edwin hubble=hubble
max planck=planck,tim berners-lee,michael faraday=faraday,ernest rutherford=rutherford,enrico fermi=fermi,dmitri mendeleev=mendeleev,edward jenner=jenner,katherine johnson,robert fulton=fulton,john deere,charles goodyear=goodyear,james clerk maxwell=maxwell,antoine lavoisier=lavoisier,john dalton=dalton,robert boyle=boyle,blaise pascal=pascal,linus pauling=pauling,francis crick=crick=james watson=watson=watson and crick,rachel carson=carson,hedy lamarr,philo farnsworth=farnsworth,robert goddard=goddard,wernher von braun=von braun,euclid,pythagoras,hippocrates,carl linnaeus=linnaeus,anders celsius=celsius,daniel fahrenheit=fahrenheit,robert hooke=hooke
tycho brahe=brahe,edmond halley=halley,grace hopper=hopper,paul dirac=dirac,lise meitner=meitner,barbara mcclintock=mcclintock,jacques cousteau,sigmund freud=freud,ivan pavlov=pavlov,cyrus mccormick,elias howe=isaac singer,karl benz=carl benz,louis braille=braille,garrett morgan,granville woods,chien-shiung wu,antonie van leeuwenhoek=leeuwenhoek,joseph priestley=priestley,henry cavendish=cavendish,mae jemison,mary anning,subrahmanyan chandrasekhar=chandrasekhar,srinivasa ramanujan=ramanujan,henrietta leavitt=henrietta swan leavitt,alessandro volta=volta,andre-marie ampere=ampere,georg ohm=ohm,emmy noether,al-khwarizmi,hypatia
jocelyn bell burnell

culture | Name a US president whose last name has six or fewer letters | storm
trump=donald trump,obama=barack obama
biden=joe biden,bush=george bush=george w bush
adams=john adams=john quincy adams,carter=jimmy carter,reagan=ronald reagan,nixon=richard nixon,ford=gerald ford
truman=harry truman=harry s truman,grant=ulysses s grant=ulysses grant,hoover=herbert hoover,wilson=woodrow wilson,monroe=james monroe
polk=james k polk=james polk,taft=william howard taft,tyler=john tyler,taylor=zachary taylor,hayes=rutherford b hayes=rutherford hayes,pierce=franklin pierce
arthur=chester a arthur=chester arthur

culture | Name a famous ship or boat, real or fictional | storm
titanic=rms titanic,mayflower,black pearl,nina,pinta
santa maria,lusitania,noah's ark=ark,ss minnow=minnow,uss arizona=arizona,bismarck
flying dutchman,uss constitution=constitution=old ironsides,queen mary=qm2=queen mary 2,going merry=thousand sunny,jolly roger,edmund fitzgerald=ss edmund fitzgerald,the orca=orca,pequod,britannic,beagle=hms beagle,love boat=pacific princess,uss enterprise=enterprise,boaty mcboatface,queen anne's revenge,olympic,victory=hms victory,bounty=hms bounty,monitor=uss monitor,merrimack=css virginia=virginia,costa concordia
carpathia,andrea doria,endurance,mary celeste,argo,nautilus,cutty sark,uss maine=maine,uss missouri=missouri,exxon valdez,ever given,golden hind,jenny,yamato,amistad,poseidon,hms hood=hood,endeavour=hms endeavour,mary rose,hispaniola,hunley=h.l. hunley,vasa
kon-tiki,calypso,dawn treader,african queen,uss indianapolis=indianapolis,theseus=ship of theseus,potemkin,rainbow warrior,erebus=hms erebus,terror=hms terror,half moon,susan constant,uss midway=midway,uss nimitz=nimitz,great eastern,savannah,fram,gypsy moth iv,hopewell,surprise=hms surprise,demeter,naglfar
wager=hms wager

culture | Name a US president who served more than one term | storm
george washington=washington,barack obama=obama
abraham lincoln=lincoln,donald trump=trump
franklin d roosevelt=fdr=franklin roosevelt=roosevelt,ronald reagan=reagan,bill clinton=clinton,george w bush=bush,thomas jefferson=jefferson
theodore roosevelt=teddy roosevelt,richard nixon=nixon,andrew jackson=jackson,dwight eisenhower=eisenhower=dwight d eisenhower,ulysses s grant=ulysses grant=grant,woodrow wilson=wilson
harry truman=truman=harry s truman,james madison=madison,william mckinley=mckinley,james monroe=monroe,lyndon b johnson=lbj=lyndon johnson,calvin coolidge=coolidge
grover cleveland=cleveland

culture | Name a famous queen or princess from history | storm
queen elizabeth ii=elizabeth=queen elizabeth=elizabeth ii,cleopatra,princess diana=diana
queen victoria=victoria,marie antoinette,elizabeth i=queen elizabeth i,kate middleton=princess kate=catherine middleton
anne boleyn,mary queen of scots,nefertiti,catherine the great,grace kelly=princess grace,bloody mary=mary i=queen mary=mary tudor,catherine of aragon,isabella=isabella i=isabella of castile,camilla=queen camilla,anastasia,pocahontas,jane seymour,eleanor of aquitaine,boudica=boudicca,lady jane grey=jane grey
liliuokalani=queen liliuokalani,queen anne=anne,hatshepsut,princess margaret=margaret,princess anne,catherine de medici,anne of cleves,catherine howard,catherine parr,queen charlotte=charlotte,queen of sheba=sheba,empress josephine=josephine,wu zetian=empress wu,mary ii,maria theresa,margrethe ii=queen margrethe
princess charlotte,esther=queen esther,nzinga=queen nzinga=njinga,theodora=empress theodora,cixi=empress dowager cixi,ranavalona=ranavalona i,isabeau of bavaria,christina of sweden=queen christina,wilhelmina=queen wilhelmina,zenobia,empress matilda=matilda,mumtaz mahal,rani of jhansi=lakshmibai=rani lakshmibai,yaa asantewaa,amanirenas
tomyris

culture | Name a famous explorer | storm
christopher columbus=columbus,lewis and clark=meriwether lewis=william clark=lewis=clark,neil armstrong=armstrong,ferdinand magellan=magellan
marco polo,amerigo vespucci=vespucci,vasco da gama=da gama,james cook=captain cook=cook,hernan cortes=cortes=hernando cortes
leif erikson=leif ericson,ponce de leon=juan ponce de leon,francis drake=sir francis drake=drake,sacagawea,jacques cousteau=cousteau,henry hudson=hudson,ernest shackleton=shackleton,john cabot=cabot,francisco pizarro=pizarro,hernando de soto=de soto,jacques cartier=cartier,amelia earhart,edmund hillary=hillary,buzz aldrin,roald amundsen=amundsen,yuri gagarin,daniel boone=boone
samuel de champlain=champlain,vasco nunez de balboa=balboa,walter raleigh=sir walter raleigh=raleigh,robert falcon scott=scott,david livingstone=livingstone,tenzing norgay,francisco coronado=coronado,robert peary=peary,matthew henson,erik the red,zebulon pike=pike,bartolomeu dias=dias,la salle=robert de la salle,giovanni da verrazzano=verrazzano,zheng he,ibn battuta,vitus bering=bering,john smith
abel tasman=tasman,henry morton stanley=stanley,james cameron,louis jolliet=jolliet=jacques marquette=marquette,cabeza de vaca,john fremont=fremont,alexander mackenzie,william baffin=baffin,gertrude bell,nellie bly,pytheas,richard burton=richard francis burton,john franklin,mungo park,fridtjof nansen=nansen,douglas mawson,percy fawcett,alexandra david-neel,willem barentsz=barentsz=barents
isabella bird

culture | Name a famous YouTuber or streamer
mrbeast=mr beast,pewdiepie,logan paul,jake paul,markiplier,dude perfect
kai cenat,ishowspeed=speed,ksi,ninja,jacksepticeye,smosh,dream,james charles
ryan's world=ryan toysreview,jenna marbles,emma chamberlain,david dobrik,casey neistat,mark rober,pokimane,sssniperwolf,dantdm,ms rachel,shane dawson,jeffree star,unspeakable,preston=prestonplayz,technoblade,sidemen,good mythical morning=rhett and link,vsauce,marques brownlee=mkbhd,ludwig,shroud,dr disrespect,xqc,adin ross,faze rug
zoella=zoe sugg,lilly singh=superwoman,liza koshy,nigahiga=ryan higa,tommyinnit,georgenotfound,sapnap,aphmau,matpat=game theory,linus tech tips=linus sebastian,philip defranco,hank green=john green=vlogbrothers=crash course,binging with babish=babish,ninja kidz,caseoh,duke dennis,airrack,ryan trahan,caylus,stokes twins,hasanabi=hasan piker,moistcr1tikal=penguinz0=cr1tikal=charlie,kurzgesagt,veritasium,game grumps,cody ko,drew gooden
danny gonzalez,kurtis conner,captainsparklez,ssundee,ldshadowlady,tyler1,summit1g,amouranth,valkyrae,safiya nygaard,nikkietutorials,michelle phan,simply nailogical,yes theory,tom scott,cgp grey,contrapoints,cinemasins,slow mo guys,numberphile,primitive technology,technology connections,wendover productions,lazarbeam,muselk,corpse husband,quackity
ironmouse

culture | Name a song title that's also a person's first name | storm
roxanne=roxxanne,jolene,billie jean,delilah=hey there delilah,layla,rosanna
barbara ann,angie,valerie,gloria,michelle,come on eileen=eileen,cecilia,lola,peggy sue
julia,mandy,maybellene,betty,dani california=dani,ruby,sherry,daniel,rhiannon,alejandro,fernando,sara,maggie may=maggie,carrie anne=carrie,wake up little susie=susie,aubrey,oh sherrie=sherrie,amie,stella,suzanne,windy,sweet caroline=caroline,ben,martha my dear=martha,mary jane,clementine,sylvia's mother=sylvia,annie's song=annie,lucille
marie,ophelia,iris,proud mary=mary,suzie q=susie q,diana,donna,wendy,nikita,levon,vincent,adia,alison,emily,georgia,elvira,denis=denise,joanna,jessie,august,marjorie,dorothea,ronan,help me rhonda=rhonda,dominique,rosalita,candida,mustang sally=sally,bernadette,polly,joey
beth,lyla,veronica,athena,holly holy=holly,jane,shannon,oh carol=carol,lucy,oh susanna=susanna,mickey,jeremy,kayleigh,oliver's army=oliver,cathy's clown=cathy,amelia,nina,agnes,nellie the elephant,galileo,michael,abraham martin and john,luka,simone,josephine,rosie,hazel,lily,maria,sadie,virginia plain
zelda

play | Name a video game
minecraft,fortnite,mario=super mario bros=mario kart=super mario,call of duty=cod,roblox,grand theft auto=gta=gta v,pokemon=pokemon red,zelda=legend of zelda=the legend of zelda=breath of the wild
tetris,pac-man=pacman,halo,among us,sonic=sonic the hedgehog,madden=madden nfl,fifa=ea fc,the sims=sims,league of legends,overwatch,animal crossing,candy crush
angry birds,god of war,skyrim=elder scrolls=elder scrolls v skyrim,world of warcraft=wow,donkey kong,street fighter,mortal kombat,resident evil,rocket league,red dead redemption=red dead redemption 2=rdr2,last of us=the last of us,assassin's creed,super smash bros=smash bros=smash=super smash bros ultimate,elden ring,doom,portal=portal 2,final fantasy,counter-strike=csgo=cs2,valorant,apex legends,nba 2k,stardew valley,fallout,terraria,undertale,destiny=destiny 2,rainbow six siege=rainbow six,gears of war,uncharted,pong,space invaders,frogger,guitar hero,wii sports,half-life,dark souls,battlefield,spider-man=marvel's spider-man,hollow knight=silksong,cuphead,metroid,kirby
crash bandicoot,far cry,bioshock,mass effect,the witcher 3=witcher,cyberpunk 2077=cyberpunk,baldur's gate 3=baldur's gate,helldivers 2=helldivers,five nights at freddy's=fnaf,plants vs zombies,temple run,subway surfers,flappy bird,clash of clans,clash royale,geometry dash,dota 2=dota,starcraft,diablo,hades,civilization=civ=civ 6,simcity,age of empires,oregon trail=the oregon trail,just dance,rock band,tomb raider,metal gear solid=metal gear,silent hill,kingdom hearts,borderlands,fall guys,palworld,balatro,lethal company,celeste,myst,asteroids,galaga,centipede,duck hunt,excitebike,mega man,castlevania,contra
double dragon,crazy taxi,tony hawk's pro skater=tony hawk pro skater=tony hawk,gran turismo,forza=forza horizon,need for speed,rollercoaster tycoon,cities skylines,runescape,club penguin,poptropica,neopets,webkinz,nintendogs,splatoon,pikmin,star fox,f-zero,earthbound,fire emblem,xenoblade chronicles,persona=persona 5,yakuza,sekiro,bloodborne,horizon zero dawn,ghost of tsushima,death stranding,no man's sky,subnautica,it takes two,split fiction,clair obscur=expedition 33=clair obscur expedition 33,disco elysium,outer wilds,return of the obra dinn=obra dinn,papers please,shadow of the colossus,katamari damacy,psychonauts,okami,q*bert=qbert,dig dug,joust,zork
rogue

play | Name a card game
poker=texas hold'em,go fish,uno,war,blackjack=21
solitaire=klondike,old maid,rummy=gin rummy=gin,crazy eights,spades,hearts,slapjack
speed=spit,bridge,phase 10,magic the gathering=magic,pokemon=pokemon tcg,spoons,exploding kittens,euchre,cards against humanity,bs=cheat=i doubt it,yu-gi-oh=yugioh,cribbage,kemps,egyptian ratscrew=egyptian rat screw,skip-bo,baccarat,canasta,apples to apples,snap,pinochle,spider solitaire,freecell
garbage=trash,president,golf,memory=concentration,sushi go,mille bornes,skat,whist,gwent,hearthstone,hanabi,palace,set,love letter,ninety-nine=99,durak,faro,tarot=french tarot,dutch blitz,rook,the mind=mind,one night werewolf=one night ultimate werewolf,thirteen=tien len,big two
piquet,casino=cassino,patience,conquian,sheepshead,oh hell,hand and foot,beggar my neighbor=beggar my neighbour,scopa,briscola,pitch,red dog,liverpool rummy,belote,ecarte,bezique,all fours,five crowns,monopoly deal,munchkin,dominion,cuarenta,panguingue,snip snap snorem
klaverjas

play | Name a playground or kids' party game
tag=freeze tag,hide and seek,duck duck goose,red light green light,simon says
hopscotch,musical chairs,dodgeball,capture the flag,four square=foursquare,tug of war
kickball,red rover,pin the tail on the donkey,jump rope=double dutch,pinata,marco polo,sharks and minnows,hot potato,truth or dare,telephone=chinese whispers=whisper down the lane,charades,mother may i,sack race=potato sack race,tetherball,bobbing for apples,heads up seven up=heads up 7 up,limbo=limbo stick,the floor is lava=floor is lava,rock paper scissors,egg race=egg and spoon race=egg toss
ring toss,i spy,spin the bottle,three-legged race,cornhole=bean bag toss,wall ball=wallball,sardines,manhunt,jacks,marbles,kick the can,mafia=werewolf,never have i ever,twister,pass the parcel,scavenger hunt=treasure hunt,ghost in the graveyard,cops and robbers,king of the hill,steal the bacon,parachute=parachute game,follow the leader
monkey in the middle=keep away=pickle in the middle,balloon pop=water balloon toss=water balloon fight,blind man's bluff,octopus,hangman,wink murder,conkers,british bulldog=bulldog,leapfrog=leap frog,what time is it mr wolf=what's the time mr wolf=what time is it mr fox,wheelbarrow race,crack the whip,statues=grandmother's footsteps,cat's cradle,spud,thumb war=thumb wrestling,concentration,pogs,gaga ball,ring around the rosie=ring around the rosy,queenie eye o=queenie,kabaddi
elastics=chinese jump rope

play | Name an exercise you might do at the gym
push-up=pushup=push-ups=pushups,sit-up=situp=sit-ups=situps,squat=squats,pull-up=pullup=pull-ups=pullups
bench press,running=treadmill=run,plank=planks,lunge=lunges,deadlift=deadlifts,bicep curl=curls=curl=bicep curls
jumping jacks=jumping jack,burpee=burpees,crunch=crunches,leg press,cycling=stationary bike=biking=spin,rowing=row=rows=bent over row,shoulder press=overhead press=military press,lat pulldown=lat pulldowns,leg curl=hamstring curl=leg curls,leg extension=leg extensions,calf raise=calf raises,dip=dips,elliptical,stairmaster=stair climber,jump rope,yoga,hip thrust=hip thrusts,mountain climbers=mountain climber,russian twist=russian twists,tricep extension=tricep pushdown=skull crusher=skull crushers
chin-up=chin-ups=chinup,chest fly=chest press=pec fly=dumbbell fly,lateral raise=lateral raises,kettlebell swing=kettlebell swings,leg raise=leg raises=leg lifts,box jump=box jumps,wall sit=wall sits,power clean=clean and jerk=clean,snatch,shrug=shrugs,face pull=face pulls,battle ropes=battle rope,glute bridge=glute bridges,swimming,bulgarian split squat=split squat,romanian deadlift=rdl,farmer's carry=farmers walk,high knees,hammer curl=hammer curls,preacher curl=preacher curls,cable crossover,flutter kicks
bicycle crunches=bicycle crunch,thruster=thrusters,goblet squat=goblet squats,muscle-up,superman=supermans,good morning=good mornings,sled push=sled pull,medicine ball slam=ball slam=slam ball,bird dog,dead bug,front squat,hack squat,hyperextension=back extension,arnold press,wall balls=wall ball,turkish get-up,zercher squat,nordic curl=nordic hamstring curl,pallof press,copenhagen plank,l-sit,dragon flag
jefferson curl

play | Name a summer Olympic sport or event
swimming,gymnastics,track and field=running=athletics,basketball,soccer=football
volleyball,diving,tennis,boxing,wrestling,cycling,marathon
100 meter dash=100m=sprinting=100 meters,archery,fencing,rowing,table tennis=ping pong,javelin,weightlifting,beach volleyball,judo,high jump,long jump,pole vault,badminton,golf,shot put,discus,skateboarding,surfing,taekwondo,water polo,hurdles,relay=4x100 relay=4x100,triathlon,sailing
equestrian=horse riding=dressage=show jumping,hockey=field hockey,rugby=rugby sevens,handball,baseball,softball,shooting=skeet=trap shooting,decathlon,heptathlon,breaking=breakdancing,rock climbing=sport climbing=climbing,canoeing=canoe=kayaking=kayak,bmx,karate,artistic swimming=synchronized swimming,triple jump,hammer throw=hammer,steeplechase,pentathlon=modern pentathlon,balance beam=beam,uneven bars,vault,floor exercise=floor,rhythmic gymnastics,trampoline,pommel horse
rings=still rings,mountain biking,race walking=race walk=racewalking,backstroke,butterfly,breaststroke,freestyle,parallel bars,high bar=horizontal bar,flag football,lacrosse,squash,cricket,3x3 basketball,keirin,omnium,madison,windsurfing,kitesurfing=kitefoiling,tug of war,croquet,polo,jeu de paume,rope climbing,live pigeon shooting=pigeon shooting
plunge for distance

play | Name an NFL team
cowboys=dallas cowboys,patriots=new england patriots
chiefs=kansas city chiefs,packers=green bay packers,eagles=philadelphia eagles
seahawks=seattle seahawks,steelers=pittsburgh steelers,49ers=san francisco 49ers=niners,giants=new york giants,raiders=las vegas raiders=oakland raiders,bears=chicago bears,broncos=denver broncos,rams=los angeles rams=la rams
bills=buffalo bills,dolphins=miami dolphins,lions=detroit lions,jets=new york jets,ravens=baltimore ravens,saints=new orleans saints,vikings=minnesota vikings,chargers=los angeles chargers=la chargers,buccaneers=tampa bay buccaneers=bucs
bengals=cincinnati bengals,falcons=atlanta falcons,browns=cleveland browns,commanders=washington commanders=washington,panthers=carolina panthers,colts=indianapolis colts,cardinals=arizona cardinals,texans=houston texans,titans=tennessee titans
jaguars=jacksonville jaguars=jags

play | Name an NBA team
lakers=los angeles lakers=la lakers,warriors=golden state warriors
bulls=chicago bulls,celtics=boston celtics
heat=miami heat,knicks=new york knicks,cavaliers=cleveland cavaliers=cavs,nets=brooklyn nets,mavericks=dallas mavericks=mavs,rockets=houston rockets,spurs=san antonio spurs,clippers=los angeles clippers=la clippers
thunder=oklahoma city thunder=okc=okc thunder,bucks=milwaukee bucks,raptors=toronto raptors,suns=phoenix suns,76ers=philadelphia 76ers=sixers,nuggets=denver nuggets,trail blazers=portland trail blazers=blazers,timberwolves=minnesota timberwolves=wolves
kings=sacramento kings,magic=orlando magic,jazz=utah jazz,pistons=detroit pistons,hawks=atlanta hawks,hornets=charlotte hornets,pacers=indiana pacers,grizzlies=memphis grizzlies,wizards=washington wizards
pelicans=new orleans pelicans

play | Name a Major League Baseball team
yankees=new york yankees,dodgers=los angeles dodgers=la dodgers
red sox=boston red sox,cubs=chicago cubs
mets=new york mets,giants=san francisco giants,astros=houston astros,mariners=seattle mariners,braves=atlanta braves,phillies=philadelphia phillies,cardinals=st louis cardinals,angels=los angeles angels=la angels
padres=san diego padres,rangers=texas rangers,tigers=detroit tigers,blue jays=toronto blue jays,white sox=chicago white sox,athletics=oakland athletics=a's=oakland a's,pirates=pittsburgh pirates,reds=cincinnati reds
royals=kansas city royals,twins=minnesota twins,orioles=baltimore orioles,brewers=milwaukee brewers,nationals=washington nationals,rockies=colorado rockies,diamondbacks=arizona diamondbacks=d-backs,guardians=cleveland guardians=indians,marlins=miami marlins=florida marlins
rays=tampa bay rays=devil rays

play | Name an NHL hockey team
bruins=boston bruins,penguins=pittsburgh penguins
rangers=new york rangers,maple leafs=toronto maple leafs=leafs,blackhawks=chicago blackhawks
golden knights=vegas golden knights,red wings=detroit red wings,kraken=seattle kraken,canadiens=montreal canadiens=habs,capitals=washington capitals=caps,ducks=anaheim ducks=mighty ducks,avalanche=colorado avalanche=avs,kings=los angeles kings=la kings
flyers=philadelphia flyers,sharks=san jose sharks,oilers=edmonton oilers,panthers=florida panthers,lightning=tampa bay lightning,devils=new jersey devils,canucks=vancouver canucks,stars=dallas stars,blues=st louis blues
wild=minnesota wild,sabres=buffalo sabres,flames=calgary flames,hurricanes=carolina hurricanes=canes,islanders=new york islanders,senators=ottawa senators=sens,jets=winnipeg jets,predators=nashville predators=preds,blue jackets=columbus blue jackets
mammoth=utah mammoth=utah hockey club=utah

play | Name a sports team whose name is an animal
bears=chicago bears,eagles=philadelphia eagles,lions=detroit lions,bulls=chicago bulls
dolphins=miami dolphins,seahawks=seattle seahawks,panthers=carolina panthers=florida panthers,falcons=atlanta falcons,tigers=detroit tigers
cubs=chicago cubs,cardinals=arizona cardinals=st louis cardinals,ravens=baltimore ravens,broncos=denver broncos,rams=los angeles rams,jaguars=jacksonville jaguars,penguins=pittsburgh penguins,colts=indianapolis colts,bengals=cincinnati bengals,ducks=anaheim ducks=oregon ducks,hawks=atlanta hawks,grizzlies=memphis grizzlies,sharks=san jose sharks,timberwolves=minnesota timberwolves=wolves,bruins=boston bruins=ucla bruins,raptors=toronto raptors,bulldogs=georgia bulldogs,wildcats=kentucky wildcats=arizona wildcats
blue jays=toronto blue jays,orioles=baltimore orioles,hornets=charlotte hornets,huskies=washington huskies=uconn huskies,bucks=milwaukee bucks,gators=florida gators,cougars=washington state cougars=byu cougars,pelicans=new orleans pelicans,longhorns=texas longhorns,badgers=wisconsin badgers,diamondbacks=arizona diamondbacks,marlins=miami marlins,wolverines=michigan wolverines,nittany lions=penn state nittany lions,rays=tampa bay rays,razorbacks=arkansas razorbacks,jayhawks=kansas jayhawks,coyotes=arizona coyotes,terrapins=terps=maryland terrapins
gamecocks=south carolina gamecocks,horned frogs=tcu horned frogs,owls=temple owls,beavers=oregon state beavers,mammoth=utah mammoth,mustangs=smu mustangs,golden gophers=gophers=minnesota golden gophers,lynx=minnesota lynx,bearcats=cincinnati bearcats,hawkeyes=iowa hawkeyes,terriers=boston university terriers,yellow jackets=georgia tech yellow jackets,buffaloes=colorado buffaloes=buffs,anteaters=uc irvine anteaters,mud hens=toledo mud hens,banana slugs=uc santa cruz banana slugs=slugs,wallabies,iron pigs=ironpigs=lehigh valley ironpigs,jumbo shrimp=jacksonville jumbo shrimp,retrievers=umbc retrievers
geoducks=evergreen geoducks

play | Name a famous basketball player
lebron james=lebron,michael jordan=jordan=mj,stephen curry=steph curry=curry,kobe bryant=kobe,shaquille o'neal=shaq,kevin durant=kd=durant
magic johnson,larry bird,james harden=harden,luka doncic=luka,giannis antetokounmpo=giannis,kyrie irving=kyrie,caitlin clark,wilt chamberlain
victor wembanyama=wembanyama=wemby,russell westbrook=westbrook,allen iverson=iverson,nikola jokic=jokic,kareem abdul-jabbar=kareem,scottie pippen=pippen,dennis rodman=rodman,charles barkley=barkley,tim duncan,dwyane wade=wade=d wade,jayson tatum=tatum,klay thompson=klay,draymond green=draymond,anthony davis,devin booker=booker,joel embiid=embiid,anthony edwards=ant,ja morant=ja,yao ming=yao,dirk nowitzki=dirk,chris paul=cp3,kevin garnett=kg,bill russell,shai gilgeous-alexander=sga=shai,damian lillard=dame=lillard,kawhi leonard=kawhi,zion williamson=zion,angel reese
jimmy butler,jalen brunson=brunson,steve nash=nash,hakeem olajuwon=hakeem,karl malone,john stockton=stockton,patrick ewing=ewing,ray allen,vince carter,tracy mcgrady=tmac,carmelo anthony=melo=carmelo,paul pierce,paul george,tony parker,manu ginobili=manu,dwight howard,julius erving=dr j,reggie miller,isiah thomas,jerry west,oscar robertson,trae young,donovan mitchell,lamelo ball,cooper flagg,brittney griner=griner,sue bird,a'ja wilson,breanna stewart
diana taurasi=taurasi,paige bueckers,lisa leslie,candace parker,sabrina ionescu,derrick rose,blake griffin,pau gasol,david robinson,clyde drexler,dominique wilkins,gary payton,jason kidd,muggsy bogues,spud webb,manute bol,pete maravich=pistol pete,bob cousy=cousy,elgin baylor,rick barry,george gervin,moses malone,bill walton,cheryl miller,maya moore,sheryl swoopes,jeremy lin,tacko fall,boban marjanovic=boban
george mikan=mikan

play | Name a famous soccer player
messi=lionel messi,ronaldo=cristiano ronaldo=cr7,neymar=neymar jr,pele,david beckham=beckham,kylian mbappe=mbappe
mia hamm,diego maradona=maradona,alex morgan,megan rapinoe=rapinoe,mohamed salah=mo salah=salah,erling haaland=haaland,zlatan ibrahimovic=zlatan=ibrahimovic,ronaldinho
christian pulisic=pulisic,harry kane=kane,luka modric=modric,wayne rooney=rooney,abby wambach,zinedine zidane=zidane,lamine yamal=yamal,robert lewandowski=lewandowski,kevin de bruyne=de bruyne,karim benzema=benzema,thierry henry=henry,vinicius jr=vinicius junior=vini jr=vinicius,jude bellingham=bellingham,landon donovan=donovan,luis suarez=suarez,antoine griezmann=griezmann,sergio ramos=ramos,clint dempsey=dempsey,tim howard,gareth bale=bale,paul pogba=pogba,son heung-min=son=heung-min son,virgil van dijk=van dijk,hope solo,brandi chastain,carli lloyd,andres iniesta=iniesta
xavi,frank lampard=lampard,steven gerrard=gerrard,manuel neuer=neuer,johan cruyff=cruyff,marta,didier drogba=drogba,bukayo saka=saka,trinity rodman,kaka,sophia smith=sophia wilson,rodri,n'golo kante=kante,sadio mane=mane,eden hazard=hazard,sergio aguero=aguero,marcus rashford=rashford,phil foden=foden,gianluigi buffon=buffon,iker casillas=casillas,franz beckenbauer=beckenbauer,george best,ousmane dembele=dembele,pedri,gavi,aitana bonmati=bonmati,alexia putellas=putellas,sam kerr,christine sinclair
rose lavelle,lindsey horan,weston mckennie=mckennie,tyler adams,paolo maldini=maldini,cafu,roberto carlos,michel platini=platini,garrincha,eusebio,ferenc puskas=puskas,alfredo di stefano=di stefano,bobby charlton,lev yashin=yashin,eric cantona=cantona,alan shearer=shearer,luis figo=figo,rivaldo,romario,george weah=weah,samuel eto'o=eto'o,gerd muller=muller,peter crouch,birgit prinz,just fontaine,cuauhtemoc blanco,hugo sanchez,chicharito=javier hernandez,guillermo ochoa=ochoa=memo ochoa
rene higuita=higuita

play | Name a sport or game that uses a racket, bat, stick, or club
baseball,tennis,hockey=ice hockey
golf,ping pong=table tennis,badminton,cricket
lacrosse,softball,field hockey,pickleball,pool=billiards=snooker,racquetball,squash,croquet,polo,mini golf=miniature golf=putt putt,wiffle ball=whiffle ball,floor hockey=street hockey,t-ball=tee ball,hurling
paddle tennis=padel=paddleball,stickball,bandy,shinty,air hockey,roller hockey,floorball,broomball,rounders,ringette,curling,paddle ball=matkot,shuffleboard,kendo=fencing,quidditch
pesapallo,crokinole,real tennis=court tennis,jai alai=pelota,trap ball,camogie,bike polo,tip-cat=gilli danda,spec tennis=frontenis,speedminton=crossminton,gateball,lapta,brannboll,novuss
elephant polo

play | Name a swimming stroke, dive, or trick in the pool | storm
freestyle=front crawl=crawl,backstroke
breaststroke,butterfly,doggy paddle=dog paddle
cannonball,belly flop,back flip=backflip,handstand,dive=swan dive,sidestroke=side stroke,front flip,elementary backstroke,treading water=tread water,floating=back float=float
jackknife,flip turn=tumble turn,pencil dive=pencil,somersault,can opener,flutter kick,dolphin kick,frog kick,gainer,survival stroke=survival float=dead man's float=jellyfish float
scissor kick,sculling,back dive,inward dive=inward,reverse dive,twist,armstand dive,egg beater=eggbeater kick,trudgen,watermelon=preacher's seat
combat side stroke=combat swimmer stroke

play | Name a word that rhymes with "cat"
hat,bat,rat,mat
sat,fat,that,pat,flat
chat,at,vat,brat,gnat,splat,spat,slat,tat,combat,format,stat,acrobat,habitat,diplomat,democrat,copycat,doormat
wombat,aristocrat,thermostat,scat,drat,pitapat,matte,cravat,plat,bureaucrat,muskrat,laundromat,chitchat,tomcat,hellcat,wildcat,bobcat,meerkat,polecat
hardhat=hard hat,photostat,autocrat,plutocrat,dingbat,numbat,ziggurat,prat,blat,frat,begat,hepcat,technocrat,rheostat,concordat,skat,rat-a-tat=rat-a-tat-tat,sprat,gat,kat=khat=qat
automat

play | Name a word that rhymes with "moon"
spoon,soon,noon,june
tune,cartoon,balloon,raccoon=racoon,goon
dune,baboon,prune,afternoon,loon,bassoon,swoon,typhoon,immune,croon,maroon,monsoon,platoon,cocoon,lagoon,harpoon
saloon,honeymoon,boon,tycoon,lampoon,buffoon,pontoon,neptune,festoon,commune,dragoon,strewn,hewn,rune,attune,impugn,oppugn
poltroon,doubloon,spittoon,macaroon,pantaloon,contrabassoon,teaspoon,tablespoon,opportune,jejune,importune,inopportune,picayune,puccoon,gossoon,shoon,galloon
triune

play | Name a word that rhymes with "light"
night,bright,fight,right,sight,white
bite,kite,tight,might,height,knight,fright,flight
write,site,quite,invite,polite,slight,delight,tonight,midnight,excite,ignite,cite,spite,plight,unite,dynamite,satellite,despite,rewrite,appetite,campsite,website,recite,moonlight,sunlight,daylight,flashlight,spotlight,headlight
highlight,twilight,stoplight,insight,overnight,parasite,meteorite,stalactite,stalagmite,termite,graphite,sprite,trite,mite,byte,blight,sleight,smite,alright,fortnight,goodnight,starlight,candlelight,firelight,limelight,playwright,forthright,upright,outright,copyright,birthright
foresight,hindsight,eyesight,oversight,contrite,erudite,incite,indict,requite,socialite,suburbanite,expedite,extradite,reunite,gigabyte,megabyte,vegemite,marmite,plebiscite,wight,dight,wright,bedight,anthracite,malachite,hematite,acolyte,troglodyte,neophyte,aconite
luddite

play | Name a word with a silent K at the start | storm
knife,knee,know
knock,knight,knit,knot
kneel,knuckle,knob,knowledge,known,knew,knack,knead,knapsack,knitting,knave,knickers
knickknack=knick-knack,knoll,kneecap=knee cap,knelt,knockout,knowing,knell,knurled=knurl,kneading,knackered,knickerbocker,knothole,knap
knout,knavery,knavish,knotty,knobby,knitwear,knighthood,knucklehead,knacker,knockoff=knock-off,knowledgeable,knowable,kneepad,knobkerrie
knag

play | Name a word that starts with a silent letter other than K | storm
gnome,write,wrong,psychology
gnat,wrap,wrist,honest,hour,wreck
pneumonia,psychic,wrench,wrestle,gnaw,gnarly,honor=honour,heir,pterodactyl,wrinkle,wreath,writer=writing,psychiatrist=psychiatry,psycho,wrote=written,psalm,wrath,wren,gnash,psoriasis
herb,gnocchi,mnemonic,wring,wrapper=wrapping,wrought,wretched=wretch,wriggle,pseudonym,tsunami,pseudo,gnarled,whole=who=whom=whose,honorable=honourable,hourglass,heirloom,pteranodon,psyche,gnu,czar=tsar=tzar,psilocybin,wry
gnostic,psaltery=psalter,wreak,wrangle=wrangler,wraith,writhe,heiress,pneumatic,ptarmigan,djinn,wrung,gnomon,wrasse,pterosaur,gneiss,honorarium,pshaw,psittacosis,tmesis,ctenophore,ptomaine,bdellium
phthisis=phthalate

play | Name a compound word with "ball" in it
baseball,basketball,football,volleyball
softball,kickball,dodgeball,snowball,meatball
eyeball,handball,pinball,racquetball,tetherball,paintball,cannonball,ballroom,ballpark,ballgame,gumball,fireball,pickleball,fastball,curveball,butterball,mothball,oddball
screwball,ballplayer,goofball,cornball,spitball,knuckleball,ballpoint,furball,hairball,stickball,ballgown,punchball,speedball,blackball,hardball,cueball,wallball,sleazeball,highball
trackball,broomball,beachball,stoopball,forkball,puffball,lowball,moonball,netball,korfball,foosball,slimeball,dirtball,pushball,floorball,greaseball,ballboy,ballcock,ballhandler,eightball
superball

play | Name a compound word that starts with "sun" or "moon"
sunflower,sunshine,sunset,sunrise
sunlight,sunscreen,moonlight,sunglasses,sunburn
moonwalk,sunblock,suntan,moonshine,sunroof,moonbeam,sundown,sunroom,sundress,sunbeam,sunup,moonstone,sundial,moonrise,moonlit,sunhat
sunspot,sunfish,sunbathe=sunbathing=sunbather,moonstruck,sunstroke,sunlit,moonscape,moonset,sunbird,sunstone,sunlamp,sunbonnet,mooncake,sunbaked,sunless,suntrap,moonflower
sunburst,sundeck,moonless,sunward,mooncalf,moonraker,sunchoke,moonseed,moonlighting=moonlighter,sundrop,sundew,sunbelt,sunporch,moonquake,moonsail,moonfish,sunrays,moonwort
sunbittern

play | Name a word that means "big" | storm
large,huge,giant
gigantic,enormous,massive,ginormous
humongous,colossal,great,mammoth,immense,jumbo,vast,grand,tremendous,monstrous,mega,tall,towering,gargantuan,bulky
hefty,monumental,titanic,substantial,oversized,king-size=king-sized,mighty,wide,hulking,whopping,fat,extensive,prodigious,elephantine,sizable=sizeable,broad
considerable,mountainous,spacious,gross,epic,stupendous,astronomical,cosmic,herculean,super,voluminous,brobdingnagian,behemoth,capacious,whacking
cyclopean

play | Name a word that means "said"
yelled,whispered,shouted,asked,told,screamed,replied
answered,exclaimed,stated,spoke,cried,muttered,mumbled,announced,responded,talked
declared,mentioned,murmured,hollered,uttered,called,explained,remarked,commented,questioned,claimed,suggested,proclaimed,added,laughed,sighed,groaned,moaned,whined,complained,argued,admitted,confessed,insisted,demanded,ordered,commanded,begged,pleaded=pled,promised,warned,snapped,growled
snarled,hissed,roared,bellowed,barked,shrieked,screeched,squealed,squeaked,stammered,stuttered,sobbed,giggled,chuckled,joked,teased,bragged,boasted,agreed,interrupted,continued,began,repeated,echoed,noted,observed,expressed,voiced,conveyed,articulated,verbalized,vocalized,pronounced,recited,relayed
reported,revealed,recounted,retorted,quipped,opined,averred,asserted,affirmed,alleged,implied,hinted,inquired,wondered,queried,babbled,blurted,rambled,ranted,prattled,drawled,croaked,rasped,gasped,panted,purred,cooed,chirped,chimed in=chimed,concluded,contended,declaimed,ejaculated,intoned,interjected
quoth

play | Name a word for a color that isn't in a basic crayon box | storm
teal,turquoise,magenta,maroon,lavender,navy=navy blue
beige,gold,silver,tan,violet,indigo,cyan,burgundy
aqua,crimson,coral,lime=lime green,salmon,peach,cream,scarlet,olive,mint=mint green,fuchsia=fuschia,mauve,lilac,charcoal,periwinkle,ivory,khaki,emerald,plum,hot pink,chartreuse,ruby,mustard,rust,copper,bronze,amber,taupe
sapphire,rose,forest green,sky blue,royal blue,baby blue,cerulean,cobalt,azure,jade,sage,seafoam=seafoam green,off-white,eggshell,apricot,cherry,wine,brick=brick red,mahogany,sepia,ochre,sienna=burnt sienna,umber=burnt umber,ebony,slate,ecru,puce,vermilion=vermillion,saffron
tangerine,aubergine=eggplant,cerise,carmine,mulberry,chestnut,auburn,blush,buff,fawn,champagne,pearl,jet,onyx,russet,sangria,oxblood,ultramarine,celadon,viridian,heliotrope,gamboge,cinnabar,alizarin,wisteria,thistle,amaranth,xanadu,fulvous
smaragdine

play | Name a shape or solid | storm
circle,square,triangle,rectangle,oval
diamond=rhombus,star,hexagon,octagon,pentagon,heart
cube,trapezoid=trapezium,sphere,cylinder,pyramid,cone,parallelogram,crescent,rectangular prism=cuboid,triangular prism,prism,heptagon=septagon,decagon,nonagon,semicircle=half circle,ellipse,quadrilateral,polygon,dodecagon,kite,cross=plus
arrow,right triangle,isosceles triangle=isosceles,equilateral triangle=equilateral,scalene triangle=scalene,spiral,line,teardrop,donut=torus=ring=doughnut,octahedron,tetrahedron,dodecahedron,icosahedron,hendecagon=undecagon,polyhedron,hemisphere,ovoid=egg,square pyramid,hexagonal prism,quatrefoil,helix,arc
squircle,stadium,annulus,lune,frustum,rhomboid,parabola,chiliagon,mobius strip,pentagram,hexagram=star of david,cuboctahedron,rhombicuboctahedron,parallelepiped,tesseract=hypercube,megagon,klein bottle,reuleaux triangle,nephroid,cardioid,astroid,lemniscate
gomboc

play | Name a type of poem or a poetry term | storm
haiku,limerick,rhyme=rhyming,sonnet,stanza
acrostic,free verse,alliteration,metaphor,simile,ode
couplet,verse,ballad,epic,line,onomatopoeia,personification,rhythm,meter=metre,iambic pentameter=iamb,hyperbole,imagery,rhyme scheme,lyric,refrain,quatrain,elegy,repetition,slam=slam poem=slam poetry,assonance,symbolism,cinquain
villanelle,blank verse,narrative=narrative poem,consonance,nursery rhyme,line break,allusion,concrete poem=shape poem,oxymoron,caesura,tercet,enjambment,sestina,canto,foot,epigram,tone,irony,pastoral,tanka,ghazal,anaphora,trochee
anapest,dactyl,spondee,pantoum,epitaph,clerihew,octave,sestet,volta,aubade,synecdoche,metonymy,terza rima,rondeau,ottava rima,doggerel,kenning,apostrophe,dithyramb,envoi=envoy,heroic couplet,hexameter,triolet,epithalamium
pyrrhic

play | Name a chess piece, move, or term | storm
king,queen,pawn,rook,knight
bishop,checkmate,check,castle=castling,stalemate,en passant,queen's gambit
gambit,fork,pin,board=chessboard,sicilian defense=sicilian=sicilian defence,promotion=queening,grandmaster,capture=take,opening,endgame,draw,resign=resignation,skewer,sacrifice,blunder,scholar's mate=four move checkmate,french defense=french defence,ruy lopez=spanish opening,middlegame,file,rank,diagonal
discovered check=discovered attack,double check,clock=chess clock,fianchetto,zugzwang,king's gambit,london system=london,caro-kann,elo=rating,italian game=italian,back rank mate=back rank,fool's mate,exchange,tempo,isolated pawn,passed pawn,develop=development,brilliant=brilliancy,king's indian=king's indian defense,english opening=english,smothered mate,perpetual check=perpetual,threefold repetition,underpromotion
outpost,pawn structure,vienna=vienna game,pirc=pirc defense,scandinavian=scandinavian defense,scotch game=scotch,dutch defense=dutch,alekhine's defense,nimzo-indian,grunfeld,bongcloud=bongcloud attack,zwischenzug=intermezzo,j'adoube=adjust,en prise,windmill,luft,desperado,x-ray,prophylaxis,patzer,fried liver attack=fried liver,simul=simultaneous exhibition,fischer random=chess960,philidor=philidor position
lucena position=lucena

play | Name a dance move or viral dance | storm
moonwalk,floss=flossing,twerk=twerking,worm=the worm,dab=dabbing
macarena,whip=nae nae=whip and nae nae=whip nae nae,robot=the robot,splits=split,gangnam style,ymca,cha cha slide
renegade,griddy=the griddy,electric slide,chicken dance,cupid shuffle,running man,twist=the twist,orange justice,sprinkler=the sprinkler,spin=twirl=pirouette,disco=disco point,hokey pokey=hokey cokey,conga=conga line,harlem shake,dougie=teach me how to dougie,hustle=the hustle,carlton=the carlton,backflip,two-step=texas two-step,thriller=thriller dance,default dance=fortnite default=default,cotton eye joe=cotton-eyed joe
shuffle=shuffling=melbourne shuffle,crip walk=c walk,shoot dance=shoot,headspin=head spin,windmill,plie,jazz hands,mashed potato=the mashed potato,cabbage patch=the cabbage patch,body roll,lawnmower=the lawnmower,milly rock,soulja boy=crank that=superman,savage=savage dance,wobble=the wobble,vogue=voguing=death drop,grapevine=grape vine,limbo,wave=the wave=arm wave,pop and lock=popping=locking,woah=the woah,box step,shopping cart=the shopping cart
cartwheel,arabesque,jete=grand jete,fouette,six step=6 step,tootsee roll,bernie=the bernie,lean and rock=rockaway,swim=the swim,watusi=the watusi,jerk=the jerk,pony=the pony,locomotion=the loco-motion,time warp,charleston=the charleston,kick ball change=ball change,freddie=the freddie,hully gully,apache=jump on it,batusi,buffalo=shuffle off to buffalo,black bottom=the black bottom,shim sham,suzie q=susie q
lindy hop=lindy

play | Name a magic trick or something a magician uses | storm
hat=top hat,rabbit=rabbit out of a hat=pulling a rabbit out of a hat,wand=magic wand,cards=card trick=deck of cards
disappearing=vanishing=vanish=disappearing act,coin=coin trick=coin behind the ear,sawing a woman in half=saw a woman in half=saw=sawing in half,scarf=scarves=handkerchief,cape=cloak
levitation=levitate=floating,dove=doves=bird,assistant=lovely assistant,flowers=bouquet=fake flowers,cups and balls=cup and ball=shell game,box=trick box,smoke=smoke bomb,mirror=mirrors,escape=straitjacket=escape act=straight jacket,rings=linking rings=chinese linking rings,mind reading=mentalism=telepathy,rope=rope trick,handcuffs,sleight of hand=palming,sword swallowing=sword=swords,abracadabra=magic words=hocus pocus
false thumb=thumb tip=fake thumb,trap door=trapdoor,fire,removing thumb=detachable thumb=thumb trick=removable thumb,invisible thread=string=wire,gloves=white gloves,hypnosis,spoon bending=bending spoon=bending spoons,ball=balls,water tank=water torture cell=chinese water torture,curtain,egg=egg bag,table,tiger=tigers=white tiger,balloon=balloons,chain=chains,flash paper
bullet catch=catching a bullet,teleportation=teleporting,watch=stealing a watch,milk can=milk pitcher=milk trick,needles=needle swallowing,disappearing elephant=elephant,force=card force,misdirection,zig zag girl,flight=flying,double lift,svengali deck=stripper deck,servante,metamorphosis=substitution trunk,indian rope trick,pepper's ghost,ambitious card,topit
french drop

play | Name a yo-yo, juggling, or circus act or performer | storm
clown=clowns,lion tamer=lions=lion,juggler=juggling
trapeze=trapeze artist,acrobat=acrobats,tightrope=tightrope walker=tightrope walking=tight rope,elephant=elephants
ringmaster,strongman=strong man,human cannonball=cannonball,fire breather=fire breathing=fire eater,magician,contortionist,sword swallower=sword swallowing,bearded lady,unicycle=unicyclist=unicycling,bear=dancing bear,horse=horses=equestrian,stilts=stilt walker=stilt walking,trampoline,monkey=monkeys,gymnast
aerialist=aerial silks=silks,knife thrower=knife throwing,walk the dog=walking the dog,mime,tiger=tigers,fortune teller,dog=dogs=dog show,plate spinning=plate spinner,seal=seals=sea lion,motorcycle=globe of death=motorcycles in a cage,human pyramid,around the world,tumbler=tumbling,hula hoop=hula hooping=hula hooper,fire dancer=fire juggling=fire juggler,ventriloquist=puppeteer
rock the baby,flea circus=flea,zebra=camel,escape artist,snake charmer,diabolo,teeterboard=teeter board,wheel of death,cyr wheel=german wheel,rolling globe=globe walking,rola bola=rolla bolla,cradle,foot juggling=risley act=risley,perch pole=chinese pole,high wire
corde lisse=spanish web

play | Name a Pokemon
pikachu,charizard,squirtle,bulbasaur,charmander,mewtwo,eevee,jigglypuff,snorlax,mew,gengar,meowth
psyduck,magikarp,gyarados,blastoise,venusaur,lucario,greninja,ditto,raichu,togepi,charmeleon,vaporeon,umbreon,rayquaza,onix,gardevoir,ivysaur,wartortle,jolteon,flareon,dragonite,geodude,pidgey,cubone,lugia
ho-oh,espeon,sylveon,leafeon,glaceon,rattata,caterpie,butterfree,pidgeot,pidgeotto,weedle,beedrill,ekans,arbok,sandshrew,clefairy,vulpix,ninetales,zubat,golbat,oddish,diglett,dugtrio,mankey,growlithe,arcanine,poliwag,poliwrath,abra,kadabra,alakazam,machop,machoke,machamp,ponyta,rapidash,slowpoke,slowbro,magnemite,magneton,farfetch'd,doduo,seel,grimer,muk,shellder,gastly,haunter,drowzee,hypno,krabby,voltorb,electrode,exeggutor,marowak,hitmonlee,hitmonchan,lickitung,koffing
weezing,rhydon,chansey,kangaskhan,horsea,goldeen,staryu,starmie,mr mime,scyther,jynx,electabuzz,magmar,pinsir,tauros,lapras,porygon,omanyte,kabuto,kabutops,aerodactyl,articuno,zapdos,moltres,dratini,dragonair,chikorita,cyndaquil,totodile,typhlosion,feraligatr,ampharos,mareep,wooper,quagsire,sudowoodo,wobbuffet,steelix,scizor,heracross,tyranitar,larvitar,raikou,entei,suicune,celebi,pichu,treecko,torchic,mudkip,blaziken,swampert,sceptile,absol,metagross,salamence,flygon,milotic,groudon,kyogre,jirachi,deoxys
turtwig,chimchar,piplup,infernape,empoleon,torterra,garchomp,luxray,shinx,bidoof,riolu,dialga,palkia,giratina,arceus,darkrai,snivy,tepig,oshawott,zoroark,reshiram,zekrom,kyurem,chandelure,hydreigon,volcarona,froakie,fennekin,chespin,talonflame,aegislash,goodra,xerneas,yveltal,rowlet,litten,popplio,decidueye,incineroar,mimikyu,lycanroc,solgaleo,lunala,scorbunny,sobble,grookey,cinderace,dragapult,corviknight,wooloo,yamper,zacian,sprigatito,fuecoco,quaxly,lechonk,koraidon,miraidon,gholdengo,tinkaton,pawmi,unown
dunsparce

play | Name a golf term or piece of golf equipment | storm
hole=hole in one,birdie,par,club=golf club,tee
putt=putting,bogey,eagle,driver,ball=golf ball,caddie=caddy,green
fore,putter,iron=irons,swing,fairway,cart=golf cart,sand trap=bunker=sand,flag=pin=flagstick,rough,wedge=sand wedge=pitching wedge,mulligan,drive,chip=chipping,handicap,slice,hook,double bogey,divot,wood=woods,albatross=double eagle,hybrid,stroke,bag=golf bag
links,water hazard=hazard,gimme,shank,course=golf course,driving range=range,scramble,glove,clubhouse,back nine=front nine,fade,draw,pitch,scorecard,tee time,out of bounds,visor,lob=lob wedge,approach=approach shot,cut,masters=pga,shotgun start,ball marker=marker,green jacket
dogleg,lie,drop,condor,flop shot=flop,penalty=penalty stroke,skins,stroke play=match play,yips,backspin,loft,shaft,grip,cleats=golf shoes,worm burner,apron=fringe,stymie,mashie=niblick,ostrich,snowman,stimpmeter=stimp,duck hook,punch shot,rangefinder,best ball
sandbagger

play | Name a poker hand or poker term | storm
royal flush,full house,straight,flush
fold=folding,pair=one pair=two of a kind,all in,three of a kind=set=trips,four of a kind=quads,bluff=bluffing
two pair,straight flush,call,raise,check,chips=chip,ante,high card,bet=betting,river,flop,pot,dealer,blind=big blind=small blind,texas hold'em,turn,poker face,hand,ace=aces=pocket aces
tell,deck=cards,deal,kicker,showdown,buy-in,house,hole cards=hole card,wild card=wild,bad beat,button=dealer button,omaha,five card draw=draw,seven card stud=stud,stack,outs=out,muck,tilt=on tilt,pocket pair=pocket kings,slow play=slow playing
nuts=the nuts,shuffle,sit and go,rake,under the gun,cowboys,burn card=burn,side pot,limp=limping,community cards,check raise,suited connectors=suited,gutshot=inside straight,dead man's hand,drawing dead,float,backdoor=backdoor flush,wheel,satellite,hijack=cutoff,donk bet=donkey bet=donkey
kojak

play | Name a famous tennis player | storm
serena williams=serena=williams,roger federer=federer,rafael nadal=rafa nadal=nadal,novak djokovic=djokovic,venus williams=venus
coco gauff=gauff,naomi osaka=osaka,andre agassi=agassi,maria sharapova=sharapova,carlos alcaraz=alcaraz,pete sampras=sampras,john mcenroe=mcenroe
billie jean king,andy murray=murray,jannik sinner=sinner,anna kournikova=kournikova,arthur ashe=ashe,steffi graf=graf,iga swiatek=swiatek,aryna sabalenka=sabalenka,andy roddick=roddick,martina navratilova=navratilova,emma raducanu=raducanu,bjorn borg=borg,chris evert=evert,monica seles=seles,jimmy connors=connors,boris becker=becker,martina hingis=hingis,taylor fritz=fritz,frances tiafoe=tiafoe,ben shelton=shelton,madison keys=keys,jessica pegula=pegula
daniil medvedev=medvedev,alexander zverev=zverev,stefanos tsitsipas=tsitsipas,sloane stephens,caroline wozniacki=wozniacki,simona halep=halep,elena rybakina=rybakina,amanda anisimova=anisimova,nick kyrgios=kyrgios,rod laver=laver,ivan lendl=lendl,michael chang=chang,lindsay davenport=davenport,kim clijsters=clijsters,justine henin=henin,stan wawrinka=wawrinka,juan martin del potro=del potro,jasmine paolini=paolini,victoria azarenka=azarenka,petra kvitova=kvitova,ash barty=ashleigh barty=barty,althea gibson=gibson,margaret court,stefan edberg=edberg
goran ivanisevic=ivanisevic,lleyton hewitt=hewitt,marat safin=safin,ilie nastase=nastase,evonne goolagong=goolagong,tracy austin,jennifer capriati=capriati,kei nishikori=nishikori,john isner=isner,gael monfils=monfils,casper ruud=ruud,holger rune=rune,david ferrer=ferrer,rene lacoste=lacoste,fred perry=perry,stan smith,gabriela sabatini=sabatini,jana novotna=novotna,mats wilander=wilander,gustavo kuerten=kuerten=guga,guillermo vilas=vilas,ken rosewall=rosewall,suzanne lenglen=lenglen,bobby riggs=riggs
maureen connolly

play | Name a famous pro wrestler | storm
john cena=cena,the rock=dwayne johnson=rock,hulk hogan=hogan,stone cold steve austin=stone cold=steve austin,the undertaker=undertaker,rey mysterio
triple h,randy orton,ric flair,andre the giant,roman reigns,macho man=randy savage=macho man randy savage,big show,cm punk
shawn michaels,mankind=mick foley,kane,brock lesnar,bret hart=bret the hitman hart,edge,cody rhodes,seth rollins,batista=dave bautista,chris jericho,eddie guerrero,becky lynch,charlotte flair,rhea ripley,goldberg=bill goldberg,booker t,jeff hardy,sting,ultimate warrior=the ultimate warrior,kevin nash,kurt angle,rowdy roddy piper=roddy piper,razor ramon=scott hall,logan paul,daniel bryan=bryan danielson,the miz=miz,chyna
trish stratus,lita,rikishi,mark henry,dusty rhodes,jey uso,jimmy uso,sasha banks=mercedes mone,bianca belair,bayley,ronda rousey,aj styles,dolph ziggler,sheamus,kofi kingston,big e,la knight,sami zayn,kevin owens,drew mcintyre,finn balor,gunther,jake the snake roberts=jake roberts,sergeant slaughter=sgt slaughter,iron sheik=the iron sheik,owen hart,junkyard dog,the great khali=great khali,yokozuna
british bulldog,matt hardy,rob van dam=rvd,christian,jbl,santino marella,hornswoggle,umaga,jon moxley=dean ambrose,kenny omega,bray wyatt=the fiend=fiend,braun strowman,liv morgan,iyo sky,chris benoit,scott steiner,ravishing rick rude=rick rude,ted dibiase=million dollar man,mr perfect,doink the clown=doink,papa shango,honky tonk man=the honky tonk man,bam bam bigelow,george the animal steele,bruno sammartino,gorgeous george,bobo brazil,abdullah the butcher,koko b ware
brutus beefcake

play | Name a contraction, like "can't"
don't,won't,i'm,it's,isn't
you're,didn't,aren't,wasn't,couldn't,shouldn't,wouldn't
they're,we're,i'll,he's,she's,i've,let's,that's,doesn't,haven't,hasn't,weren't,hadn't,you'll,we'll,he'll,she'll,they'll,you've,we've,they've,what's
who's,there's,here's,where's,how's,i'd,you'd,he'd,she'd,we'd,they'd,ain't,y'all,mustn't,it'll,that'll,should've,could've,would've,who'll,when's,why's,might've,must've
who'd,what'll,needn't,o'clock,ma'am,shan't,mightn't,who've,there'll,it'd,'twas,'tis,how'd,what're,oughtn't,daren't,e'er=ne'er=o'er,c'mon,y'all'd've=y'all'd,'twill,fo'c'sle,'twere,cap'n,i'd've
mayn't

everyday | Name something you'd find in a bathroom
toilet,sink,shower,toilet paper,mirror
towel=towels,toothbrush,bathtub=tub=bath,soap,toothpaste,shampoo
conditioner,plunger,toilet brush,razor,hair dryer=blow dryer,rug=bath mat=mat,trash can,body wash,medicine cabinet,floss=dental floss,hairbrush=brush,shower curtain,mouthwash,comb,faucet=tap,deodorant,scale,loofah=sponge,makeup,q-tips=cotton swabs=qtips
lotion,tissues=tissue=kleenex,washcloth,cotton balls,tweezers,shaving cream,hair tie=hair ties,medicine=pills,rubber duck=rubber ducky,air freshener,candle,wipes=wet wipes,drain,towel rack=towel bar,curling iron=straightener=flat iron,bidet,robe=bathrobe,nail clippers,band-aids=band aid=bandages,perfume=cologne,hair gel=gel,hairspray
laundry basket=hamper,magazine=book,tampons=pads=tampon=pad,bath bomb,bubble bath,window,light,exhaust fan=fan,water,door,cabinet=vanity,retainer=dentures,sunscreen,thermometer,eyelash curler,shower cap,squeegee,bath salts=epsom salt,pumice stone,potpourri,nail file=emery board,squatty potty
loo roll holder=toilet paper holder

everyday | Name something you'd find in a bedroom
bed,pillow=pillows,dresser,blanket=blankets
lamp,closet=wardrobe,clothes,mirror,sheets=sheet
nightstand=bedside table,tv=television,desk,alarm clock=clock,mattress,window,curtains=curtain=blinds,rug=carpet,comforter=duvet=quilt,stuffed animal=teddy bear=stuffed animals,door,books=book,posters=poster=picture,phone charger=charger,shoes,chair,fan=ceiling fan,light,bookshelf=shelf
drawer=drawers,laundry basket=hamper,headboard,computer=laptop,bed frame,candle,vanity,hangers=hanger,phone,slippers,jewelry box=jewelry,crib,bunk bed,toys=toy,remote,trash can,pajamas,humidifier,box spring,throw pillow
noise machine=white noise machine,safe,armoire,dream catcher=dreamcatcher,diary=journal,baby monitor,ottoman=bench,canopy,socks=sock,dust ruffle=bed skirt,tissues,cpap=cpap machine,monster=monster under the bed,sleep mask=eye mask,earplugs,night light,chamber pot,bolster,chaise lounge
bed warmer

everyday | Name something you'd find in a garage
car,tools=tool,bike=bicycle,garage door
lawn mower=lawnmower,boxes=box,hammer,ladder,garbage can=trash can=trash cans,oil=motor oil
workbench,shovel,rake,freezer=fridge=refrigerator,motorcycle,toolbox=tool box,christmas decorations=decorations,paint=paint cans=paint can,tires=tire,golf clubs,screwdriver,shelves=shelf,jack=car jack,broom,drill,garage door opener,sports equipment=basketball=balls,gas can=gas,wrench
hose=garden hose,leaf blower,snow blower=snowblower,saw,jumper cables,camping gear=tent=cooler,wheelbarrow,nails=screws,weed whacker=weed eater=string trimmer,water heater,kayak=boat=canoe,washing machine=dryer,skis=sled=snowboard,air compressor=air pump,spiders=spider=spider web,extension cord,scooter=skateboard,truck,ping pong table,workout equipment=weights=treadmill
mouse trap=mice,chainsaw,duct tape,antifreeze=windshield washer fluid,sandpaper,vise,fertilizer,bungee cord=bungee cords,funnel,wd-40=wd40,breaker box=fuse box,creeper,tennis ball on a string=tennis ball,pegboard,sawhorse,axe,oil stain,tarp,car battery=battery,propane tank
cat litter=kitty litter

everyday | Name something you'd find in an office
computer=laptop,desk,chair=office chair,printer
pen=pens,paper=papers,stapler,phone=telephone,coffee=coffee machine=coffee maker,pencil
paper clip=paper clips=paperclip,file cabinet=filing cabinet,whiteboard=dry erase board,copier=copy machine=photocopier,water cooler,boss,sticky notes=post-it notes=post its,mouse,keyboard,monitor,scissors,tape,calendar,fax machine,cubicle,folder=folders=files,shredder=paper shredder,trash can,lamp,staples
plant=plants,meeting room=conference room,mug=coffee mug,clock,projector,envelopes=envelope,binder=binders,people=workers=coworkers=employees,scanner,notebook=notepad,highlighter,calculator,secretary=receptionist,hole punch=hole puncher,push pins=thumbtacks=pushpin,rubber bands=rubber band,bulletin board=corkboard,window,microwave,couch,headset,family photo=picture frame=photos
business cards=business card,webcam,stamp=stamps,ruler,briefcase,diploma,letter opener,paperweight,rolodex,white-out=whiteout,vending machine,bookshelf,suggestion box,in tray=inbox,laminator,label maker,standing desk,newton's cradle,binder clip=binder clips,motivational poster,first aid kit,ergonomic keyboard=wrist rest
dictaphone

everyday | Name something you'd find in a classroom
desk=desks,teacher,whiteboard=chalkboard=blackboard=smartboard,pencil=pencils
students=student=kids,books=book=textbook,chair=chairs,paper,pen=pens,marker=markers=dry erase marker
computer=computers=laptop=chromebook,eraser,crayons=crayon,clock,backpack=backpacks,pencil sharpener,scissors,glue=glue stick,globe,map=maps,poster=posters,projector,flag=american flag,trash can,bookshelf,ruler,rug=carpet,chalk,calculator
binder=folder=folders,notebook=notebooks,tissues=tissue box,stapler,calendar,bulletin board,alphabet=abcs,window=windows,door,cubbies=cubby,hand sanitizer,tests=homework=test=worksheets,hamster=class pet=fish=fish tank,intercom=bell,colored pencils,tape,phone,podium,microscope,hole punch
light,dictionary,paint,puzzles=games=blocks,seating chart,apple,overhead projector,skeleton,periodic table,abacus,dunce cap,protractor=compass,lost and found,gold stars=stickers,bunsen burner,sink,word wall,hall pass,flash cards=flashcards,pointer,bean bag=beanbag
terrarium

everyday | Name something you'd find at the beach
sand,water=ocean=sea,shells=seashells=shell=seashell,waves=wave
towel=beach towel,umbrella=beach umbrella,crab=crabs,seagull=seagulls=gull,sunscreen=suntan lotion,lifeguard
people,surfboard=surfer=surfers,fish,sandcastle=sand castle,starfish,seaweed,swimsuit=bikini=bathing suit,sunglasses,cooler,beach ball,shark,palm tree=palm trees,bucket=pail=shovel,rocks=rock,volleyball=volleyball net,jellyfish,boat=boats,chair=beach chair,flip flops=sandals,dolphin
boogie board,sun,dog=dogs,sand dollar,trash=litter,driftwood,pier=boardwalk,ice cream=ice cream truck=snow cone,hat,frisbee,kite,lifeguard tower=lifeguard stand,dunes=dune=sand dune,sea glass,metal detector,book,clams=clam,kids,tide pool=tidepool,turtle=sea turtle,coral
sunburn,hermit crab,snorkel=goggles,bonfire=campfire,jet ski,lighthouse,cigarette butts,sandpiper=pelican=plover,message in a bottle,picnic basket=picnic,sand fleas=sand flea,barnacles,buoy,horseshoe crab,treasure,bath house=showers,sunset,mussels,mermaid's purse=shark egg,parasail
cuttlebone

everyday | Name something you'd pack for camping
tent,sleeping bag=sleeping bags,food,water
flashlight=lantern=headlamp,clothes,marshmallows=smores,matches=lighter=fire starter,bug spray=insect repellent=mosquito repellent,firewood=wood
cooler,chairs=chair=camping chair,pillow,hot dogs=hot dog,blanket=blankets,sunscreen,first aid kit,knife=pocket knife,backpack=bag,toilet paper,boots=hiking boots=shoes,stove=camp stove,air mattress=sleeping pad=cot,jacket=coat,fishing pole=fishing rod,rope,map,compass,axe=hatchet,hat
bear spray,socks,pot=pots=pan=cast iron skillet,canoe=kayak,toothbrush,tarp,cards=games=deck of cards,batteries,water bottle=canteen,rain jacket=poncho=raincoat,snacks=trail mix,soap,guitar,utensils=plates,phone=phone charger=power bank,hammock,binoculars,can opener,bikes=bike,towel,stakes=tent stakes
mallet=hammer,water filter,sunglasses,garbage bags=trash bags,dog,whistle,camera,bear canister=bear box,trowel=shovel,book,skewers=roasting sticks,duct tape,propane,bungee cords,mosquito net,gps=satellite phone,iodine tablets=water purification tablets,spork,carabiner,flare,tin foil=aluminum foil,moleskin
jiffy pop

everyday | Name something in a first aid kit | storm
band-aid=band-aids=bandage=bandages,gauze,neosporin=antibiotic ointment=ointment=antiseptic
scissors,alcohol wipes=alcohol=rubbing alcohol,tape=medical tape,tweezers
gloves=rubber gloves=latex gloves,ice pack=cold pack,advil=ibuprofen=aspirin=tylenol=painkillers=pain killers,wrap=ace bandage=elastic bandage=ace wrap,hydrogen peroxide=peroxide,cotton balls=cotton,thermometer,splint,tourniquet,cotton swabs=q-tips,burn cream,needle=thread,medicine=pills,mask=face mask
sling,epipen=epi pen,safety pins=safety pin,benadryl=antihistamine,cpr mask,flashlight,hand sanitizer,emergency blanket=space blanket=blanket,hydrocortisone=cortisone=hydrocortisone cream=anti-itch cream,iodine,saline=eye wash,manual=instructions=guide=first aid guide,sunscreen,stitches=suture=sutures,butterfly bandage=butterfly closures=steri-strips
eye patch=eye pad,syringe,smelling salts,moleskin=blister pads,calamine lotion,vaseline=petroleum jelly,aloe vera=aloe,tongue depressor,defibrillator=aed,whistle,finger cot,narcan=naloxone,triangular bandage,snake bite kit,ipecac,quikclot=hemostatic gauze=clotting powder
oral rehydration salts

everyday | Name something in a toolbox
hammer,screwdriver,wrench,nails=nail
pliers,screws=screw,tape measure=measuring tape,saw,drill
level,tape=duct tape=electrical tape,bolts=bolt=nuts and bolts,nuts=nut,allen wrench=hex key=allen key,utility knife=box cutter=knife,ruler,flashlight,socket wrench=socket=sockets=ratchet,drill bits=drill bit,hacksaw,wire cutters=snips,crowbar=pry bar,chisel,sandpaper,pencil,washers=washer,staple gun
wd-40=wd40,mallet,crescent wrench=adjustable wrench,safety glasses=goggles,gloves,clamp=clamps,phillips head=phillips screwdriver=flathead screwdriver=flathead,file,needle nose pliers,vise grips=locking pliers,glue=super glue,square=carpenter's square=speed square,wire strippers,stud finder,awl,scissors,chalk line,zip ties=zip tie,wire=wires
paintbrush,plumber's tape=teflon tape,voltmeter=multimeter,pipe wrench,rasp,torque wrench,putty knife,plane=hand plane,batteries,anchors=wall anchors,caulk=caulking gun,plumb bob,wing nut,soldering iron,center punch=punch=nail set,feeler gauge,calipers=caliper,tin snips,cotter pin,spudger
cat's paw

everyday | Name something you'd find in a purse
wallet,lipstick=lip gloss,phone=cell phone,money=cash
keys=car keys,gum,makeup,credit card=debit card=cards,mirror=compact
chapstick=lip balm,pen=pens,tissues=tissue=kleenex,brush=hairbrush,sunglasses,receipts=receipt,mints=mint,tampon=tampons=pads=pad,hand sanitizer,lotion=hand cream,coins=change,id=driver's license=license,perfume,candy,hair tie=hair ties=scrunchie,headphones=earbuds=airpods,medicine=advil=pills=ibuprofen,snack=snacks=granola bar
charger=phone charger,comb,mascara,bobby pins=bobby pin,coupons=coupon,pepper spray=mace,nail file=emery board,band-aids=bandaids=band aid,checkbook,notebook=notepad,cigarettes=lighter,diapers=wipes=baby wipes,passport,glasses=reading glasses,water bottle,safety pin=safety pins,nail clippers=tweezers,umbrella,gift card=gift cards
photos=pictures,lint,book=kindle,gun,business card=business cards,earrings=jewelry,deodorant,tide pen=tide to go,shopping list=list,toy=toys,crumbs,inhaler=epipen,floss=toothpicks,small dog=dog,sewing kit,punch card=loyalty card,flask,rosary
ketchup packets=sugar packets=hard candy=werther's

everyday | Name something people lose all the time | storm
keys=car keys,phone=cell phone,wallet=purse,socks=sock
remote=tv remote=remote control,glasses,money,sunglasses,pen=pens
pencil=pencils,hair ties=hair tie,jewelry=ring=earring=earrings,airpods=earbuds=headphones,game=games,teeth=tooth,hair,umbrella,weight,chapstick=lip balm,mind=their mind=sanity,charger=phone charger,time,water bottle,hat,gloves=glove=mittens,credit card=debit card,patience=temper,shoe=shoes
password=passwords,memory,homework,pet=pets=dog=cat,job=jobs,watch,bobby pins=bobby pin,luggage=suitcase,id=license=driver's license,sleep,receipt=receipts,car,balance,toys=toy,focus=attention=train of thought,friends=friend,hope=faith,library book=book=books,bets=bet=gambling,interest
tupperware lids=tupperware=lids,cool,passport,contact lens=contacts,coat=jacket,ball=golf ball=balls,puzzle piece=puzzle pieces,screws=screw,paper clips,marbles,kids=children,voice,retainer,signal=wifi=internet,directions=way=their way,tickets=ticket,10mm socket=socket,tape measure,innocence
guitar pick=guitar picks

everyday | Name something that needs batteries
remote=remote control=tv remote,flashlight,phone=cell phone,clock=alarm clock
toy=toys,car,watch,smoke detector=smoke alarm,laptop=computer
controller=xbox controller=game controller=wii remote,camera,calculator,mouse=wireless mouse=computer mouse,electric toothbrush,hearing aid=hearing aids,radio,keyboard=wireless keyboard,headphones=earbuds=airpods,electric car=tesla,drill=power drill,lantern,thermometer,walkie talkie=walkie talkies,scooter=electric scooter,robot,doorbell=ring doorbell,garage door opener
key fob=car key=car keys,thermostat,tablet=ipad,fan,game boy=gameboy,portable speaker=speaker=bluetooth speaker,scale,pacemaker,e-bike=electric bike=ebike,vape,golf cart,drone,megaphone=microphone,baby monitor,razor=electric razor=shaver,lights=string lights=christmas lights,furby,energizer bunny,carbon monoxide detector
metal detector,leaf blower,stud finder,laser pointer,blood pressure monitor=glucose meter,milk frother,singing card=musical card,power wheels,boat,wheelchair=electric wheelchair,walkman,submarine,mars rover=rover,satellite,label maker,motion sensor=security camera,booster box=guitar pedal,electric fence,singing fish=big mouth billy bass
theremin

everyday | Name something that runs on electricity
tv=television,computer=laptop,light=lights=lamp=light bulb,phone=cell phone
refrigerator=fridge,car=electric car=tesla,microwave,toaster,fan,air conditioner=ac=air conditioning
oven=stove,washing machine=washer=dryer,dishwasher,hair dryer,blender,vacuum=vacuum cleaner,heater=space heater,video game console=xbox=playstation=nintendo switch,clock=alarm clock,printer,radio,train=subway=trolley,coffee maker,curling iron=hair straightener,router=wifi router,elevator,power drill=drill,speaker=speakers,guitar=electric guitar,traffic light=traffic lights
scooter=electric scooter,doorbell,freezer,treadmill,charger,iron,kettle=electric kettle,escalator,garage door opener=garage door,projector,electric fence,atm,neon sign,robot,sewing machine,vending machine,water heater,pool pump=pump,electric blanket=heating pad,air fryer,electric chair
slot machine,chainsaw,jukebox,pinball machine=arcade game,dehumidifier=humidifier,smoke detector,x-ray machine=mri machine=mri,saw=table saw,tattoo gun,brain=heart=nervous system=body,christmas lights,crane,lawn mower,roller coaster,pencil sharpener,bug zapper,tesla coil,defibrillator,cattle prod=taser,particle accelerator,frankenstein's monster=frankenstein,lava lamp
synthesizer=theremin

everyday | Name something with wheels
car=cars,bike=bicycle,truck,skateboard
bus,scooter,motorcycle,wagon,roller skates=rollerblades=roller blades,train
shopping cart,wheelchair,suitcase=luggage,tractor,van,office chair=chair=desk chair,airplane=plane,wheelbarrow,stroller=baby stroller,trailer,tricycle=trike,cart=golf cart,rv=camper=motorhome,lawn mower=lawnmower,ambulance=fire truck=police car,semi=semi truck=18 wheeler,unicycle,atv=four wheeler,go-kart=go cart
carriage=horse and buggy=buggy,trash can=garbage can,rolling backpack=backpack,hot wheels=toy car,cannon,taxi=cab=limo,segway=hoverboard,moped=vespa=dirt bike,roller coaster,dolly=hand truck,hospital bed=gurney=stretcher,hamster cage,mobile home,forklift,heelys,trolley=subway=tram,piano,tank,chariot,rickshaw=pedicab
cooler,computer mouse=mouse,luggage cart,mop bucket,steamroller,parade float=float,book cart=library cart,covered wagon,walker,watch=clock,mars rover=rover,big wheel,penny farthing,creeper=mechanic's creeper,pizza cutter,ice cream truck=food truck,vacuum=vacuum cleaner,teacher's cart=av cart=tv cart,pottery wheel=potter's wheel,gypsy caravan=vardo,sulky
tumbrel=tumbril

everyday | Name something with buttons | storm
shirt,remote=remote control,phone=telephone,jacket=coat
keyboard,calculator,elevator,controller=video game controller=game controller=xbox controller,pants=jeans,tv=television
microwave,computer=laptop,sweater=cardigan,car,radio,watch,blouse,oven=stove,alarm clock=clock,camera,mouse,washing machine=dryer=washer,blazer=suit=tuxedo,doorbell,vest,dress,snowman,piano,dishwasher
vending machine,printer=copier,pajamas,polo=polo shirt,atm,blender,coffee maker,game boy=gameboy,crosswalk=crosswalk signal,overalls,doll=teddy bear=stuffed animal,arcade machine=arcade game,airplane=cockpit=plane,couch=sofa,car key=key fob,garage door opener,thermostat,treadmill=exercise machine,iron,website=app
typewriter,accordion,gas pump,simon=bop it,duvet cover=pillowcase=pillow,romper=onesie,jukebox,mixing board=soundboard,coraline,belly=stomach,lab coat=chef coat,boots=shoes,spaceship=rocket,slot machine,synthesizer=drum machine,hat=flat cap,raggedy ann,chesterfield,nuclear launch=nuclear football,sewing box=sewing kit=button jar,tufted headboard=headboard
spats

everyday | Name something with a handle
door,cup=mug=coffee cup=coffee mug,pan=frying pan=pot=skillet,suitcase=luggage,hammer
knife,umbrella,bag=purse=basket,broom,bucket=pail,shovel
fridge=refrigerator=fridge door,axe,car door=car,toothbrush,screwdriver,drawer,mop,lunchbox=lunch box,rake,toilet,sword,bike=bicycle,pitcher=jug=teapot=kettle,briefcase,hairbrush=brush,spatula=ladle=spoon,oven,vacuum=vacuum cleaner,lawn mower=lawnmower,scooter,faucet=sink=tap
wheelbarrow,stroller,saw,shopping cart,backpack,gate,trash can,flashlight,milk jug=gallon of milk,tennis racket=racket,wagon,baseball bat=bat,paintbrush,dresser,microwave,wrench=pliers,slot machine,magnifying glass,window,scissors=scissor,plunger,laundry basket=hamper,cooler
jump rope,razor,cane,kettlebell,cabinet=cupboard,ping pong paddle=paddle,water pump=pump,love handles,coffin=casket,guitar case,tackle box=toolbox,whip,pizza cutter,ice cream scoop,truck=cb radio=trucker,beer stein=stein=beer mug,amphora=urn=vase,can opener,watering can,dagger,twitter=username=social media account,rotary phone,scythe
organ grinder=barrel organ

everyday | Name something that's sharp | storm
knife=knives,scissors,needle=needles,sword,razor=razor blade
glass=broken glass,nail=nails,thorn=thorns=rose thorn,cactus,pencil,saw
teeth=tooth,axe,pin=pushpin=thumbtack=tack,claws=claw,blade,shark teeth=shark tooth,fork,rock=rocks,paper,fangs=fang,screw,dagger,porcupine=porcupine quill,box cutter=utility knife,cheese=cheddar=cheddar cheese,spike=spikes,arrow=arrowhead,corner=table corner=edge,scalpel,spear,icicle=ice
barbed wire,fish hook=hook,metal,pain,staple=staples,pen,tongue=wit=mind,cat claws=cat,ice skates=ice skate,cheese grater=grater,toothpick,c sharp=music note=f sharp,chainsaw,tweezers,talons=talon=beak,hedgehog,shovel,lego=legos,ninja star=throwing star=shuriken,horn=horns,stinger=bee stinger,curve=turn,machete
suit=dresser=outfit,tv=calculator=brand,pine needles=pine needle,obsidian,shell=seashell,safety pin,skewer=kebab stick,sea urchin,chisel,can lid=tin can,syringe,sickle=scythe,pizza cutter,guillotine,shrapnel,harpoon=trident,bone shard=bone,diamond,cholla,swordfish,flint,rapier=epee=foil,stiletto
ulu

everyday | Name something that's sticky | storm
glue,tape=duct tape,honey,gum=bubble gum=chewing gum
syrup=maple syrup,sticky note=post-it=sticky notes=post it note,candy=lollipop=taffy,sap=tree sap,jam=jelly,stickers=sticker
caramel,peanut butter,slime,marshmallow=marshmallows=fluff,tar,spider web=web=spiderweb,hands=kids' hands=fingers,rice=sticky rice,cinnamon roll=cinnamon buns=sticky bun,band-aid=bandage,cotton candy,gorilla glue=super glue,ice cream,velcro,soda,frosting=icing,paint=wet paint,stamp=stamps,dough=pizza dough=bread dough
molasses,envelope=envelopes,sweat=skin,frog=tree frog=frog tongue,lint roller,mud=clay,donut=glazed donut,fly paper=flypaper=fly trap,blood,movie theater floor=floor,popsicle,wax,gecko=gecko feet,tongue,label=labels=name tag,juice,sugar,boogers=booger=snot,barbecue sauce=bbq sauce,oatmeal
situation=sticky situation,contact paper,mouse trap=glue trap,toddler=kid=child=children,hair gel,nougat=toffee=fudge,burr=burrs,date=dates,baklava,spider-man=spiderman,resin=epoxy,keyboard=key,octopus=suction cup,toffee apple=candy apple=caramel apple,agave,sundew,mochi,marmalade,birdlime,ribs,pollen
wicket

everyday | Name something that's cold
ice,snow,ice cream,freezer
winter,water=cold water,refrigerator=fridge,ice cube=ice cubes,antarctica=arctic=north pole=south pole,popsicle
soda=coke,glacier=iceberg,alaska,snowman,air conditioning=ac=air conditioner,igloo,snowball,metal,lemonade,beer,wind=air,smoothie=milkshake=slushie=slurpee,canada,russia=siberia,frozen food,shower=cold shower,nose=feet=hands,snow cone,liquid nitrogen,pool
frost,rain,ocean,polar bear=penguins,dry ice,space=outer space,ice pack,milk,greenland=iceland,flu=sickness=a cold,pluto=neptune=uranus,shoulder=cold shoulder,elsa=ice queen,ice rink=skating rink,sushi=salad,heart=ex=my ex,frozen yogurt=sorbet,corpse=dead body,hail=sleet,gazpacho,toilet seat,january=december
case=cold case,war=cold war,mountain=mount everest=top of a mountain,morgue,cucumber,fish=reptile=snake,basement=cave,cold brew=iced coffee,marble=tile=tile floor,other side of the pillow=pillow,stethoscope,revenge,blizzard,minnesota=north dakota,meat locker=walk-in freezer,absolute zero,helium=liquid helium,cryotherapy=cryogenic chamber,dark side of the moon=moon,tundra=permafrost,wine cellar,bose-einstein condensate
boomerang nebula

everyday | Name something that's hot
sun,fire,stove=oven,coffee,summer
lava=volcano=magma,desert,soup,water=boiling water=hot water,pepper=jalapeno=peppers,sauna=steam room
tea,hot chocolate=hot cocoa,sand,pizza,curling iron=flat iron=straightener,shower=hot shower,heater,car=car seat,florida=texas=arizona=phoenix,candle,hot tub=jacuzzi,hell,sidewalk=pavement=asphalt=blacktop,light bulb,hot sauce,iron,grill,bath,engine,metal,toaster
africa=sahara,steam,fever,microwave,july=august,potato=hot potato,kettle,campfire=bonfire,radiator,death valley,venus=mercury,wings=curry,seat belt=seat belt buckle,wasabi,sunburn,fireplace,furnace,matches=match,stars=star,hair dryer,tamale=hot tamales,laptop=phone=computer,topic=gossip=news
seat=leather seat,yoga studio=hot yoga,kiln,sweatshirt=jacket=sweater,geyser=hot spring=hot springs,tin roof,me=you=my wife=my husband=chris hemsworth,plate=pan,goods=stolen goods,mess,attic,soldering iron=welding torch=blowtorch,equator,branding iron,lightning,dog=dog breath,earth's core=core,bunsen burner,crematorium,plasma,reactor=nuclear reactor,compost=compost pile,wok
supernova=quasar

everyday | Name something that floats | storm
boat=ship,balloon,ice=ice cube=iceberg,duck=rubber duck=ducks,wood=log
beach ball,life jacket=life vest,feather,cloud=clouds,raft,leaf=leaves
bubble=bubbles,cork,pool noodle=noodle,styrofoam,ghost,person=people=swimmer,astronaut,apple=apples,kayak=canoe,surfboard=paddle board=paddleboard,inner tube=tube=floatie=floaties,buoy,oil,blimp=hot air balloon,paper=paper boat,lily pad=lily pads,poop,pool float,helium,ball,dead fish=fish
plastic=plastic bottle=water bottle,root beer float=root beer=ice cream,bobber,soap=ivory soap,swan=goose=bird,dust,seaweed=kelp,butterfly,sponge,witch=witches,parade float,dandelion seed=dandelion,sailboat,basketball,magician=magic carpet,barrel,dead body=corpse=body,otter=sea otter=sea otters,pontoon,egg=bad egg=rotten egg,coconut,dock
cheerios=cereal=marshmallows,frisbee,message in a bottle,pumice=pumice stone,wiffle ball=ping pong ball,lemon=orange=pumpkin,boogie board,bath toy=bath toys,jellyfish=man o' war=portuguese man o' war,water strider=bug=bugs,hovercraft,hippo=whale,croutons=crouton,candle,maglev train=maglev,driftwood,bowling ball,currency=exchange rate,moses=basket=moses basket,duckweed,saturn,cranberry=cranberries
ambergris

everyday | Name something you can blow | storm
bubbles=bubble,nose,balloon=balloons,candle=candles=birthday candles
whistle,kiss=kisses,trumpet=horn,leaves=leaf blower,wind
air,smoke=smoke rings,money,tire=tires=tire a,bubble gum=gum,fuse=a fuse,dandelion=dandelions,harmonica=flute=recorder=clarinet=saxophone=tuba=trombone,kazoo,glass,hair=hair dryer,raspberry=raspberries,up a building=dynamite=explosives=bomb,snow=snow blower,tissue,dust,your mind=mind,your chance=chance=opportunity=an opportunity
cover=your cover,steam=off steam,hot soup=soup=food=hot chocolate,beach ball,pinwheel=windmill,party horn=party blower,air mattress,straw=straw wrapper,bagpipes,didgeridoo,gasket=a gasket,your top=top=lid=stack,game=a game=lead=a lead,conch=conch shell=shell,out a match=match=fire,whale=blowhole,vuvuzela,a save=save,fingernails=nails=nail polish
up a photo=photo=picture,a breathalyzer=breathalyzer,house=house down,dart=blowgun=blow dart,ocarina,shofar,sail=sailboat=sails,duck call,inner tube=floaties=pool float,nintendo cartridge=cartridge,bottle=jug,blood vessel,pan flute,alphorn,peashooter=spitball,eggs=egg,speaker=a speaker,embers=coals
organ=pipe organ

everyday | Name something people collect | storm
stamps=stamp,coins=coin,baseball cards=trading cards=sports cards,rocks=rock,pokemon cards=cards
shells=seashells,toys,cars,dolls=barbies=barbie dolls,art=paintings,shoes=sneakers,books
money,comic books=comics,stuffed animals=beanie babies=squishmallows,action figures,magnets=fridge magnets,records=vinyl=vinyl records,funko pops=funko pop=pops,antiques,buttons,bottle caps,keychains=key chains,postcards=post cards,jewelry,hot wheels,snow globes,pins=enamel pins,spoons,stickers,guns,trophies,shot glasses,figurines=statues,watches
bugs=insects=butterflies,crystals=gems,wine,hats,mugs=coffee mugs,legos=lego,plates,autographs,marbles,taxes=debts=rent,model trains=trains,concert tickets=ticket stubs,pencils=pens,video games,dvds=movies,cookie jars,thimbles,teapots=teacups=tea cups,fossils=bones,leaves=flowers,knives=swords,instruments=guitars,license plates,dust
garbage=trash=bottles=cans,lunch boxes=lunchboxes,memorabilia=sports memorabilia,salt and pepper shakers=salt shakers,garden gnomes=gnomes,matchbooks,lighters,maps,typewriters,precious moments=hummel figurines=hummels,troll dolls=trolls,arrowheads,pez dispensers=pez,cats,souvenir pennies=pressed pennies=smashed pennies,barf bags=air sickness bags,sugar packets,banana stickers=fruit stickers,milk bottles,barbed wire,belly button lint,toenail clippings=nail clippings,skulls=taxidermy,unemployment,beer cans=beer steins=beer mugs
pogs

everyday | Name a type of shoe or footwear
sneakers=sneaker=tennis shoes=running shoes,boots=boot,sandals=sandal,flip flops=flip flop,high heels=heels
crocs,slippers=slipper,loafers=loafer,cleats,flats=ballet flats,clogs=clog
basketball shoes,cowboy boots,rain boots=wellies=wellingtons=galoshes,slides,moccasins=moccasin,snow boots,uggs=ugg boots,converse=chuck taylors,vans,wedges=wedge,stilettos=stiletto,hiking boots,ballet shoes=ballet slippers=pointe shoes,dress shoes,platforms=platform shoes,roller skates=ice skates,birkenstocks,boat shoes=sperrys=deck shoes,jordans,pumps
tap shoes,work boots=timberlands=steel toe boots,mary janes=mary jane,oxfords=oxford,water shoes,combat boots=doc martens,ankle boots=booties,snowshoes,espadrilles=espadrille,bowling shoes,mules=mule,climbing shoes,kitten heels,brogues=brogue=wingtips=wing tips,derby=derbies,chelsea boots=chelsea boot,golf shoes,spikes=track spikes,saddle shoes,penny loafers,slip-ons,slingbacks=slingback
go-go boots,ski boots,thigh highs=thigh high boots,gladiator sandals,flippers=fins,peep toe=peep toes,jellies=jelly shoes=jelly sandals,desert boots=chukkas=chukka boots,hey dudes,mukluks=mukluk,wooden shoes,huaraches,monk strap=monk straps,creepers=brothel creepers,elevator shoes,winklepickers,geta,crampons,zori,waders,plimsolls=plimsoll,sabatons
poulaines=crakows

everyday | Name something you wear on your upper body
shirt=t-shirt=tshirt=tee shirt,jacket,sweater=jumper,hoodie,coat
sweatshirt,tank top,bra,blouse,vest,cardigan,dress
polo=polo shirt,suit,blazer,scarf,crop top,long sleeve shirt=long sleeve,tie=necktie,flannel,undershirt,jersey,dress shirt=button up=button down,necklace,turtleneck,bikini=bikini top=swimsuit,sports bra,raincoat,poncho,leather jacket,tuxedo=tux,windbreaker,tube top,halter top=halter
robe,denim jacket=jean jacket,camisole=cami,suspenders,shawl,cape=cloak,bow tie,tunic,apron,parka,corset,overalls,pullover=quarter zip,henley,tie dye=tie-dye shirt,kimono,armor=chainmail,life jacket,fleece,bodysuit=leotard,bulletproof vest,lab coat,hawaiian shirt,trench coat
wetsuit=rash guard,bib,peplum,sash,bustier,dashiki,sari,bolero,shrug,peacoat=pea coat,letterman jacket=varsity jacket,bomber jacket=bomber,gilet,duster,anorak,smock,straitjacket=straight jacket,waistcoat,cummerbund,kaftan=caftan,serape,jerkin,doublet,cuirass
spencer

everyday | Name a type of fabric or material clothes are made of | storm
cotton,silk,wool,polyester,denim
leather,velvet,nylon,linen,spandex=lycra=elastane,lace,rayon
cashmere,satin,fleece,flannel,suede,corduroy,fur=faux fur,canvas,tweed,mesh,chiffon,felt,hemp,jersey,rubber,tulle,plastic=vinyl=pvc,burlap,mohair,latex,khaki,seersucker,angora
terry cloth=terrycloth,yarn=knit,acrylic,muslin,viscose,gore-tex,merino=merino wool,modal,microfiber,sherpa,chenille,neoprene,organza,velour,alpaca,jute,feathers=down,taffeta,gingham,crepe,polyurethane,twill,tencel=lyocell,brocade
damask,poplin,gabardine,chambray,georgette,bamboo,jacquard,flax,oilcloth=oilskin=waxed cotton,buckram,kevlar,madras,calico,batiste,crinoline,voile,lame,vicuna,bark cloth=barkcloth,pique,dupioni,ramie,boucle,camel hair
sackcloth

everyday | Name a type of car, truck, or vehicle body | storm
sedan,truck=pickup=pickup truck,suv,van=minivan,convertible
sports car,coupe,jeep,hatchback,limousine=limo,station wagon=wagon
crossover,race car,semi=semi truck=18 wheeler,electric car=ev,bus=school bus,fire truck,police car,ambulance,taxi=cab,dump truck,monster truck,muscle car,rv=motorhome=camper,hybrid,tow truck,garbage truck,golf cart,hot rod,smart car,supercar=hypercar
compact=compact car=subcompact,roadster,tank,dune buggy,ice cream truck,food truck,hearse,flatbed=flatbed truck,moving truck=box truck=u-haul,go-kart,hardtop,cement truck=cement mixer,four door=two door,lowrider,delivery truck=mail truck,tractor,dragster,estate=shooting brake,targa,town car,formula one=formula 1 car,fastback
bulldozer,armored car=armored truck,kei car=kei truck,microcar=bubble car,tanker=oil tanker=tanker truck,buggy,clown car,snow plow=snowplow,panel van,street sweeper,woody=woodie,t-top,ute=el camino=coupe utility,liftback,landau,cabriolet=drop top=drophead,phaeton,brougham,popemobile,amphibious car=duck boat,barchetta,pillarless
landaulet

everyday | Name an American car brand
ford,chevrolet=chevy,tesla,jeep
dodge,cadillac,gmc,ram,buick
chrysler,lincoln,pontiac,hummer,oldsmobile,saturn,mercury,rivian,plymouth,lucid,delorean,general motors=gm,studebaker,american motors=amc,packard,slate,fisker
hudson,duesenberg,tucker,nash,saleen,geo,hennessey,shelby,desoto,edsel,eagle,willys=willys-overland,kaiser=kaiser-frazer,pierce-arrow,auburn,cord,stutz,franklin
la salle=lasalle,imperial,crosley,checker,international=international harvester,rambler,panoz,merkur,karma,faraday future,rezvani,canoo,aptera,scout,vector,ssc,baker electric=baker,marmon,reo
oakland

everyday | Name something you'd see on a road trip or highway
cars=car,trucks=truck=semi,signs=sign=road sign,trees=tree
billboard=billboards,gas station=gas stations,rest stop=rest area,cows=cow,police=police car=cop,exit=exit sign=exits
mountains=mountain,mcdonald's=fast food=restaurants=restaurant,roadkill=dead animal,horses=horse,traffic,bridge=bridges,speed limit sign=speed limit,motorcycle=motorcycles,construction=construction zone,hotel=hotels=motel,corn=cornfield=corn field,cones=traffic cones=orange cones,toll booth=toll,rv=camper=campers,buses=bus,deer,license plates=license plate,barn=barns=farm=farms,lines=white lines=road lines=yellow lines,guardrail=guard rail
buildings=houses,hitchhiker,accident=car accident=crash,tunnel,fields=field=grass,mile marker=mile markers,windmills=windmill=wind turbines=wind turbine,truck stop,trash=litter,potholes=pothole,people,sheep=goats,river=lake,tow truck,welcome sign=state line=state sign,birds=bird=hawk=vulture,street lights=streetlight,train=train tracks,desert=cactus,ambulance=fire truck,tumbleweed=tumbleweeds
tire=shredded tire=tires=blown tire,ditch,scenic overlook=scenic view=lookout,power lines=telephone poles,runaway truck ramp=truck ramp,world's largest ball of twine=roadside attraction,weigh station,adopt a highway sign=adopt-a-highway,crosses=cross=roadside memorial,sunset,hay bales=hay=hay bale,buc-ee's=bucees,cracker barrel,silo,south of the border,couch=mattress,historical marker,overpass=underpass,water tower,rumble strip=rumble strips,armadillo,fireworks stand
wall drug

everyday | Name something in an airplane or airport | storm
seats=seat,pilot,luggage=suitcase=bags=baggage,flight attendant=flight attendants=stewardess,passengers=people=passenger
window=windows,security=tsa,wings=wing,planes=plane=airplane,gate=gates,bathroom=lavatory
food=snacks,seatbelt=seat belt,tickets=ticket=boarding pass,cockpit,engine=engines,peanuts=pretzels,runway,baggage claim,tray table=tray,metal detector=body scanner=x-ray=scanner,drinks=ginger ale,aisle,oxygen mask=oxygen masks,starbucks=restaurants=restaurant=coffee,life vest=life jacket,overhead bin=overhead compartment=overhead bins,duty free=duty-free shop,passport,emergency exit=exit,headphones
conveyor belt=luggage carousel=carousel,moving walkway=people mover,barf bag=air sickness bag=vomit bag,bookstore=gift shop=shops,crying baby=baby=babies,first class,terminal,control tower=air traffic control,bar,customs,pillow=blanket,wheels=landing gear,dogs=drug dog=security dog,escalator=elevator,magazine=skymall,charging station=outlet,movie=tv=screen,departure board=departures board=flight board=arrivals board,black box,ticket counter=check-in counter=check in,rental cars=rental car,fuel=jet fuel
wheelchair,lounge,safety card=safety instructions,sleeping people,jet bridge=jetway,co-pilot=copilot,flaps=rudder,neck pillow,kiosk,hangar,sbarro=cinnabon=hudson news,snakes,wine=tiny liquor bottles,massage chair,tug=baggage cart=luggage cart,windsock,chapel,galley,autopilot,bird=trapped bird,ailerons=aileron,slide=emergency slide
ashtray

everyday | Name something in a hospital | storm
doctor=doctors,nurse=nurses,bed=beds=hospital bed,patient=patients=sick people,needle=needles=shots=syringe
medicine=drugs,iv=ivs,stethoscope,wheelchair,x-ray=x-ray machine=xray,mask=masks
gloves=latex gloves,emergency room=er,ambulance,surgeon,babies=baby=newborn,mri=mri machine=ct scanner=cat scan,scalpel,bandages=band-aids=gauze,operating room=surgery,waiting room,crutches,gown=hospital gown,cafeteria,blood,gift shop,heart monitor=ekg=ekg machine=monitor,scrubs,computer=computers,tv,clipboard=charts=chart,stretcher=gurney
flowers=balloons,defibrillator,oxygen=oxygen tank,germs=bacteria=viruses,morgue=dead people,jello,chairs,bathroom,elevator,maternity ward=nursery=delivery room,sheets=blanket,receptionist=front desk,hand sanitizer=soap,thermometer,ventilator,icu=intensive care,janitor,scale,vending machine=vending machines,blood pressure cuff=blood pressure monitor,wristband=bracelet,pharmacy
lab=laboratory,bedpan,chapel,visitors=family,bills=bill,forceps,incubator,magazines,organs=organ,pager=beeper,helicopter=helipad,call button,anesthesiologist=anesthesia,dialysis machine=dialysis,catheter,tongue depressor,crash cart,surgical tools=retractor,curtain,biohazard bin=sharps container,ultrasound=ultrasound machine,chaplain,candy striper
iron lung

everyday | Name a job that requires a uniform | storm
police officer=cop=police=policeman,firefighter=fireman,nurse,doctor=surgeon
soldier=army=military=marine,chef=cook,flight attendant,pilot,mailman=mail carrier=postal worker,security guard
fast food worker=mcdonald's worker=cashier,waiter=waitress=server,paramedic=emt,construction worker,janitor=custodian,athlete=baseball player=football player,maid=housekeeper,mechanic,lifeguard,astronaut,bus driver,garbage man=garbage collector=sanitation worker,ups driver=delivery driver=fedex driver,referee=umpire,butler,judge,dentist=dental hygienist,plumber,sailor=navy,barista
bellhop=bellman=doorman,prison guard=correctional officer,park ranger,nun=priest=pope,vet=veterinarian,scientist=lab technician,electrician,welder,retail worker=target employee=best buy employee,train conductor=conductor,ice cream man=milkman,race car driver,air force,coast guard,gas station attendant,hotel worker=concierge,cheerleader,boy scout=girl scout,student,school crossing guard=crossing guard,parking attendant=valet=meter maid
exterminator,ghostbuster=ghostbusters,factory worker,beekeeper,disney character=mascot=disneyland employee,coal miner=miner,jockey,geek squad,hazmat worker,royal guard=queen's guard=beefeater=king's guard,tour guide,zookeeper,usher,blackjack dealer=casino dealer=dealer,admiral=general,swat=swat team,chauffeur=limo driver,fencer=fencing instructor,bobby,chimney sweep,playboy bunny
swiss guard

everyday | Name an occupation that starts with P | storm
police officer=policeman=police,pilot,plumber,professor,painter,photographer
president,priest,principal,pharmacist,programmer,paramedic,psychologist
psychiatrist,pediatrician,politician,physical therapist,pastor,poet,paralegal,postman=postal worker,producer,preacher,phlebotomist,physicist,physician,personal trainer,paleontologist,pianist,publicist,publisher,podiatrist,playwright,park ranger,pizza delivery driver=pizza maker,private investigator=private eye,prison guard,prosecutor
podcaster,project manager,probation officer=parole officer,porter,party planner,plastic surgeon,personal assistant,performer,pathologist,potter,puppeteer,personal shopper,paperboy,professional athlete,prime minister,pope,payroll clerk,percussionist,philosopher,perfumer,personal chef,pit boss,pawnbroker,plasterer,pest control=pest controller,printer,proctologist
piano tuner,pilates instructor,philanthropist,pirate,pipefitter,patent attorney=patent lawyer,palm reader=psychic,proofreader,pet sitter,prompter,patissier=pastry chef,periodontist,press secretary,perfusionist,purser,paratrooper,parson,page,paperhanger,procurement officer,puppet maker,pollster,polygraph examiner,piercer,papyrologist,phrenologist
ploughman=plowman

everyday | Name a kind of doctor or medical specialist | storm
pediatrician,surgeon,dentist,cardiologist=heart doctor=heart surgeon
eye doctor=optometrist=ophthalmologist,dermatologist=skin doctor,neurologist=brain surgeon=neurosurgeon,psychiatrist,gynecologist=obgyn=ob/gyn
orthopedist=orthopedic surgeon=orthopedic,podiatrist=foot doctor,family doctor=general practitioner=gp=family medicine=primary care=pcp,vet=veterinarian,oncologist=cancer doctor,anesthesiologist,radiologist,chiropractor,er doctor=emergency medicine=emergency room doctor,plastic surgeon,urologist,orthodontist,ent=otolaryngologist=ear nose and throat doctor=ear nose and throat,obstetrician,psychologist,allergist=immunologist,endocrinologist,gastroenterologist
pathologist,pulmonologist=lung doctor,proctologist=colorectal surgeon,geriatrician,internist=internal medicine,physical therapist,rheumatologist,nephrologist=kidney doctor,hematologist=blood doctor,oral surgeon,neonatologist,audiologist,hospitalist,infectious disease specialist=infectious disease,witch doctor,sports medicine=sports medicine doctor,fertility doctor=reproductive endocrinologist,coroner=medical examiner,trauma surgeon
endodontist,periodontist,vascular surgeon,osteopath,hepatologist,epidemiologist,naturopath,physiatrist,toxicologist,geneticist,perinatologist=maternal fetal medicine,interventional radiologist,transplant surgeon,intensivist,hand surgeon,otologist,prosthodontist,thoracic surgeon=cardiothoracic surgeon,andrologist
phlebologist

everyday | Name a piece of furniture
couch=sofa,chair,table=dining table=kitchen table,bed,desk
dresser,bookshelf=bookcase,coffee table,recliner,nightstand=bedside table,ottoman,stool=bar stool=barstool
cabinet,loveseat=love seat,tv stand=entertainment center,bench,armchair,shelf=shelves,rocking chair,end table=side table,futon,wardrobe=armoire,bean bag=bean bag chair=beanbag,mattress,sectional,crib,hutch,buffet=sideboard=credenza,bunk bed=bunk beds,chest=chest of drawers=drawers,office chair,mirror,high chair=highchair,patio furniture=lawn chair=patio chair
vanity,stand,chaise lounge=chaise=chaise longue,footstool=footrest,filing cabinet,china cabinet,headboard=bed frame,hammock,dining chair,cot,daybed,murphy bed,lazy boy=la-z-boy,coat rack=hall tree,trunk,wine rack=bar cart,settee,folding chair,papasan=papasan chair,picnic table,pew,console table=console,chifforobe=chiffonier,shoe rack
pouf,divan,grandfather clock,lectern=podium,adirondack chair,workbench,secretary=secretary desk=rolltop desk,wingback=wingback chair,eames chair,hope chest,card table,throne,davenport,etagere,plant stand,room divider=folding screen,curio cabinet=curio,bassinet=cradle,chesterfield,campaign desk,fainting couch,canterbury,tuffet,whatnot
escritoire

everyday | Name a chore people do around the house | storm
dishes=washing dishes=wash the dishes=doing the dishes,laundry=doing laundry=do laundry,vacuuming=vacuum
sweeping=sweep=sweep the floor,mopping=mop=mop the floor,taking out the trash=trash=take out the trash=garbage,dusting=dust
making the bed=make the bed=make bed,cleaning the bathroom=clean the bathroom=bathroom,mowing the lawn=mow the lawn=mowing=mow lawn,cooking=making dinner=cook,cleaning the toilet=clean the toilet=toilets=toilet,folding clothes=fold clothes=folding laundry=fold laundry,feeding the dog=feed the dog=feed the pets=feeding the pets=feed the cat,cleaning=clean room=cleaning your room=clean your room,raking leaves=rake leaves=raking,walking the dog=walk the dog,washing windows=windows=clean windows=cleaning windows,watering plants=water plants=water the plants=watering the plants,ironing=iron
unloading the dishwasher=empty the dishwasher=unload the dishwasher=loading the dishwasher,wiping counters=wipe counters=wiping down counters=wipe the counters,shoveling snow=shovel snow=shoveling,washing the car=wash the car=car wash,setting the table=set the table,grocery shopping=groceries,changing the sheets=change sheets=change the sheets,weeding=pulling weeds=pull weeds=gardening,cleaning the litter box=litter box=scoop the litter box=change the litter box,cleaning the fridge=clean the fridge=clean out the fridge,recycling=take out the recycling,scooping poop=pick up dog poop=picking up dog poop,organizing=declutter=organize,cleaning gutters=gutters=clean gutters=clean the gutters
scrubbing the shower=clean the shower=scrubbing the tub=clean the tub,cleaning the oven=clean the oven,changing light bulbs=change light bulbs=change a light bulb,babysitting=watching siblings,bringing in the mail=get the mail=getting the mail,painting,polishing silver=polish silver,paying bills=pay bills,changing the air filter=change the air filter=change air filter,cleaning the pool=clean the pool,chopping wood=chop wood,trimming hedges=trim the hedges=pruning=hedges,beating rugs=beat the rugs=beating the rugs,descaling the kettle=descaling the coffee maker=descale the kettle
cleaning baseboards=baseboards=wiping baseboards=dust baseboards

everyday | Name a reason people are late for work or school | storm
traffic=traffic jam=bad traffic,overslept=oversleeping=slept in=sleeping in,alarm didn't go off=alarm clock=alarm=forgot to set alarm=missed alarm
car trouble=car broke down=car problems=car wouldn't start,sick=being sick=illness,missed the bus=missed bus=bus was late=bus=late bus,flat tire
weather=bad weather=snow=rain=storm,kids=children=getting kids ready,accident=car accident=car crash,lost keys=can't find keys=keys=couldn't find keys,doctor appointment=doctor=appointment=dentist=dentist appointment,lazy=laziness,coffee=getting coffee=stopped for coffee,breakfast=eating breakfast,got lost=lost,hungover=hangover=drunk,getting dressed=picking an outfit=clothes=couldn't find clothes,train=train delay=missed the train=subway=train was late
no gas=ran out of gas=getting gas=gas,family emergency=emergency=death in the family,construction=road work,hair=doing hair=makeup=doing makeup,shower=showering=long shower,pulled over=speeding ticket=got pulled over=police,dog=dog ate homework=pets=dog got out=walking the dog,forgot something=forgot lunch=went back home,daylight savings=daylight saving time=time change,homework=finishing homework,parking=no parking=couldn't find parking,video games=phone=on the phone=tv,power outage=power went out
bathroom=pooping=diarrhea,don't want to go=hate the job=didn't want to come,relationship=fight with spouse=argument,stopped by a train=waiting for a train=railroad crossing,walking=had to walk,babysitter=sitter was late=babysitter was late,helping someone=helping an old lady,jury duty=court,bridge was up=drawbridge=drawbridge was up,ice on windshield=scraping ice=scraping the windshield,forgot what day it was=thought it was saturday=forgot,elevator=stuck in an elevator,cat on lap=cat was sitting on me
ducks crossing the road=cows in the road=animals in the road

everyday | Name something people are afraid of
spiders=spider,heights=falling,snakes=snake,the dark=dark,death=dying
clowns=clown,ghosts=ghost,public speaking=speaking in public,sharks=shark,flying=planes=airplanes,needles=shots
monsters,small spaces=tight spaces=enclosed spaces=claustrophobia,bugs=insects=roaches=cockroaches,water=drowning=deep water=ocean,being alone=loneliness=dying alone,failure,fire,dogs=dog,thunder=lightning=storms=thunderstorms,dentist=the dentist,bees=wasps,losing a loved one=losing someone,germs,commitment=marriage,mice=rats=rat=mouse,blood,war,scary movies=horror movies,zombies,killers=murderers=getting murdered=serial killers,crowds=people,birds=bird
doctors=doctor=hospital=hospitals,rejection,bears=bear,the unknown=unknown,elevators=elevator,holes=trypophobia,aliens,change,getting old=aging,burglars=getting robbed=robbers,dolls=doll=porcelain dolls,tests=exams,driving,demons=the devil=devil,police=cops,losing their job=getting fired=unemployment,cancer=disease=getting sick,being buried alive=buried alive,bridges=bridge,vomit=throwing up,lizards=frogs=alligators=crocodiles,rollercoasters=roller coasters,tornadoes=tornado=earthquakes=hurricanes
bats,taxes=irs,debt=being poor=money problems,cats,moths=butterflies=moth,nuclear war=nuclear weapons,escalators=escalator,friday the 13th=number 13=13,love=intimacy,success,math=numbers,balloons=balloon,mirrors=mirror,ai=robots,santa=mall santa=easter bunny,phone calls,geese=goose,embarrassment=being embarrassed=judgment,mannequins=mannequin,open spaces=agoraphobia,ventriloquist dummies=ventriloquist dummy=dummies,feet,sinkholes=quicksand,buttons
long words

everyday | Name something you shouldn't do while driving | storm
text=texting=use your phone=be on your phone,sleep=fall asleep,drink=drink alcohol=drink and drive
eat,talk on the phone=phone calls=call,put on makeup=makeup=do makeup,read=read a book
close your eyes,speed=speeding,watch tv=watch a movie=watch videos=youtube,smoke=vape,look away=look back=turn around,shave,run a red light=run red lights=run a stop sign,take off your seatbelt=not wear a seatbelt=unbuckle,play video games=play games,take a selfie=take pictures=selfie=take photos,road rage=yell=get angry,change clothes=get dressed=take off your clothes,kiss=make out,brush your teeth,sing=dance
let go of the wheel=take your hands off the wheel=no hands,crash=hit someone=hit a pedestrian=hit people,daydream,tailgate,write,mess with the radio=change the radio=change the music=play with the radio,argue=fight,comb your hair=brush your hair=do your hair,cry,honk=flip someone off=flip people off,race=street race=drag race,wear headphones=wear earbuds=headphones,paint your nails=do your nails,pet the dog=play with your dog=hold a dog=dog in lap,swerve=drive on the wrong side of the road=weave,litter=throw things out the window=throw trash out the window
get out=jump out=exit the car,stand up,knit=crochet,drive backwards=reverse on the highway,meditate=yoga=stretch,cook=make a sandwich=make breakfast,play an instrument=play guitar=play the guitar,stick your head out the window=stick your arm out the window=hang out the window,pee=poop=go to the bathroom,put your feet on the dashboard=feet on the dash=put your foot out the window,wear a blindfold=blindfold,sneeze,solve a rubik's cube=rubiks cube=do a rubik's cube,juggle,change a diaper,wear sunglasses at night,do homework=do a crossword=crossword puzzle
clip your toenails=clip your nails=cut your nails

everyday | Name something you'd see at a wedding
bride,groom,cake=wedding cake,flowers=bouquet
rings=ring,dress=wedding dress=white dress,priest=pastor=officiant=minister,bridesmaids=bridesmaid=maid of honor,family=guests=people=friends,food
dancing=first dance=dance floor,flower girl,ring bearer,best man=groomsmen=groomsman,church,music=dj=band,suit=tuxedo=tux,presents=gifts=gift,champagne=wine=alcohol=drinks,veil,photographer=videographer=camera,altar=arch,crying=tears,kiss=kissing,vows,limo=limousine,chairs,rice=throwing rice,open bar=bar
parents=mother of the bride=father of the bride,garter=garter toss,toast=speeches=speech=toasts,photo booth,candles=candle,invitations=invitation,love,tables=table,centerpieces=centerpiece,bouquet toss=throwing the bouquet,confetti=bubbles=sparklers,aisle=aisle runner,wedding planner,drunk uncle=drunk people,organ=organist=piano=pianist,guest book=guestbook,white doves=doves=dove,drama=objection=ex=ex-girlfriend,cookies=desserts=chocolate fountain,just married sign=cans on the car=tin cans
tent,table numbers=seating chart=place cards,decorations=balloons=streamers,chicken dance=electric slide=conga line,party favors=favors,something blue=something borrowed=something old,high heels=shoes,boutonniere=corsage,singles table=kids table,marriage license,ice sculpture,broken glass=breaking the glass=glass,chuppah,horse and carriage=horse=carriage,wedding crashers=wedding crasher,cake topper,jordan almonds=sugared almonds,unity candle=unity sand,broom=jumping the broom,money dance=dollar dance,string quartet=harpist=harp
mehndi=henna

everyday | Name something people do on New Year's Eve or New Year's Day | storm
party=partying,countdown=count down,fireworks=watch fireworks=light fireworks
kiss=kiss at midnight=midnight kiss,drink=drink champagne=champagne=get drunk=drinking,watch the ball drop=ball drop=times square,make resolutions=resolutions=new year's resolutions=resolution
stay up late=stay up till midnight=stay up until midnight=stay up,sleep=sleep in=go to bed early,toast=cheers=clink glasses,celebrate,dance,eat=eat dinner=go out to eat,watch tv=watch new year's rockin' eve=watch dick clark,sing auld lang syne=auld lang syne=sing,yell happy new year=say happy new year=shout=happy new year,blow noisemakers=noisemakers=party horns,watch football=football=watch bowl games=rose bowl,watch the rose parade=rose parade=watch a parade=parade,wear funny hats=party hats=wear party hats=wear 2027 glasses
hang out with family=hang out with friends=spend time with family=see friends,hangover=nurse a hangover=be hungover,go to the gym=start a diet=work out=diet=exercise,play games=board games,eat black-eyed peas=black-eyed peas,take pictures=take photos,confetti=throw confetti,go to church=pray=church,polar plunge=polar bear plunge=jump in cold water,take down the christmas tree=take down christmas decorations=clean=clean the house,watch movies=movie marathon=watch a movie,propose=get engaged=get married,eat 12 grapes=eat twelve grapes=twelve grapes=12 grapes=grapes,brunch
reflect=reflect on the year=look back on the year,call family=text everyone=text friends=call friends,bang pots and pans=pots and pans=bang pots,shoot guns=shoot guns in the air=fire guns,buy a new calendar=change the calendar=new calendar,wear red underwear=wear new clothes=red underwear,eat pork and sauerkraut=pork and sauerkraut=sauerkraut=eat pork,drive drunk=get a dui=dui,first footing,smash plates=break plates=throw plates,run around with a suitcase=walk around with an empty suitcase=empty suitcase,eat hoppin' john=hoppin' john=eat collard greens=collard greens=eat cabbage,melt lead=lead pouring=molybdomancy
jump off a chair=jump seven waves=jump over waves

everyday | Name a brand you'd see in a grocery store
kellogg's,coca-cola=coke,lay's,kraft,oreo=oreos,general mills,doritos,heinz
pepsi,nestle,cheerios,campbell's,frito-lay,hershey's,nabisco,pillsbury,tyson,betty crocker,ritz,goldfish=pepperidge farm,oscar mayer,jif,skippy
hidden valley,ben & jerry's,quaker=quaker oats,wonder bread=wonder,yoplait,chobani,dole,del monte,land o'lakes=land o lakes,philadelphia,cheetos,pringles,tostitos,folgers,maxwell house,tide,charmin,bounty,smucker's,welch's,minute maid,tropicana,simply=simply orange,gatorade,lipton,progresso,chef boyardee,prego,ragu,barilla,hunt's,hellmann's=best foods,french's,mccormick,lawry's,uncle ben's=ben's original,rice-a-roni,hamburger helper,stouffer's,lean cuisine,digiorno,totino's,hot pockets,eggo,green giant,birds eye,ore-ida,velveeta,sargento,tillamook,daisy,dannon=danone
hostess,little debbie,entenmann's,keebler,chips ahoy,triscuit,wheat thins,kind,clif=clif bar,nature valley,post,cap'n crunch=captain crunch,lucky charms,frosted flakes,mars=m&m's,reese's,lindt,ghirardelli,haagen-dazs,breyers,dreyer's=edy's,blue bell,talenti,klondike,ball park=ball park franks,hebrew national,nathan's,hillshire farm,jimmy dean,johnsonville,hormel,spam,perdue,foster farms,boar's head,starkist,bumble bee,chicken of the sea,swanson,goya,old el paso,ortega,mission,la croix=lacroix,dasani,aquafina,fiji,evian,perrier,silk,oatly,almond breeze=blue diamond,horizon,annie's,amy's
newman's own,bush's=bush's baked beans,vlasic,claussen,mt olive,morton=morton salt,domino=domino sugar,c&h,splenda,stevia,king arthur=king arthur flour,bob's red mill,crisco,pam,wesson,mazola,bertolli,classico,aunt jemima=pearl milling company,mrs butterworth's,log cabin,duncan hines,jell-o=jello,cool whip,reddi-wip,nesquik,ovaltine,swiss miss,celestial seasonings,twinings,starbucks,dunkin,peet's,sara lee,dave's killer bread,thomas'=thomas english muffins,king's hawaiian,arnold=oroweat,ocean spray,mott's,v8,huy fong,frank's redhot=frank's red hot,tabasco,cholula,kikkoman,la choy,nissin=cup noodles=top ramen,maruchan,manischewitz,bisquick,fleischmann's,karo,b&m
bragg

everyday | Name a store where people buy clothes
target,walmart,old navy,h&m,gap,macy's,nike
kohl's,nordstrom,forever 21,american eagle,tj maxx=tjmaxx,ross,hollister,jcpenney=jc penney,zara,marshalls
costco,goodwill=thrift store,abercrombie=abercrombie & fitch,amazon,lululemon,adidas,banana republic,victoria's secret,urban outfitters,j crew,aeropostale,burlington=burlington coat factory,hot topic,nordstrom rack,pacsun,uniqlo,gucci,shein,levi's,dillard's,bloomingdale's,ann taylor=loft,express,children's place=the children's place,sears,dick's=dick's sporting goods,rei,tommy hilfiger,ralph lauren=polo,calvin klein,buckle=the buckle,anthropologie
torrid,men's wearhouse,saks=saks fifth avenue,justice,lane bryant,under armour,patagonia,north face=the north face,ll bean,eddie bauer,vans,zumiez,tillys,charlotte russe,wet seal,primark,foot locker,plato's closet,salvation army,sam's club,cotton on,madewell,chico's,talbots,brooks brothers,tractor supply,boot barn,bass pro shops=bass pro=cabela's,duluth trading=duluth trading company,carhartt,neiman marcus,prada=chanel=louis vuitton,kmart,asos
temu,free people,athleta,fashion nova,garage,brandy melville,guess,lucky brand,diesel,carter's,oshkosh b'gosh=osh kosh,gymboree,baby gap,limited too=the limited=limited,delia's,cato,belk,stein mart,lands' end,everlane,reformation,dress barn,new york & company,bebe,windsor,rue 21=rue21,journeys,spencer's,buffalo exchange,crossroads trading=crossroads,mervyn's,gottschalks,casual corner,marks & spencer=m&s,topshop
next

everyday | Name a tech or electronics brand
apple,samsung,microsoft,sony,google,dell,hp=hewlett-packard
lg,nintendo,amazon,lenovo,asus,acer,panasonic,toshiba,nvidia,intel
bose,beats,motorola,canon,logitech,xbox=playstation,tesla,huawei,nokia,ibm,jbl,philips,amd,razer,vizio,roku,tcl,hisense,nikon,sharp,blackberry,gopro,garmin,fitbit,meta=facebook=oculus,ge=general electric,oneplus,xiaomi,epson,brother,dyson,alienware,msi,corsair
sennheiser,skullcandy,anker,sonos,ring=nest,compaq,gateway,atari,sega,polaroid,kodak,fujifilm,jvc,pioneer,kenwood,rca,zenith,magnavox,sanyo,emerson,insignia,onn,texas instruments,casio,olivetti,commodore,palm,htc,xerox,cisco,netgear,tp-link,linksys,seagate,western digital,sandisk
kingston,crucial,qualcomm,oracle,whirlpool,bosch,siemens,harman kardon,bang & olufsen,marshall,audio-technica,shure,turtle beach,steelseries,hyperx,wacom,belkin,mophie,tivo,creative,altec lansing,kyocera,ericsson=sony ericsson,oppo,vivo,realme,nothing,framework,raspberry pi,arduino,dji,zebra,westinghouse,tandy=radioshack,wang,amstrad
packard bell

everyday | Name something that's usually red
apple=apples,stop sign=stop light,blood,rose=roses
fire truck=fire engine,strawberry=strawberries,tomato=tomatoes,cherry=cherries,heart=hearts,ketchup
fire,lipstick,santa=santa claus=santa's suit,clifford,wine=red wine,elmo,brick=bricks,barn=barns,raspberry=raspberries,ruby=rubies,watermelon,fire hydrant=hydrant,ladybug=ladybugs,mars,lobster=lobsters,coke can=coca-cola=coke,red carpet,spider-man=spiderman,target=target logo,cardinal
netflix,wagon=radio flyer,crab=crabs,pepper=red pepper,solo cup=red solo cup,lava,cranberry=cranberries,rudolph's nose=clown nose=rudolph,exit sign,ferrari,devil=satan,mushroom=toadstool,salsa=pasta sauce=marinara sauce,sunburn,hot sauce=sriracha,red panda=fox,poinsettia=poinsettias,pepperoni,brake lights=brake light=tail lights,cape=superman's cape,mailbox flag=mailbox
cayenne=paprika,telephone booth=phone booth=phone box,swiss army knife,beet=beets,candy cane=candy canes,poison dart frog,kool-aid man=kool-aid,rust,hell,poppy=poppies,dorothy's shoes=ruby slippers,robin=robin's breast,garnet,red hots,jello,communist flag=chinese flag=soviet flag,iron man,stapler=swingline stapler,envelope=red envelope,twizzler=twizzlers=licorice,macaw=scarlet macaw,cochineal
betelgeuse

everyday | Name something with a screen
tv=television,phone=cell phone=smartphone=iphone,computer=laptop,tablet=ipad
movie theater=theater=cinema,window=windows,door=screen door,watch=apple watch=smart watch=smartwatch,monitor=computer monitor
car=tesla,nintendo switch=switch,game boy=gameboy=nintendo ds=ds=handheld console,camera,kindle=e-reader,atm,gps,calculator,refrigerator=smart fridge=fridge,projector,arcade game=arcade machine,airplane=airplane seat,microwave,printer,porch=patio,treadmill=peloton
gas pump,ipod,cash register=register=self checkout,billboard=times square,digital picture frame=digital photo frame,jumbotron=scoreboard,smartboard=smart board,tent,security camera=security monitor,thermostat,kiosk=mcdonald's kiosk=ordering kiosk,ring doorbell=doorbell,baby monitor,slot machine,vr headset=oculus=virtual reality headset,alexa=echo show,drone controller=drone
heart monitor=ultrasound machine,confessional=confession booth,fireplace,voting machine,faucet=sink strainer,oscilloscope,scale,tamagotchi,etch a sketch,pager=beeper,radar=sonar,submarine,flour sifter=sifter=sieve,silk screen=screen printing frame,photo booth,karaoke machine,metal detector,electron microscope
pip-boy

play | Name a word that contains a double O
good,too,look,school,looking,took,book,food,room,soon,cool,looked
football,blood,poor,door,floor,choose,facebook,foot,google,shooting,wood,shoot,afternoon,proof,moon,pool,cook,understood,stood,tool,roof,bathroom,childhood,neighborhood,bedroom
loose,cooking,mood,boost,root,smooth,hook,flood,boom,wooden,footage,cooperation,goodbye,fool,loop,bloody,cooper,choosing,sooner,outdoor,hood,boot,classroom,tattoo,zoo,goodness,rookie,cooked,noon,booth,poorly,indoor,cartoon,tooth,outlook,cookie,cooling,shook,booked,flooding,cooler,bloom,boo,hooked,wool,coordinator,likelihood,coordination,balloon,foolish,woo,booking,cooperative,handbook,yahoo,brotherhood,goose,zoom,coordinate,overlooked,rooted,roommate,doom,coordinated,cooperate,flooded,doomed,textbook,ooh,groove,brook,notebook,schooling,ebook,moody,troop,footballer,scoop,overlooking,smoothly,honeymoon,goodwill,booze,woodland,seafood,bamboo,goodnight,cooled,crooked,groom,mushroom,goodman,doo,coolest,loosely,moonlight,moose,lookout,fooled,adulthood,poorer,typhoon,booty,coordinating,shampoo,courtroom,goofy,scooter,oo,booster,hoover,rooftop,rooting,booker,boogie,waterproof,reboot,poo,spooky,overlook,booklet,platoon,boosting,stool,footprint,ballroom,waterloo,parenthood,shootout,doorway,preschool,woodward,doorstep,kangaroo,footing,loot,boosted,taboo,underwood,looting,soothing,grooming,boon,poorest,undertook,yearbook,booming,lagoon,saloon,bookstore,trooper,voodoo,footwear,livelihood,noodle,broom,hoop,coop,goo,crook,cooperating,tattooed,greenwood,snoop,hoodie,barefoot,gloomy,restroom,wooded,toothbrush,hoo,loosen,motherhood,toothpaste,cookbook,smoother,moor,maroon,loom,cooker,blooded,hardwood,hooper,monsoon,blooming,scooby,gloom,rooster,fooling,hooking,footed,loo,priesthood,coo,pooh,plywood,playbook,bloodshed,looming,doodle,flooring,boomer,hooded,bulletproof,smoothie,brood,loophole,roofing,moot,redwood,looted,schoolboy,woodwork,booted,swoop,whoop,zoology,coolant,nook,doomsday,hookup,soothe,footnote,bloodstream,bigfoot,groomed,manhood,firewood,moo,whooping,oof,footy,newsroom,googled,cuckoo,stoop,showroom,booing,woof,cookery,footwork,brooding,goon,bookshop,groovy,schooled,audiobook,schoolgirl,roo,rook,footer,loosing,spoof,booed,boyhood,toolkit,statehood,cooperated,foothold,cartoonist,mistook,bootleg,goodyear,foodie,boomerang,spooked,foolishness,woodworking,hoof,doorbell,drooling,woolly,smoothing,goody,bookmark,drool,brooch,toothed,scooped,zoological,toon,schooner,snooker,toot,backdoor,snooping,soot,poodle,overtook,oop,googling,looping,looney,bloodbath,roost,rosewood,hoot,footpath,hoon,aloof,loon,goof,whirlpool,toolbox,bookkeeping,looser,bloodline,noose,pooled,heirloom,offshoot,snooze,loosened,blackwood,pooch,pooling,scrooge,sisterhood,foolishly,boardroom,toothless,guidebook,loosening,tooling,looped,poof,floored,photoshoot,moonshine,hooves,falsehood,bookshelf,saskatoon,schoolhouse,woodhouse,zooming,chinook,woodruff,pooja,bookseller,afoot,moored,fatherhood,oozing,knighthood,womanhood,swoon,bookkeeper,spook,booting,bootstrap,foolproof,footballing,bloodthirsty,smoothed,lookup,gooey,shoo,homeschool,workbook,smoothness,zoomed,spool,mooring,uprooted,withstood,scooping,coolness,toothpick,snoopy,washroom,buffoon,sloop,loomed,goodie,ooze,scoot,doorman,cottonwood,uncool,poolside,storybook,bookcase,sketchbook,loony,backroom,woohoo,fireproof,proofing,roofed,personhood,beetroot,boomed,moorish,woodman,bridegroom,toothache,carpool,schoolwork,schoolmaster,bloodied,sunroof,tattooing,wooing,whoosh,rebooted,woollen,noob,stooge,toolbar,baboon,lookalike,deadwood,floodplain,driftwood,vroom,pontoon,sandalwood,bloodhound,booger,woolen,torchwood,oot,lifeblood,bookshelves,noo,hooligan,bloodless,uncooked,bookie,moorland,swooped,cesspool,ballooning,tooting,roomy,mongoose,overcooked,loopy,darkroom,coolly,pocketbook,bloomer,underfoot,kook,seafloor,goofing,bloomed,dragoon,smoothest,pinewood,doormat,marooned,wildwood,igloo,doon,uproot,checkbook,bazooka,moonlit,toothbrushes,woot,headroom,rebooting,footbridge,oomph,moonstone,sook,storeroom,goop,woodbine,bookmaker,swooping,spoofing,wormwood,proofread,bloodiest,drooping,caboose,bloodshot,cartoonish,kooky,proofreading,chatroom,bookworm,undercooked,zooey,googly,mook,rood,cookware,woolsey,wahoo,bookish,foolhardy,grooved,dogwood,boozer,hoopla,stooped,looker,troubleshoot,playroom,snooty,songbook,hoodoo,homeroom,homeschooled,bookmarked,sourcebook,mooted,gooseberry,rooming,bassoon,whooped
choosy,foothill,woodcut,wooed,boogeyman,overshoot,boozy,sooty,bandicoot,zoologist,doobie,retook,droop,paratrooper,footloose,droopy,goofball,logbook,coot,looper,doodling,moonlighting,footman,trapdoor,feelgood,lollapalooza,wooly,smooch,cookout,subwoofer,superfood,roomie,brooches,snook,doozy,victimhood,swooning,swoosh,uprooting,goodly,stooping,cooped,groomsmen,broomstick,boomtown,bloodstained,woodwind,nationhood,ironwood,elmwood,soothed,grooving,bool,bamboozled,zookeeper,sainthood,mooch,cooing,oodles,bloop,soonest,soundproof,blooper,zoot,spoofed,hooliganism,groomer,goober,cloakroom,proofed,zooplankton,boogaloo,oom,ballooned,bloodletting,woozy,goodfellow,woops,snoozing,smoot,foosball,roosting,oolong,loosed,boombox,moonrise,barstool,peekaboo,legroom,cooldown,outdoorsy,partook,sooth,tooled,gentoo,crooner,stateroom,foodstuff,tandoori,bookmarking,coolie,boohoo,kazoo,boorish,cooch,moolah,sawtooth,footfall,boozing,woon,baloo,skool,oozed,footstool,roose,goofed,workroom,casebook,schoolmate,toothy,cooter,onlooker,doody,hooting,woodchuck,buckaroo,moonwalk,roomed,softwood,roofer,hoodlum,hoody,retooled,bookmaking,smooches,hoodwinked,karoo,hullabaloo,beechwood,nextdoor,festooned,schoolroom,crooning,boxwood,roomful,handloom,footstep,bootie,oocyte,lunchroom,bedroomed,bootlegging,hooky,broody,didgeridoo,bootloader,woodsman,tomfoolery,choon,cartoony,carpooling,widowhood,bookbinding,underfloor,retool,moonbeam,floodwater,girlhood,footlocker,footie,kookaburra,oor,taproom,outdoorsman,retooling,unhook,scooted,soothsayer,bookman,croon,trooping,zoonotic,oon,woodblock,bookable,rootstock,scooting,rookery,chapbook,mooning,overbooked,woodshed,coombe,intercooler,harewood,unhooked,cartooning,hoovering,woodworker,roop,overcook,barroom,gooseberries,tearoom,goog,swooned,buffoonery,boondoggle,woofer,rootless,mailroom,bamboozle,poorhouse,chook,whoopee,doorstop,drooled,whoopie,noonday,roon,bootlegger,hooping,hooley,looseness,bloodstock,woodsy,sloot,schoolcraft,toolset,springwood,proofreader,bookend,preschooler,aloofness,poofy,noontime,footsie,bloodstone,floorboard,footmen,pooches,woodcutter,woodie,kingwood,moonshot,boor,floodlight,roofline,whooshing,hoofed,bootable,barefooted,aloo,moonraker,boonies,spoor,mushrooming,stockroom,shampooing,forefoot,behoove,reshoot,floodlit,mooching,houndstooth,woodcraft,poot,mushroomed,moonless,spooking,switcheroo,papoose,doorkeeper,loonie,passbook,tollbooth,overshooting,heartwood,loofah,basswood,goold,hootenanny,macaroon,doormen,hookworm,smooching,forsook,sunroom,cooed,bookbinder,nookie,bloodier,shooed,doorframe,rooty,looter,labradoodle,rootkit,moodiness,moorman,schmoozing,bugaboo,roomier,hooped,rebook,bookselling,rooter,matchbook,vindaloo,floodgate,festoon,donnybrook,doodled,tattooist,roofless,whoopsie,doolan,brooking,reproof,cootie,noodling,dooming,gooseneck,toadstool,shooing,bookmobile,trooped,foolery,schmooze,selfhood,chequebook,snooped,doob,hoodwink,bitterroot,cooly,bookplate,ballyhoo,scooper,shroom,wallaroo,loosest,bootlegged,woodcarving,godhood,snoot,dook,nootropic,appaloosa,goosey,cooky,groomsman,bloodstain,goofiness,brooded,cooktop,subfloor,hoovered,taproot,briarwood,bootylicious,soundproofed,arrowroot,grassroot,boodle,precooked,pook,crooned,windproof,gloop,tenderfoot,anteroom,drooped,fireproofing,shatterproof,whitewood,waterproofed,wardroom,smoosh,chooser,brushwood,goodby,rooibos,lightwood,inglenook,honeymooning,goopy,tenterhooks,moonstruck,supercooled,doona,spooling,patootie,monsoonal,moola,fishhook,boogey,codebook,shockproof,moonchild,guestbook,pooler,shampooed,woosh,prophethood,cooperage,moocher,spittoon,doodoo,pooing,pureblood,toom,woodpile,roofie,gloomily,kroon,spookiest,shootdown,bluebook,soothingly,sapwood,toomer,bootstrapped,crowfoot,greaseproof,mooing,cedarwood,clubfoot,cookhouse,skidoo,honeymooned,overcooking,smoothes,hooted,doorn,canoodling,broodmare,hooey,bootlicker,brookie,woodsmen,kloof,moony,floodway,unmoored,supercool,woodroof,oxblood,bombproof,skyhook,woodmen,mooned,snood,coopted,boozed,mooi,bumbershoot,goodtime,buttonwood,footrest,shootaround,childproof,moobs,tandoor,woomera,kookie,flatfoot,toolboxes,boondock,oozy,nanook,pressroom,unlikelihood,watercooler,hoofing,gool,rebooked,brooder,dagwood,woodgrain,wooding,unschooled,moonwalking,bloodily,paratroop,cooperator,ovenproof,gazoo,dustproof,copybook,forenoon,woodchip,cordwood,leatherwood,zoonoses,schoolbag,cooee,phooey,zoon,facebooking,tolbooth,mooncake,touchwood,whippoorwill,scattergood,smoothbore,footboard,forsooth,pooka,wooler,gloomier,hoopoe,footrace,footwell,staffroom,doodlebug,gloopy,doohickey,heatproof,flipbook,doorjamb,doomy,unhooking,roundwood,toolmaker,toothsome,baboo,achoo,booky,clubroom,footplate,goor,caboodle,schoolchild,footnoted,foodways,greenroom,bachelorhood,agood,smooshed,roosa,whooshed,moong,snooper,woolman,schoolbook,bootmaker
doubloon,hoodia,jook,spooled,goofiest,woodcutting,overbooking,moonies,looby,platooning,tooted,hotfoot,soother,bootlicking,groover,guardroom,sool,goosed,moonflower,linalool,snoozer,snoozed,smoochy,bootcut,broo,pulpwood,cartoonishly,pooed,callaloo,snookered,woodcarver,undershoot,jackboot,zoophilia,playschool,woodlice,skookum,dogtooth,foody,tootle,woodworm,troopship,poofter,moonroof,palooka,rebooking,oolitic,balloonist,rootsy,poohed,outshoot,choosey,teakwood,footway,crookedness,halloo,spookily,hoofbeats,stylebook,whooper,droog,oohing,snaggletooth,salesroom,footless,babyhood,rookeries,monkshood,blooding,moonlighted,toolroom,shool,bentwood,zoomorphic,moonscape,dooly,swooshes,moorhen,hookey,epizootic,bamboozling,rootlets,spookiness,disproof,woodstove,outshooting,smoothy,oompah,oolite,goodish,loosestrife,mooting,carpooled,koori,datebook,spookier,cookoff,loof,toolshed,scoobies,candlewood,nooner,wholefood,sploosh,whooshes,homeschooler,unrooted,buffoonish,multitool,warmblood,gooby,scooch,blueblood,pantaloon,googol,scroop,toddlerhood,junkanoo,bassoonist,moondust,footmarks,bloodroot,moonwalker,rootedness,hoofer,doozie,moonset,mudroom,woodlouse,gloominess,boomy,boogieman,quadroon,foolscap,daybook,moodily,boody,hoodwinking,ballyhooed,toonie,unroofed,poori,grooviest,smoothen,woolshed,outdoorsmen,boose,bookstall,moodier,hymnbook,gloomiest,intercooled,freebooter,flameproof,interschool,logwood,pooter,dool,leakproof,netroots,doornail,poort,patroon,coopt,moonshiner,bootless,peoplehood,schoolmarm,snakeroot,groundwood,mool,woodlot,crookedly,loofa,goofier,relook,footpad,hooty,swooshing,spooler,hoofprints,proofer,moop,boosterism,hindfoot,doodad,saleroom,doosra,boogeymen,whoot,overbook,zoonosis,rustproof,roosted,soom,hooven,bhoot,satinwood,hooding,woollies,woolpack,doodler,dayroom,oogenesis,poorness,boomboxes,swoopy,vamoose,boogy,tanglefoot,sickroom,cheroot,baywood,maidenhood,rootworm,snoozy,goonie,facebooked,gumboot,doorpost,rootlessness,onlooking,blackamoor,goony,hooved,noosphere,hornbook,goodier,zoophile,goolies,bootblack,moorage,goonda,toolmaking,spoofer,footgear,undercook,smooched,servanthood,proo,poolroom,doorless,supercooling,footling,flatfooted,googolplex,enzootic,roomer,surefooted,doolally,soothsaying,hooly,choom,woodlark,gadzooks,woolie,uncooled,bloodying,fuelwood,bloomy,boorishness,lagoonal,goofily,bloomery,reshooting,woofing,puppyhood,poltroon,stook,broomball,boord,spinsterhood,brooked,bookless,cooze,woolsack,yoof,monkhood,tooter,hooning,nonfood,tattooer,pood,noop,goosing,jackbooted,canoodle,octoroon,toothfish,gaboon,coltsfoot,foulbrood,crooker,voortrekker,dooryard,unroot,dragooned,singlehood,backwood,nooit,moonface,footlight,smoothened,cookstove,unlooked,hooka,soop,gooney,gooley,vanpool,zooid,moonlighter,billhook,shootist,lookism,zoogeography,alcool,shoon,floodwall,ungroomed,greasewood,moonphase,boomslang,moonrock,booh,mooches,noontide,cardoon,moonshining,bootlace,noogie,overproof,schoolkid,coom,scrooged,footwall,bookwork,swoony,coopting,multiroom,moove,woofy,betook,woodrat,loor,unspooling,roominess,boomeranged,goodwife,smooshing,coursebook,unspool,strongroom,bloodwood,mooched,hoolie,calaboose,hoodless,huzoor,schmoozed,rainproof,wootz,boojum,bearwood,oocyst,bootees,coldblood,simoom,moonbow,floorless,groovier,doomsayer,footbath,toolbag,roomette,boogied,woolgrowers,bloodlessly,lawbook,cooptation,tootling,subcooling,broomcorn,jackaroo,coordinately,skinfood,clootie,snakewood,barwood,freebooting,schoolday,zooks,pootle,orangewood,poisonwood,marooning,subcooled,yellowwood,footnoting,hullaballoo,oospores,prebook,ratoon,backwoodsman,doorsill,stoolie,tamperproof,trapshooting,glooming,drooly,doozer,wooer,oogonia,coordinative,shoofly,mooed,bloodmobile,loosie,broadloom,bloodred,doodah,burgoo,ingrooves,goodfella,gooseflesh,mootness,bucktoothed,goosefoot,goosander,rooked,potoo,behooved,hoosegow,studbook,woodlanders,kookiness,bloodies,rustproofing,broodiness,bloodworm,woodchopper,boogying,zebrawood,mooli,jigaboo,footsore,whoof,cookey,rooky,schoolie,stormproof,karroo,leathergoods,cooping,festooning,wandoo,matchwood,schoolmen,choosier,broodingly,stooling,strook,floozie,carpoolers,oose,unspooled,coocoo,sourwood,googlies,galoot,woodiness,abloom,swooshed,backwoodsmen,undercooking,hardihood,tabooed,coolish,cookshop,cooey,deschooling,woodenly,hoodman,coopering,fruitwood,goombay,santoor,blook,coomb,platooned,bucktooth,microgroove,shrooming,ootheca,poohing,looey,cahoot,crookedest,bankbook,moonwalked,doowop,protozoology,moodiest,moosewood,toothing,foodless,unloose,footbag,crookback,cartooned,doole,flapdoodle,oohed,honeymooner,goodmen,schoole,brooklet,sooting,brazilwood,brooming,bazoo,doomsaying,floorwalker,southernwood,milkwood,zoophytes,bloodletter,moonfish,zoospore,fireproofed,schnook,unmoor,coolibah,noodled,sooking,boohooing,smoothening,coolheaded,splashproof,pootling,oomycete,boomlet,loopholed,swooper,goosy,picaroon,shampooer
oology

play | Name a word with exactly three letters that has no A in it
the,for,you,not,but,his,one,out,who,her,get,she
new,how,now,our,its,him,see,two,did,too,off,why,got,use,old,own,end,big,put,lot,let,few,set,top,yet
men,job,try,yes,run,per,guy,win,hit,bit,due,low,buy,red,fun,six,non,son,cut,won,boy,hot,hey,mom,key,led,cup,oil,dog,met,bed,die,sir,ten,box,eye,ice,kid,sun,wow,gun,fit,pre,pro,sit,pop,lie,bus,tom,mid,bet,los,joe,nor,net,fly,fix,web,dry,lee,ill,sky,mix,ben,fox,leg,sub,bob,don,row,cry,joy,tip,wet,fed,fee,tie,rid,hip,egg,pet,gym,kit,odd,vol,mum,tho,ups,bro,hop,bid,bye,yep,pen,sin,log,cop,doc,rob,rep,sum,gen,eve,del,sec,toy,bow,jet,ton,pin,con,huh,pit,ted,rip,spy,pub,dig,ugh,sue,bin,ken,pic,bug,pie,lit,shy,ion,zoo,rod,pig,cow,owe,ski,lip,mud,rev,ios,sri,est,thy,hmm,fig,ore,les,hug,bee,hub,duo,bud,bio,ink,toe,inn,yup,cos,dip,dot,beg,nut,mob,fur,til,tin,gut,ego,gov,den,sen,gig,jin,rub,flu,hes,wit,ref,chi,col,ing,cox,lou,jun,gum,ins,boo,def,mod,gif,tel,opt,fog,vet,fry,cod,hon,cuz,rex,med,wee,owl,gem,woo,zip,mon,dug,rig,tub,rim,gel,dee,sox,doe,hut,ivy,bot,tee,dye,mic,lid,mel,sim,lin,ops,res,iso,hid,dom,dev,ooh,eds,cue,bum,rom,lib,nod,mil,yen,dis,ole,tow,rug,ish,pod,ned,bon,mug,eco,rot,fin,pos,sur,uni,sol,dos,reg,gin,heh,sip,eng,wed,elf,kin,wig,dub,nun,pup,gus,soy,gee,sis,dow,sic,doo,rec,dim
geo,tis,duh,mis,hum,rib,cis,umm,hog,tor,din,rue,vow,sup,hen,ons,bun,meg,phi,pun,icy,poo,dew,pep,nos,rye,tex,foe,tug,lex,moe,ser,wen,cub,peg,elk,hue,ufo,fir,che,ren,yum,sew,psi,pow,roe,mos,pol,vis,hoc,vin,bel,pew,goo,vid,boi,sly,meh,mop,err,eff,sow,hun,mir,hoo,div,ems,elm,ids,sos,bop,git,yin,vie,pip,obi,dui,bog,gon,bis,dod,dun,nil,lux,nip,cor,nye,fro,fil,soc,yeh,woe,roc,ode,bey,hex,jog,loo,veg,jug,coo,pst,dei,rem,lew,biz,dex,moi,orb,hoe,sod,oft,wis,hem,ifs,emo,urn,imp,eel,deb,vox,ire,erm,hye,ich,nom,eth,hui,tic,cot,rin,nee,gis,evo,som,ret,mor,pom,lei,ers,mol,tot,ono,zee,tod,moo,coz,oof,cid,lev,jus,ply,ere,ide,het,wiz,rei,mou,mig,pug,rut,coy,roo,mot,jig,fob,mow,ger,nit,lug,lis,luv,hoy,pry,tum,keg,bos,koi,ism,dey,nib,fer,emu,zig,qin,bod,kos,sus,ecu,gnu,ebb,cob,kip,sui,syn,vee,yew,luz,wot,ute,suk,pus,mus,mee,zed,bor,dup,mun,pox,ump,exo,orc,pes,tec,oop,tsk,cog,ohm,shh,mes,nix,mew,dud,ell,ged,lob,fey,ley,tes,tun,obe,fez,bib,ord,bok,cee,tut,sed,doh,hos,gio,miz,nth,cur,een,nie,ilk,mem,pho,bes,hoh,deg,fem,cit,hoi,dol,nis,bub,och,sop,lor,jee,nox,pur,sei,yom,yon,hep,jot,obs,wry,dit,sel,nys,gul,cig,vex,ure,els,nur,sou,tux,poi,ped,kyu,oxy,fen,neg,nim,jud,yip,ess
foy,rho,tet,reb,ree,cel,ewe,jib,sud,wok,mim,dor,tig,kor,neb,tui,wye,hob,uns,nus,hin,bur,mut,pix,vor,fes,mib,rok,bru,toc,cru,yow,sot,tye,pis,noh,sik,kon,lye,fet,emf,ene,yuk,dif,igg,eon,gob,lop,oot,noo,reo,vim,eek,moz,gor,rit,feu,fib,lox,dob,lod,jor,rez,ope,twp,nep,iff,loy,eke,nog,fie,moc,hew,pye,pir,pec,ors,lum,sov,fou,erg,gib,uts,sez,meu,tik,kop,hod,hic,sif,ket,oxo,wyn,foh,eft,nub,jut,ick,oye,nid,tid,ens,uke,myc,rif,fon,hie,oke,tix,tew,pud,sty,leu,gos,ods,dof,vig,wey,dop,oud,fop,oms,udo,seg,ruc,tog,zit,sog,oom,pul,cud,poh,sib,ohs,dso,nef,dib,ort,mog,lig,elt,zin,irk,cep,lep,eld,boh,ehs,moy,goe,riz,gox,gur,gid,lek,dux,cwm,ern,kis,erk,eme,oup,nek,fid,ose,bys,noy,ois,pel,obo,jeu,orf,soh,jol,kir,bez,kye,ked,fug,oes,ony,lud,fiz,ums,kow,ous,rud,oor,zzz,owt,oon,piu,sey,zep,oho,gue,puy,doy,gie,fud,ech,sug,iwi,brr,kif,wos,guv,efs,kep,hup,sny,soz,puh,wog,reh,hox,tup,plu,teg,yod,ulu,tef,fum,oos,wud,feh,yok,erf,mux,kob,wus,kef,rew,hyp,gip,khi,urb,zel,poz,yob,edh,peh,xis,wem,uds,ugs,yug,ghi,gup,jow,urd,pht,sye,ule,yus,umu,wex,voe,feg,lur,olm,keb,utu,wof,zek,kue,urp,upo,gub,zos,cly,ygo,oik,mho,ziz,oys,pyx,tyg,lym,zol,kex,eik,fub,suq,ewt,vly,qis,rhy,ouk,zex,zho,vum,dzo
zuz

play | Name a word with the letter Q that doesn't start with Q | storm
required,equipment,square,require,request,unique,squad,equal,frequently,equivalent,technique,acquired
subsequent,liquid,equally,frequency,sequence,requested,equity,equipped,frequent,requirement,equality,acquisition,inquiry,subsequently,earthquake,requiring,acquire,consequence,adequate,equation,liquor,sequel,consequently,squeeze,inequality
mosque,antique,critique,inadequate,inquiries,acquiring,requesting,conquer,conquest,frequencies,plaque,squirrel,squadron,conquered,torque,adequately,squash,aquatic,mosquito,exquisite,equilibrium,banquet,aquarium,acquaintance,uniquely,boutique,squeezed,acquainted,equip,picturesque,cheque,tequila,squat,marquis,liquidity,squid,disqualified,acquitted,antiquity,mosquitoes,aqua,headquartered,ubiquitous,enquiry,bouquet,etiquette,squared,sequencing,inquire,squeezing,opaque,equitable,enquiries,inquisition,turquoise,baroque,conquering,unequal,sequential,physique,squire,grotesque,liquidation,equator,antiquities,prerequisite,requisite,inequalities,equities,squirt,uniqueness,inquest,conqueror,dominique,equatorial,eloquent,oblique,equestrian,equate,unquestionably,prequel,frequented,unqualified,marquee,basque,equivalence,squarely,clique,aqueous,exchequer,tranquil,relinquish,delinquent,esquire,burlesque,equine,squeaky,antiquated,mannequin,requiem,unequivocally,aquaculture,masquerade,squishy,acquittal,consequential,consequent,bequeathed,equinox,tranquility,equipping,infrequently,mystique,squatting,infrequent,inquiring,squashed,relinquished,equated,inquisitive,inquirer,liquidated,equalizer,inquired,eloquently,cirque,disqualify,colloquial,sequestration,pique,aqueduct,delinquency,lacquer,exquisitely,liquefied,vanquished,unequivocal,enquire,squeak,equating,aquifer,squandered,sequentially,sequenced,masquerading,equaliser,harlequin,inquisitor,adequacy,bequest,enquirer,squish,eloquence,squeal,sequoia,equalled,liqueur,liquidate,squint,inadequacy,unrequited,squirm,squirting,tranquillity,squander,piqued,squealing,mesquite,iniquity,croquet,obliquely,communique,marquise,racquet,foursquare,barbeque,colloquially,squalor,equalization,requisition,sasquatch,squaw,squall,critiquing,squirming,equivalency,squinting,ubiquity,equaled,sequestered,squamous,chautauqua,relinquishing,inequities,squeamish,squaring,unquestionable,masque,vanquish,inadequately,critiqued,squalid,squabble,marque,squeaking,squabbling,inequity,sequencer,burqa,acquit,disqualifying,equalize,inadequacies,roque,cinque,squealed,sequin,equalised,squatter,equalling,unquestioned,squished,sequester,bosque,colloquium,tourniquet,headquarter
clinique,liquidator,chequered,requisitioned,squatted,acquaint,aquamarine,niqab,jacquard,disquiet,equalized,squandering,equaling,acquiesce,liquorice,enquired,liquidating,aquaria,bequeath,acquiescence,frequenting,parquet,squirted,equidistant,soliloquy,ventriloquist,bisque,squeaked,equivalently,racquetball,politique,risque,macaque,misquoted,acquiesced,enquiring,liquefaction,squawk,squier,equitably,equanimity,lacquered,brusque,equivocal,squashing,antiquaries,antiquary,equilateral,squelch,grotesquely,disquieting,tranquilizer,acquirer,equalizing,squawking,equilibria,sequitur,arabesque,sequined,disqualifies,iniquities,equalise,unquenchable,banqueting,inequitable,equalities,reliquary,squib,unquestioning,ubiquitin,unequally,applique,daiquiri,equivocation,squashes,squishing,illiquid,squeaker,requester,overqualified,squinted,fiqh,squiggly,piquant,conquistador,unequalled,equalising,squirmed,squeegee,unquote,equalisation,liquefy,unequaled,acquisitive,veronique,statuesque,coquette,equipe,barque,liquified,obsequious,toque,palanquin,equinoxes,sobriquet,loquacious,discotheque,piquet,disequilibrium,reacquainted,picaresque,unconquered,squiggle,unquiet,squinty,chloroquine,delinquencies,reconquest,marquetry,unconquerable,vanquishing,relinquishes,reacquired,sequestering,plastique,coquettish,waqf,iniquitous,colloquialism,inquisitorial,misquote,sequelae,ventriloquism,taqueria,hydroquinone,ubiquitously,lalique,talaq,cacique,reacquire,squab,pratique,chequebook,squishes,squelching,squeezy,aliquot,monocoque,bequeathing,reconquer,vaquero,equilibration,briquette,subsequence,colloquy,conquistadores,milquetoast,relinquishment,soliloquies,aquatint,sequent,acquiescing,comique,squeezer,squalene,requisitioning,squelched,squarish,squirter,equerry,equitation,kumquat,misquoting,unequipped,unquantifiable,squirrelly,antiquing,squally,equipoise,acquitting,becquerel,torqued,squirmy,coquille,requestor,squirreled,nonequilibrium,unacquainted,obliquity,equivalencies,perquisite,banquette,reacquaint,acquainting,squidgy,tranquilized,brusquely,antiqued,squatty,pipsqueak,cinematheque,liquify,reconquered,anthraquinone,mefloquine,masqueraded,inquisitively,colloquia,croquette,squirrely,remarque,requite,carnivalesque,ubiquitination,acquis,colloque,squeamishness,cinquecento,maquette,equivocate,aquiline,aquavit,equipage,ubiquinone,liquefies,squawked,acquirement,liquefying,coquina,tranquilliser,illiquidity,aquae,grandiloquent,aqualung,paraquat,lacquerware,squealer,requited,reliquaries,interquartile,tranquilizing
filioque,equisetum,acquiescent,casque,jonquil,netiquette,piquancy,squalling,picturesquely,squamosal,infrequency,disquisition,chequer,equable,frequenter,pulque,cliquey,underqualified,sequinned,vanquisher,roquette,conquerer,odalisque,unquoted,squaddie,equites,squashy,equilibrated,tranquilize,squabbled,usque,coequal,aquarist,squarer,ubique,aquarelle,picquet,equivocating,coquet,chequing,liquored,loquat,opaqueness,obsequies,coquetry,torquing,disquieted,benzoquinone,squirreling,squelchy,equilibrate,petanque,grecque,requital,radiopaque,arquebus,equipotential,squidge,equant,propinquity,parquetry,requiescat,cinquefoil,claque,sesquiterpene,appliqued,cybersquatting,piquing,manque,coquettishly,desquamation,aquaplaning,tuque,subequal,vanquishes,catafalque,prequalified,soubriquet,squareness,obsequiously,squeezable,loquitur,briquet,equinoctial,equational,antiquark,sequestrated,squiffy,subaqueous,equivocated,obsequiousness,harlequinade,chinquapin,maquiladora,suq,faqir,aquilegia,inquietude,seaquarium,exquisiteness,equestrianism,tranquilly,cliquish,bosquet,aquaporin,barbequed,equivocally,tranquiliser,liquidambar,blanquette,unquantified,reconquering,primaquine,squelches,rorqual,requin,reliques,liquifying,squill,reacquisition,acequia,opaquely,semiaquatic,henequen,reacquiring,yanqui,roquet,squired,grotesquerie,esquisse,triquetra,squinch,lacquering,obloquy,equidistance,calque,aquanaut,sasquatches,sequela,deliquescent,requalify,squishiest,grandiloquence,reacquainting,brusqueness,unfrequented,maquillage,tequilla,caique,misquotation,grotesqueness,siliqua,humoresque,hindquarter,arquebuses,marquesses,marquisate,acquirable,disqualifier,equatorially,squiz,equiangular,sesquipedalian,unvanquished,reliquiae,equid,masquerader,chequerboard,nonaqueous,plaquette,semiquaver,squilla,subaquatic,equatorward,piquillo,tranquillizer,squishier,squiring,coquito,masquers,plastoquinone,moresque,menaquinone,unquenched,jacquerie,multifrequency,aquaplaned,lansquenet,croquis,colloquies,arquebusiers,squishiness,maqui,squirrelled,frequentative,equidistantly,liquidus,unqualifiedly,equerries,mousquetaires,forequarters,perique,barbequing,craquelure,bezique,equiprobable,squark,enqueue,tranquillised,briquetting,moquette,aquacade,youthquake,disquietude,unrequired,guqin,aquiver,servqual,burlesqued,equestrienne,metasequoia,equanimous,inquisitional,loquacity,squarehead,barquentine,inquiringly,liquifies,equipotent,exequatur,requote,acquittance,squama,requalified,ubiquitousness,equably,nonsequential,biquadratic,aquaplane,triquetrum
tranq

play | Name a word that contains a Z
size,amazing,crazy,realize,magazine,zone,zero,realized,prize,brazil,amazon,recognized
recognize,pizza,citizen,dozen,frozen,jazz,sized,lazy,bronze,apologize,zoo,authorized,freeze,citizenship,horizon,specialized,buzz,freezing,seized,bizarre,criticized,hazard,realizing,puzzle,zombie
squeeze,wizard,amazed,plaza,horizontal,cuz,zip,breeze,utilized,zoom,enzyme,quiz,minimize,seize,recognizing,utilize,seizure,realization,razor,emphasized,hazardous,gaze,quartz,blaze,emphasize,freezer,booze,fuzzy,maze,zinc,buzzing,amazingly,cozy,utilizing,criticize,apologized,lizard,gazette,criticizing,blitz,zack,hazel,blizzard,squeezed,civilized,zoning,influenza,utilization,grazing,blazing,centralized,stabilize,baptized,jeez,paralyzed,frenzy,customized,generalized,dizzy,fertilizer,fritz,haze,ozone,froze,zodiac,oversized,localized,optimized,zebra,buzzer,dazzling,geez,waltz,authorize,squeezing,sizable,bazaar,apologizing,emphasizing,subsidized,byzantine,summarized,azure,craze,maize,lizzie,prized,randomized,capitalize,glazed,optimize,rendezvous,seizing,stabilized,muzzle,finalized,prioritize,categorized,polarized,zipper,zeppelin,glaze,zeal,legalized,puzzled,specialize,grizzly,normalized,biz,customize,blazer,visualize,minimizing,legalize,nozzle,synthesized,ritz,summarize,sizeable,memorize,publicized,gazing,paparazzi,sizing,grizzlies,zoology,amaze,zest,zulu,sneeze,mobilize,craziest,laziness,tarzan,traumatized,piazza,capitalized,zee,socialize,zoned,mobilized,zenith,coz,drizzle,crazed,hazy,sizzling,puzzling,wiz,dazed,neutralize,authorizing,stabilizing,motorized,breezy,dizziness,brazen,mozzarella,forza,craziness,jeopardize,za,crazier,zeta,penalized,memorized,eczema,fuzz,hertz,stylized,energized,sympathize,yakuza,minimized,azalea,zig,bonanza,quizzes,victimized,symbolize,pressurized,zoological,modernize,luz,ionization,showbiz,galvanized,buzzed,sneezing,dazzle,graze,zed,optimizing,stanza,glazing,jazzy,legalizing,normalize,amazement,czar,materialize,moisturizer,zealous,palazzo,agonizing,colonized,lutz,pretzel,fizz,snooze,popularized,mobilizing,socializing,equalizer,modernized,fez,mesmerizing,zap,chimpanzee,zucchini,chez,naturalized,polarizing,synthesize,idealized,shazam,stabilizer,scrutinized,subsidize,ablaze,panzer,citizenry,miz,jacuzzi,mechanized,fertilized,categorize,faze,digitized,generalize,zooming,zo,soyuz,finalize,gauze,hamza,zine,grazed,mirza,daze,ebenezer,rationalize,zaire,downsizing,sterilized,oozing,bulldozer,oxidized,prioritized,gazelle,blazed,mitzvah,socialized,topaz,wheezing,vandalized,summarizing,revitalize,kamikaze,pizzeria,publicize,geezer,razer,appetizer,neutralized,zephyr,hazing,symbolized,benzene,zoomed,formalized,privatized,gazed,buzzard,hazmat,zigzag,cognizant,frenzied,fantasize,fizzy,politicized,theorized,terrorizing,ozzie,synthesizer,mezzanine,memorizing,terrorized,monetize,gonzo,destabilize,lazar,sizzle,hypnotized,visualized,crazies,dazzled,bezel,ooze,terrorize,normalizing,familiarize,razed,zag,frieze,zing,modernizing,jezebel,hazelnut,patronizing,colonize,haphazard,enzymatic,ionizing,chorizo,zeitgeist,radicalized,amazonian,mesmerized,capsized,energize,empathize,scrutinize,unionized,legitimize,zorro,visualizing,zipped,wizardry,penalize,zonal,catalyzed,hafiz,zeroes,trailblazer,standardize,patronize,stigmatized,euthanized,gazebo,tantalizing,finalizing,synchronize,kibbutz,sanitizer,overzealous,subsidizing,emblazoned,personalize,lazily,ghazi,seltzer,paleozoic,baptize,plagiarized,sneezed,militarized,prez,oversize,zapata,mesozoic,immobilized,dizzying,moz,harmonize,zany,biohazard,urbanized,revitalized,fossilized,glitz,paralyzing,bizarrely,vaporized,paralyze,symbolizing,downsize,jeopardized,snazzy,doze,bronzer,rez,warzone,zillion,unrealized,bazooka,theorizing,zona,harmonized,ionized,zipping,annualized,bozo,fantasizing,itemized,ostracized,sterilize,diazepam,bizarro,womanizer,buzzword,gizmo,demonize,uncivilized,fertilize,metabolized,weaponized,vizier,zander,frizzy,colonizing,mezzo,zircon,oxidizing,energizing,dozing,harmonizing,appetizing,undersized,serialized,sympathizer,dramatized,antagonize,zooey,balthazar,magnetized,criminalize,customizing,downsized,sez,bazar,equalize,sanitized,crozier,blitzer,globalized,embezzled,boozer,grizzled,blitzkrieg,unzipped,antifreeze,bronzed,unzip,nonzero,privatize,nizam,idolized,dozier,midsize,glazer,publicizing,theorize,haphazardly,spitz,internalize,hypnotize,brazenly,zaman,brazier,zirconia,dozed,localize,raze,catalyze,canonized,boozy,zippy,vaporizer,embezzling,demonizing,zoologist,zealot,azimuth,moisturize,pulverized,caramelized,hypothesize,endzone,fizzle,equalized,frazzled,pasteurized,stargazing,demonized,fizzled,zeroed,guzzling,legitimized,crazily,howitzer,immunized,idolize,unfazed,doozy,laziest,fantasized,resize,formalize,vaporize,huzzah,zilch,monopolize,notarized,waltzing,spritz,popularize,marzipan,patronized,unionize,brutalized,metabolize,buzzy,zebrafish,incentivize,sympathized,zippo,strategize,gazillion,humanize,initialize,zirconium,quartzite,zapped,bamboozled,zookeeper,initialized,gazetteer,cenozoic,zoot,bulldozed,buzzes,centralize,lazier,sanitize,epitomized,zesty,coenzyme,zooplankton,fuze,zealously,rezoning,zit,spaz,frizz,wheeze,waltzes,rhizome,woozy,outsized,lazuli,atomizer,westernized,zinger,snoozing,sensitized,jazzed,penalizing,yuzu,humanized,energizer,privatizing,schnitzel,marginalize,gizzard,zin,dozer,hydrolyzed,razzle,glitzy,blitzed,galvanizing,oxidize,fertilizing,razorback,zilla,moisturized,vandalizing,monopolized,humanizing,zygote,crystallize,kazoo
immobilize,quizzing,digitizing,riz,gazetted,boozing,subzero,italicized,memorialize,banzai,ersatz,partizan,benzoyl,oozed,monetizing,baptizing,colorized,capsize,zakat,agonized,zeroing,drizzled,bulldoze,equalizing,chutzpah,quizzed,itemize,galvanize,mineralized,lozenge,drizzling,racialized,romanticize,feminized,amortized,protozoa,liberalized,sterilizing,abuzz,dramatize,mestizo,digitizer,bedazzled,nationalize,izzard,fanzine,digitize,stargazer,pizzazz,mycorrhizal,krantz,wazir,quantized,razing,tizzy,evangelize,anodized,optimizer,swizz,schnauzer,sanitizing,monetized,scandalized,putz,oxidizer,glazier,fazed,rubberized,lorazepam,caz,hydrazine,zapping,benzoate,zoster,cognizance,nuzzle,hypnotizing,polarize,politicize,bez,verbalize,victimize,hybridized,ditzy,breezed,terrazzo,womanizing,fiz,ritzy,vaporizing,stigmatize,megahertz,antagonized,blitzing,resized,ghazal,zzz,muzzled,puzzler,calzone,matzo,dehumanized,schmaltz,zoonotic,sizzler,benzyl,euthanize,necrotizing,waltzed,mezcal,piezo,terahertz,ritualized,resizing,zea,ziff,gazpacho,unfreeze,zapper,azo,puzzlement,burglarized,vandalize,accessorize,kranz,zeolite,localizing,zep,kazi,quizzical,actualized,scherzo,lazing,senza,zinfandel,netizen,guzzle,drizzly,laze,bamboozle,rozelle,gauzy,colonizer,weaponize,assize,unfrozen,brazing,ziplock,denizen,bulldozing,zinke,fluidized,supersize,liberalize,fizzing,dehumanize,riza,secularized,satirizing,demobilized,agonize,nuzzling,razz,idolizing,alcazar,wheezy,vocalizing,democratize,czarist,zippered,virtualized,atomized,kudzu,pulverize,civilizing,formalizing,klutz,grazer,izvestia,catalyzing,capsizing,paparazzo,zigzagging,hamzah,satirized,dramatizing,wizened,romanized,protozoan,plagiarize,bazillion,trivialize,traumatize,zolpidem,cannibalize,klezmer,overgrazing,clonazepam,soz,radicalize,idealize,kameez,suzerainty,polarizer,cadenza,zygomatic,satirize,unzipping,grosz,carbonized,reauthorize,vulcanized,kaizen,zaibatsu,sensitize,pressurize,azide,deputized,supersized,civilize,anglicized,cozying,vocalize,hazed,actualize,immunize,immortalize,manzanita,zloty,outsize,zouk,agonizingly,blitzes,friz,zodiacal,epitomize,regularized,randomizer,mizzen,eulogized,ziggurat,lazo,cauterize,fuzziness,nyanza,pulverizing,naturalize,zari,victimizing,spetsnaz,zein,proselytize,globalizing,chintz,enzymology,cozier,schmoozing,zinnia,pizzicato,cyclization,metastasize,guzzler,quetzal,embezzle,intermezzo,zither,dazzlingly,vocalized,midsized,nebulizer,bronzing,blazon,furze,economize,brutalize,muzzy,izzat,dazzler,rezoned,atrazine,mazing,clozapine,ziti,brutalizing,unglazed,zydeco,dozy,polymerized,visualizer,azan,bizzy,zante,zealotry,breezing,sensitizing,isoniazid,zazen,zombified,luzern,zowie,benzoic,zel,mesmerize,schmooze,poz,gazer,grazier,garbanzo,deionized,mazer,hazan,nuzzled,anonymized,ouzo,trivialized,cauterized,quinze,gigahertz,kilohertz,atomization,azurite,izard,sizer,squeezy,vuvuzela,realizable,cerveza,zonda,saz,signalized,rhizosphere,unionizing,iodized,ionize,tzatziki,trazodone,gyoza,sterilizer,fizzling,federalized,sizzled,demonetized,coziness,neutralizer,idealizing,linearized,credenza,swizzle,luteinizing,verbalized,matzah,zagging,frizzle,randomize,kreuzer,magnetizing,breezeway,plasticizer,tanzanite,digitalized,kreutzer,lyophilized,warez,anodizing,squeezer,zeroth,securitized,systematize,vizsla,hybridize,brazed,lobotomized,weaponizing,imidazole,suzerain,empathizing,hydrolyze,sazerac,tweezer,zocalo,quizzically,aerosolized,unbaptized,mezzotint,lysozyme,kolkhoz,stylization,magnetize,spritzer,kibbutzim,mazy,muezzin,fizzes,rezone,canonize,mozzie,tzar,pizazz,capiz,brize,razzmatazz,braze,zingy,glamorized,militarize,zamindar,mazurka,benzoin,lazaretto,latinized,baize,pulverizer,yokozuna,muzzling,cruzeiro,desensitize,affluenza,spazzing,amortize,zindabad,regularize,glamorize,samizdat,kwanza,czarina,scuzzy,boozed,itemization,immunizing,lionized,itemizing,cozies,acclimatize,ostracize,surprize,actualizing,metallized,cognizable,verbalizing,grizzle,zebu,serialize,externalize,sneezy,prizewinner,zonked,zigzagged,mizen,zillah,oozy,chintzy,mozo,feminizing,adze,hybridizing,frenzies,deglaze,hospitalize,tantalize,spazz,orzo,zila,fraternize,ditz,parasitized,glamorizing,moze,monozygotic,refreeze,manzanilla,gazoo,interzone,kuzu,zoonoses,sitz,empathized,zoon,guzzled,mycorrhizae,blazoned,anesthetize,jazzman,schmaltzy,zagged,zerk,zamindari,solemnized,caramelize,prizing,canzone,fuzzier,euthanizing,urbanizing,bronzy,cozied,fuzzed,anastrozole,belshazzar,webzine,adz,depolarized,zombi,mozz,meze,vizard,evangelized,mzee,frizzled,zygon,underglaze,entrez,hydroxyzine,crystalized,wheezed,aluminized,benzocaine,channelized,blaize,diazo,diltiazem,embezzler,randomizing,synergize,plasticized,naze,crazing,unfreezing,fuzzing,localizer,temazepam,minimizer,keratinized,ponzu,buzzcut,zoetrope,zek,zarzuela,eulogize,solemnize,metazoan,triazole,delocalized,amortizing,fazenda,muzz,polymerize,bitesize,zonation,cauterizing,eulogizing,borzoi,totalizing,snoozer,snoozed,demobilize,oxidization,donepezil,quatorze,palazzi,subzone,azolla,bezoar,scandalize,sleezy,zoophilia,micronized,zoa,alphabetize,serializing,mizz,customizer,mezuzah,surprized,globalize,tweeze,spritzing,breezily,deputize,thiazide,tenderize,merchandize,pluralized,volumizing,plotz,pozole,zidovudine,italicize,mezze,bedazzle,coziest,zygotic,sclerotized,burglarize,zounds,bryozoan,hydrolyzing,decolonize,tweezing,economizing,noncitizen,solubilized,zenaida,dialyzed,brazenness,mechanize,mezz,deodorizer,zoomorphic,pizzle,bouzouki,oyez,harmonizer,epizootic,bamboozling,beezer,ruggedized,popularizer,tranquilize,vectorized,frazzle,alizarin,mycorrhiza,blazingly,rhizobium,recognizer,zenana,upsize,chiz,immobilizer,vitalizing
mestiza,quizmaster,haziness,colorize,benzine,zonk,tazza,advertizing,parasitize,ziz,tenderizer,nasalized,zill,rebozo,anonymize,sarrazin,winterized,zinging,miniaturize,quantize,gazal,devitalized,ostracizing,deodorizing,cloze,piperazine,fizzed,federalize,ozeki,sleaziest,stargaze,atomize,klutzy,vitalize,zemstvo,recolonize,bedazzling,atomizing,balkanized,chazan,virtualize,zappy,matzoh,mazarine,strategized,sensitizer,tantalized,feminize,azuki,doozie,vitalized,zax,undersize,trez,anonymizing,ribozyme,jazzing,germanized,epitomizing,unitized,scuzz,tyrannize,depolarize,cozen,bortz,crozer,darzi,danazol,palletized,aggrandize,rhizomatous,blintzes,zorbing,abrazo,ionizer,howzat,winterize,pasteurize,futz,sermonizing,fraternized,lionize,rhizobia,futzing,spaetzle,schmalz,zinged,zol,notarize,tristeza,carburizing,crystalize,zealousness,tenderizing,dizzyingly,zambo,cognize,tenderized,pelletizing,lateralized,razzing,canonizing,zaniness,gelatinized,computerize,dizygotic,spazzed,economizer,sporozoites,idolization,secularize,hazily,deputizing,subfreezing,prizefight,isozyme,apostatize,mzungu,razorfish,ouzel,refreezing,matza,arabization,unpolarized,adzuki,unfroze,amazonite,lazybones,stylize,zillionaire,apostatized,nebulized,fezzes,parallelize,assez,zoonosis,squeezable,rhizotomy,zeze,victimizer,monzonite,rhizopus,bejeezus,vulcanizing,quantizer,zingano,merozoites,metazoa,pluralize,westernize,ozonation,strelitz,teazle,mercerized,wurzel,benzin,volatilized,wizardly,schnoz,deodorized,pressurizer,advertized,upsized,spritzed,diazonium,zingiber,izvestiya,jazzier,palatalized,hydralazine,fossilize,normalizer,snoozy,jazzmen,bizarreness,waltzer,azeotrope,modularized,decolonized,zoophile,mineralize,azulejos,concretized,tzaddik,reenergized,protozoal,nitrazepam,lionizing,meclizine,tetrazzini,bonza,rhizoids,azon,scherzando,slivovitz,medicalized,metalized,enzootic,hydrozoa,zanamivir,pathologize,unutilized,automatized,rhizoctonia,zoner,lespedeza,azeotropic,zoysia,rebaptized,tizz,zoisite,upsizing,gadzooks,paralyzer,pozzolanic,diazinon,cyclized,wheezer,canzoni,buzkashi,mizuna,cozily,azole,bilharzia,deepfreeze,quantizing,ghettoized,temporizing,triazine,recolonized,holoenzyme,zouave,sozzled,colorizing,reenergize,sozin,cooze,patzer,zori,zineb,systemized,azione,valorized,solarized,twizzle,gazump,solubilize,routinized,kunzite,zymogen,urbanize,overgrazed,baraza,emblazon,chametz,valorize,phiz,zigged,spritzes,deodorize,polarizable,anodization,wurtzite,lazed,genizah,circularize,lobotomize,texturizing,isoenzyme,blazar,sleazier,marbleized,tyrannized,zooid,dizzily,refrozen,tartrazine,hazarding,infantilize,zupan,cruzado,albizia,bowdlerized,carburized,gemfibrozil,relativized,adrenalized,advertize,arabized,zanies,interzonal,nominalized,tzitzit,synonymized,hazarded,altezza,mythologize,mediatized,azoth,deoxidized,cryptozoic,azerty,zigging,isomerized,howzit,chernozem,bonze,tweezed,oxazepam,baptizer,razorbill,spazzes,zygomorphic,modernizer,kibitz,zelkova,overglaze,zaftig,razzed,kolkhozes,puzzlingly,winterizing,aggrandized,exorcize,benzylic,prizeman,frizzed,thiazole,bezants,derivatized,hazier,zanier,zeugma,tetrazolium,azygos,catechizing,forze,strelitzia,ionizable,dimerize,huzoor,elasticized,schmoozed,catechized,zillionth,wootz,azido,zymosan,temporized,schwartze,palletizing,synergized,quizzer,pizzaz,decarbonize,canzona,benzidine,sneezer,frazil,coryza,jalfrezi,zamia,squiz,rasterized,relativize,mizzy,frize,demonetize,damozel,mizzle,mizzenmast,kibitzing,zonally,spaza,pirozhki,zircaloy,reemphasize,exorcized,dazing,aromatized,zebrina,zeolitic,mobilizer,balkanize,hoatzin,novelized,concretize,syncretized,gohonzon,zooks,zester,centralizer,economized,pluralizing,laicized,digitalize,vizir,zwanziger,bonzer,frizer,demagnetize,cognized,romanza,frenziedly,dolomitized,brazer,croze,azote,securitize,stylizing,temporize,doozer,etherized,factorized,freezable,zingaro,robotized,dazedly,zenithal,rhapsodize,pozzolana,stanze,stanzaic,jazy,decolorized,catalyzer,carbonizing,sovkhoz,rozzers,texturized,vectorize,cabezon,trophozoite,buzziest,terrorizer,vizor,mezzaluna,zygoma,zingara,graphitized,zanza,eczematous,catechize,zabaglione,fizzer,zaffar,anodize,romanize,grazioso,mazuma,izar,weltschmerz,anglicize,gizz,zuz,prezzie,hydrazide,sizar,blintz,chalazion,dialyzer,downsizers,metallizing,snazzier,pelletized,italicizing,zebrawood,platinized,sforzando,zanella,botanizing,valorizing,surprizing,hazer,summarizer,zeppole,alkalizing,volatilize,deglazing,mazey,pyrazole,fuzed,carbonize,motza,romanizing,breezier,masculinize,ebonized,sleaziness,czardas,fuzing,daidzein,leeze,totalize,pentazocine,lazzaroni,zex,dimerized,floozie,jazzers,allegorized,zho,rebbetzin,supersizing,factorize,creolized,vulcanize,pearlized,bezique,ungrazed,carbazole,gazumping,totalizator,azobenzene,finalizer,rhapsodized,altazimuth,solemnizing,fuzzily,benzal,rightsizing,villainized,razee,bize,lutzes,anatomize,laicization,podzol,schematized,hizen,gazumped,tzigane,rezero,anatomized,macadamized,azotemia,antiseizure,deutzia,azotobacter,razored,lexicalized,yutz,mechanizing,mazed,dizzied,defreeze,schmelz,azoic,germanize,symmetrized,jazzbo,topazes,channelize,mazeltov,tyrannizing,frizzing,colza,divinized,zanthoxylum,weatherize,fuzziest,podzolic,hazardously,ozonized,grizzling,razzia,catheterize,benzol,razzamatazz,zoic,electrolyze,extemporize,sacralized,linearize,zorilla,gazetting,pozzolan,lazaret,zyme,benzil,ozonolysis,lazies,brazilwood,synthetized,lazzo,calabaza,lazarette,heparinized,volumizer,zanja,bazoo,zwieback,mirandized,kibitzer,synergizing,villainize,eternalize,quetzales,zoophytes,signalize,cyclizine,bronzite,womanize,isomerize,muzhik,dialyzing,systemizing,zoospore,quartzitic,deoxidizing,oxidizable,intermezzi,hybridizer,coze,epazote,notarizing,heeze,carbimazole,zite,unimmunized,benzofuran,dzo,breeziness,zati,italianized,zettabyte,zwitterion,sadza,autolyzed
syzygy

play | Name a word that ends in -tion
information,question,education,action,position,production,attention,situation,election,addition,station,population
association,section,construction,collection,administration,direction,operation,nation,location,condition,application,protection,solution,generation,foundation,edition,option,function,connection,investigation,conversation,mention,description,reaction,communication
distribution,selection,combination,corporation,motion,resolution,definition,opposition,transportation,constitution,creation,revolution,legislation,portion,introduction,convention,tradition,formation,reputation,recognition,immigration,transition,publication,fiction,explanation,evolution,promotion,inspiration,institution,vacation,reduction,translation,regulation,exhibition,destruction,exception,consumption,corruption,representation,contribution,infection,conservation,compensation,intention,composition,preparation,registration,innovation,presentation,discrimination,relation,implementation,cooperation,celebration,execution,interaction,consideration,collaboration,prevention,radiation,auction,concentration,examination,federation,acquisition,intervention,destination,abortion,coalition,reception,suggestion,interpretation,motivation,imagination,completion,integration,transaction,evaluation,transformation,occupation,pollution,emotion,exploration,classification,animation,perception,identification,aviation,reflection,notion,adoption,satisfaction,determination,installation,medication,violation,conviction,migration,instruction,duration,inflation,addiction,inspection,invitation,separation,observation,appreciation,restoration,attraction,proportion,declaration,nutrition,jurisdiction,distinction,recommendation,rotation,variation,confirmation,graduation,nomination,obligation,assumption,accommodation,prosecution,demonstration,indication,detection,subscription,orientation,invention,recreation,navigation,consultation,equation,resignation,isolation,adaptation,civilization,preservation,donation,prescription,speculation,expectation,rehabilitation,expedition,injection,perfection,configuration,certification,frustration,caution,tuition,dedication,fraction,prediction,revelation,reconstruction,circulation,detention,salvation,correction,documentation,reservation,meditation,simulation,junction,conjunction,litigation,elimination,delegation,affection,notification,ambition,liberation,ammunition,rejection,elevation,sensation,discretion,coordination,intersection,qualification,correlation,proposition,compilation,manipulation,exploitation,justification,activation,redemption,congregation,citation,decoration,assassination,retention,taxation,extraction,automation,faction,projection,probation,reproduction,traction,negotiation,distraction,modification,vegetation,prohibition,objection,audition,calculation,cancellation,extinction,designation,resurrection,restriction,valuation,specification,conception,evacuation,authorization,allocation,renovation,inflammation,acceleration,termination,devotion,contention,plantation,reconciliation,temptation,persecution,caption,realization,confrontation,prostitution,arbitration,consolidation,friction,disruption,continuation,induction,relaxation,limitation,verification,contamination,stimulation,domination,dissertation,irrigation,validation,ignition,insulation,absorption,optimization,congestion,inception,deception,exemption,mutation,precipitation,cultivation,affiliation,assertion,demolition,proliferation,regeneration,dissolution,accusation,degradation,segregation,ventilation,exposition,accumulation,vaccination,vibration,admiration,sanitation,combustion,inauguration,relocation,deportation,encryption,interrogation,implication,desperation,retaliation,distortion,obstruction,hesitation,humiliation,transcription,accreditation,consolation,inscription,clarification,intuition,characterization,reformation,starvation,initiation,condemnation,eruption,dysfunction,deposition,mediation,quotation,abolition,utilization,allegation,exhaustion,differentiation,disposition,fabrication,formulation,expiration,fascination,experimentation,notation,imitation,moderation,deduction,instrumentation,contraction,globalization,excavation,estimation,mitigation,confederation,depiction,coronation,contradiction,lotion,rendition,proclamation,deprivation,abduction,relegation,sanction,manifestation,interception,deterioration,replication,incarnation,annexation,irritation,substitution,eviction,ordination,precaution,legalization,incorporation,deviation,inhibition,intimidation,oxidation,iteration,appropriation,retribution,defamation,saturation,depreciation,constellation,inclination,civilisation,unification,attribution,interruption,colonization,insertion,suction,modernization,incarceration,inquisition,authentication,computation,illumination,calibration,propagation,cognition,devastation,visitation,alteration,visualization,narration,escalation,dissatisfaction,approximation,potion,reelection,dehydration,bastion,digestion,denomination,filtration,complication,stabilization,fermentation,exaggeration,abstraction,aspiration,specialization,punctuation,purification,commemoration,modulation,malfunction,ovation,extortion,recollection,extradition,localization,privatization,sophistication,misinformation,redistribution,fixation,gratification,mobilization,remuneration,liquidation,multiplication,polarization,culmination,dissemination,decomposition,contraception,nonfiction,customization,emigration,cessation,aggregation,subsection,affirmation,malnutrition,infiltration,fragmentation,segmentation,transplantation,deletion,seduction,fruition,presumption,misconception,convection,annihilation,diversification,deflection,generalization,vocation,deforestation,realisation,stagnation,imposition,provocation,agitation,assimilation,restitution,hydration,refrigeration,insurrection,ration,infestation,mutilation,deregulation,solicitation,duplication,attrition,alienation,telecommunication,deformation,incubation,contemplation,reincarnation,abbreviation,depletion,reclamation,ratification,extermination,inaction,commotion,abomination,flotation,altercation,capitalization,amplification,eradication,condensation,degeneration,intoxication,inhalation,constipation,affliction,disqualification,synchronization,secretion,adoration,privatisation,sterilization,improvisation,causation,articulation,irradiation,resumption,reunification,exclamation,standardization,hospitalization,amalgamation,evaporation,indignation,ejection,industrialization,dilution,devolution,detonation,deliberation,cremation,repatriation,diffraction,respiration,augmentation,importation,fertilization,derivation,sedition,emulation,urbanization,workstation,gentrification,remediation,authorisation,ionization,desolation,excitation,disintegration,socialization,amputation,immunization,superannuation,hibernation,coloration,distillation,dissection,implantation,electrification,gestation,commendation,phosphorylation,confiscation,normalization,conscription,ingestion,maturation,simplification,conduction,habitation,ovulation,pollination,introspection,misrepresentation,commercialization,aberration,amortization,recombination,modernisation,lubrication,procrastination,juxtaposition,disinformation,oscillation,globalisation,sedation,supplementation,connotation,vindication,substation,deflation,magnification,sequestration,revocation,resuscitation,facilitation,summation,stipulation,subtraction,devaluation,defection,invocation,infatuation,infraction,predation,recitation,capitulation,exertion,indoctrination,annotation,convocation,divination,fluctuation,naturalization,hallucination,adsorption,revitalization,inflection,retraction,dilation,consecration,locomotion,veneration,decentralization,preoccupation,dislocation,impersonation,pigmentation,apparition,deconstruction,dispensation,absolution,polymerization,interpolation,conformation,desertion,quantification,liberalization,intonation,lactation,dissociation,negation,indigestion,infarction,fortification,volition,interconnection,victimization,elaboration,fibrillation,predisposition,contraption,hybridization,personification,categorization,discoloration,attenuation,imperfection,consternation
concoction,dissipation,intensification,abdication,germination,suffocation,syndication,rejuvenation,subduction,desalination,cation,resection,demarcation,decontamination,accretion,castration,overreaction,ablation,refraction,insemination,ornamentation,democratization,aggravation,desegregation,strangulation,appellation,stratification,adjudication,utilisation,teleportation,inactivation,orchestration,procreation,conjugation,conciliation,desecration,flirtation,domestication,congratulation,monetization,optimisation,deceleration,adaption,tribulation,mobilisation,acidification,subjugation,urination,trepidation,translocation,colonisation,diction,origination,rationalization,fornication,reposition,nationalization,reintroduction,dictation,overpopulation,miscommunication,corroboration,elation,carnation,excommunication,demotion,transduction,stabilisation,disorientation,centralization,equalization,triangulation,requisition,coagulation,perspiration,liberalisation,misinterpretation,gravitation,contravention,excretion,cohabitation,disinfection,perturbation,insubordination,nationalisation,sedimentation,disconnection,urbanisation,inoculation,asphyxiation,premonition,marginalization,argumentation,matriculation,reconsideration,instigation,glorification,indentation,radicalization,reparation,elongation,permutation,crystallization,reinvention,objectification,expropriation,recuperation,exasperation,renunciation,liposuction,ideation,supposition,alleviation,renegotiation,laceration,curation,discontinuation,reintegration,decapitation,speciation,precondition,preposition,contrition,refutation,encapsulation,deactivation,attestation,misdirection,denunciation,collation,indiscretion,miscalculation,oration,legation,misappropriation,subordination,adulation,unionization,enumeration,superposition,decriminalization,memorization,transfiguration,evocation,detoxification,electrocution,prioritization,specialisation,exhortation,redirection,decryption,minimization,conflagration,militarization,pacification,constriction,nullification,personalization,hyperinflation,incantation,internationalization,initialization,perforation,sanctification,repudiation,obfuscation,toleration,exhilaration,dereliction,rectification,extrapolation,intubation,quantization,fertilisation,incineration,transposition,reauthorization,copulation,alliteration,delineation,visualisation,alternation,criminalization,jubilation,agglomeration,digitization,beautification,midsection,levitation,polarisation,consummation,predilection,destabilization,abstention,desorption,compaction,reinterpretation,sublimation,reactivation,defecation,ligation,insinuation,predestination,falsification,admonition,reforestation,legalisation,annunciation,canonization,supplication,glaciation,standardisation,reconfiguration,aeration,subjection,embarkation,mineralization,benediction,gamification,conceptualization,oxygenation,nonproliferation,indemnification,confection,bifurcation,convolution,capitalisation,randomization,exaltation,generalisation,inundation,immunisation,actualization,perdition,evangelization,harmonization,immolation,reclassification,customisation,localisation,delimitation,codification,desertification,actuation,magnetization,munition,revaluation,salutation,gasification,dramatization,decolonization,destitution,malformation,transliteration,commutation,inattention,reverberation,fluoridation,liquefaction,serialization,nucleation,promulgation,mechanization,premeditation,calcification,incrimination,factorization,diminution,carbonation,deprecation,deputation,acclamation,disaffection,conflation,exportation,gradation,perpetuation,sterilisation,lamentation,politicization,erudition,oversimplification,regurgitation,sensitization,gumption,exhalation,redefinition,exfoliation,exoneration,overproduction,titration,depopulation,feminization,cavitation,prolongation,neutralization,rationalisation,fractionation,acculturation,obliteration,infliction,secularization,declination,reconstitution,centralisation,exhumation,decimation,radicalisation,hydrogenation,multifunction,lamination,cassation,usurpation,echolocation,preemption,catheterization,institutionalization,securitization,commodification,desensitization,tabulation,dehumanization,demobilization,reconnection,vivisection,normalisation,rehydration,circumvention,reevaluation,approbation,preselection,reallocation,affectation,internalization,glycosylation,imputation,synchronisation,elucidation,edification,rumination,redaction,pressurization,miscegenation,equivocation,mortification,immobilization,nondiscrimination,truncation,harmonisation,conglomeration,declassification,fumigation,abrogation,flagellation,stigmatization,concatenation,elocution,regularization,miniaturization,vaporization,cancelation,collectivization,exacerbation,vocalization,categorisation,vilification,disambiguation,democratisation,indexation,acetylation,impregnation,pagination,reciprocation,sorption,recirculation,denigration,demonization,scintillation,ruination,socialisation,popularization,invalidation,pulsation,centrifugation,reorientation,traduction,recapitulation,hospitalisation,desiccation,tarnation,depolarization,intimation,staycation,victimisation,mummification,beatification,apportion,republication,recrimination,abnegation,disjunction,underestimation,libation,resorption,marginalisation,compunction,digitisation,innervation,circumnavigation,solidification,emanation,equalisation,ulceration,reeducation,personalisation,colouration,cogeneration,pasteurization,emption,transfection,incapacitation,chelation,percolation,habituation,denuclearization,eutrophication,adulteration,privation,presupposition,reaffirmation,formalization,reformulation,interjection,novelization,herniation,westernization,explication,chlorination,dejection,figuration,recalibration,misperception,autocorrelation,substantiation,granulation,embolization,romanization,transubstantiation,depersonalization,demilitarization,ostentation,vasoconstriction,dilatation,precognition,transpiration,reanimation,signification,demonetisation,ablution,enunciation,preconception,expiation,idealization,afforestation,hyperpigmentation,bioremediation,minimisation,malabsorption,decoction,acclimation,prostration,elution,transmigration,subluxation,compartmentalization,ossification,overconsumption,digitalization,stagflation,naturalisation,disputation,renormalization,anticorruption,disassociation,passivation,recapitalization,mechanisation,satiation,cryopreservation,assignation,revitalisation,proprioception,biodegradation,finalization,derogation,deification,syncopation,amelioration,preproduction,occultation,intermediation,hyperventilation,involution,discolouration,recertification,permeation,delamination,reiteration,mistranslation,palpation,insolation,alkylation,individuation,subpopulation,peroxidation,legitimation,summarization,vasodilation,putrefaction,demonetization,criminalisation,inebriation,professionalization,potentiation,evisceration,denaturation,misidentification,reexamination,reabsorption,maladministration,evapotranspiration,familiarization,reduplication,hybridisation,collocation,cyclization,habilitation,unction,contortion,acclimatization,periodization,ionisation,novation,instantiation,floatation,computerization,postproduction,overestimation,dimerization,tessellation,oviposition,conurbation,metacognition,emasculation,proscription,maceration,disembarkation,vexation,claymation,defibrillation,misclassification,downregulation,perpetration,oblation,beneficiation,revascularization,monetisation,scarification,redecoration,prorogation,olfaction,outstation,decolonisation,federalization,prioritisation,thermoregulation,atomization,pupation,dramatisation,ramification,monopolization,contestation,subrogation,exultation,equilibration,canonisation,impaction,underrepresentation,complementation,advection,elicitation,amortisation,demodulation,depressurization,renomination,disproportion,fraternization,misapplication,avocation,recrystallization,extrication,salivation,legitimization,siltation,weatherization,denotation,mineralisation,disaggregation,blaxploitation,venation,prevarication,politicisation,miseducation,intercalation,denitrification,densification,complexation,decarboxylation,contraindication,interrelation,demobilisation,materialization,agglutination,immunoprecipitation,extirpation,repopulation,isomerization,declamation,hydroxylation,propitiation,accentuation,flocculation,fenestration,subsidization,demyelination,interposition,carbonization,vitrification,individualization,acclimatisation,indirection,parameterization,reification,suburbanization,quantitation,incompletion,solvation,overstimulation,mystification,protonation,equitation,stylization,commiseration,linearization,defenestration,securitisation,instillation,conjuration,protestation,delectation,bioaccumulation,prognostication,counterrevolution,recalculation,regionalization,systematization,dephosphorylation,mastication,overvaluation,auscultation,eduction,coevolution,reinfection,disinclination,dilapidation,nonprescription,reticulation,vulcanization,predication,disinhibition,deindustrialization,humanization,balkanization,foliation,crystallisation,hyphenation
palpitation,upgradation,militarisation,depredation,rededication,versification,dissimulation,defoliation,abjuration,comminution,coproduction,esterification,metallization,recondition,retrospection,itemization,phonation,misallocation,cycloaddition,distention,finalisation,undernutrition,parametrization,destabilisation,emulsification,superimposition,secularisation,cementation,spoliation,ultrafiltration,postulation,expatriation,humidification,apposition,valorization,parturition,indisposition,abruption,desulfurization,apperception,glycation,gastrulation,medicalization,extravasation,containerization,exemplification,sanitization,gyration,disfunction,bijection,serialisation,nitrification,adduction,confabulation,photoionization,recantation,exfiltration,overrepresentation,regimentation,vascularization,denervation,metrication,reoccupation,fossilization,filiation,solubilization,ascription,angulation,polymerisation,reapplication,undulation,ubiquitination,alimentation,subvention,microcirculation,revalidation,overexploitation,ministration,reassertion,vacillation,collimation,capitation,underutilization,numeration,calcination,contradistinction,cauterization,sporulation,coeducation,preimplantation,oligomerization,spallation,cannibalization,masculinization,neutralisation,desalinization,overexertion,deduplication,hyperpolarization,exponentiation,sensitisation,dehydrogenation,debilitation,colorization,digitalisation,antidiscrimination,libration,saponification,revegetation,bisection,overcompensation,intussusception,biotransformation,ambulation,felicitation,demonisation,externalization,internalisation,transection,benefaction,forestation,zonation,supersaturation,conniption,reinvestigation,valediction,prequalification,oxidization,familiarisation,purgation,disintermediation,disinflation,stigmatisation,motorization,machination,deregistration,sonication,trivialization,deselection,nitration,variegation,popularisation,immobilisation,disquisition,memorisation,emaciation,deinstitutionalization,evangelisation,circumlocution,detestation,undervaluation,insufflation,detraction,enucleation,desaturation,prefabrication,lateralization,deglaciation,regionalisation,serration,dormition,computerisation,concretion,intermodulation,preregistration,memorialization,actualisation,preconstruction,halation,reinstallation,acceptation,mischaracterization,acylation,deescalation,advocation,restauration,derealization,transmogrification,trepanation,vectorization,reinvigoration,macroevolution,demineralization,execration,abjection,degranulation,palliation,decarbonisation,repolarization,deamination,petrification,epoxidation,dehumidification,allocution,decompensation,antiabortion,dissention,depolymerization,inhumation,malediction,exsanguination,pixelation,irruption,obscuration,excoriation,pluralization,dollarization,disproportionation,rarefaction,dehumanisation,superstation,counteraction,regularisation,ultracentrifugation,inhabitation,reprobation,supination,emendation,redescription,brutalization,sulfation,solarization,reflation,adjunction,reconsolidation,microinjection,intercommunication,prestidigitation,depravation,metafiction,formalisation,corrugation,universalization,suppuration,decarbonization,ghettoization,diagonalization,exudation,defloration,recomposition,germanization,inculcation,salinization,initialisation,claudication,vituperation,pressurisation,oversaturation,deoxygenation,unionisation,cannulation,hypoventilation,caramelization,pasteurisation,nutation,striation,symbolization,disapprobation,feminisation,predetermination,cumulation,reincorporation,hyperstimulation,mensuration,subsumption,novelisation,miniaturisation,invigoration,gelation,recolonization,volution,idealisation,copolymerization,locution,decertification,overcorrection,profanation,penalization,reinsertion,overregulation,denudation,proselytization,vocalisation,deflagration,misattribution,reoperation,channelization,moxibustion,degustation,fluorination,depilation,backwardation,demystification,overgeneralization,indigenisation,legitimisation,palatalization,delocalization,sexploitation,randomisation,exaction,perambulation,idolization,desquamation,coarctation,bioturbation,electrodeposition,interpellation,stupefaction,proration,reselection,enculturation,anovulation,micturition,notarization,automatization,arabization,desensitisation,valorisation,graphitization,marketisation,volatilization,verbalization,gesticulation,luxation,energization,epilation,effectuation,halogenation,circumambulation,ozonation,westernisation,solemnization,dematerialization,castigation,patination,postelection,murmuration,axiomatization,federalisation,nominalization,debarkation,rection,micronation,indigenization,coadministration,coition,subsidisation,lunation,hemagglutination,rustication,romanticization,marketization,denaturalization,pulverization,fetishisation,noncooperation,prospection,nasalization,superinfection,derivatization,premedication,peroration,eigenfunction,depigmentation,mentation,chemisorption,virilization,intellectualization,gelatinization,genuflection,aromatization,personation,osmoregulation,refection,structuration,mediatization,postposition,cogitation,polycondensation,theorization,denationalization,indiction,disaffiliation,disarticulation,autosuggestion,creolization,saccharification,demagnetization,confliction,affixation,infibulation,decimalisation,expectoration,autorotation,sanitisation,bureaucratization,remilitarization,magnetisation,unsaturation,imprecation,exculpation,carboxylation,encrustation,reimplantation,despoliation,saltation,placentation,gemination,containerisation,materialisation,traumatization,atomisation,captivation,reacquisition,nonintervention,microevolution,recordation,incorruption,resegregation,anglicization,recompilation,factorisation,latinization,casualisation,lyophilization,repletion,anglicisation,retranslation,vaporisation,replantation,anodization,seriation,lenition,pixilation,incoordination,oversubscription,fluidization,requalification,induration,carbonylation,ingratiation,reconceptualization,impartation,cyanidation,incrustation,reinnervation,reconfirmation,dechlorination,lection,procuration,rogation,antireflection,galvanization,fraternisation,carburetion,racemization,ratiocination,botheration,infantilization,bromination,fictionalization,vitalization,monopolisation,zombification,plication,photodissociation,vinification,microdissection,immortalization,obturation,reimposition,imbibition,romanisation,circularization,intellection,spiration,deionization,catheterisation,prepublication,fasciculation,decantation,redetermination,radioprotection,divinization,stiction,misquotation,dissimilation,rehospitalization,glamorization,fractionalization,exteriorization,medicalisation,periodisation,disfiguration,photorespiration,neurulation,communization,winterization,trivialisation,stylisation,covariation,dedifferentiation,reutilization,vasodilatation,inconsideration,lacrimation,cooptation,nebulization,stridulation,aestivation,hypothecation,confutation,circumvallation,ululation,hypersecretion,capacitation,lineation,decarburization,ebullition,prefiguration,revivification,photocoagulation,keratinization,depoliticization,chrismation,sovietization,fertigation,superscription,contraposition,indention,photoproduction,oxidisation,enervation,ritualization,condonation,vernalization,reinspection,signalization,patriation,perseveration,nodulation,melioration,nondisjunction,carburization,decalcification,microencapsulation,balkanisation,exenteration,megacorporation,protraction,typification,nuclearization,immiseration,suffixation,annulation,tentation,magnetostriction,sortation,peregrination,sulfonation,himation,resonation,picturization,readaptation,codetermination,pontification,petrifaction,maldistribution,mutualization,radiolocation,depuration,quantisation,placation,disconfirmation,cerebration,alphabetization,embolisation,transamination,microgeneration,planation,revisitation,irresolution,overutilization,anthropomorphization,thermalization,explantation,motorisation,underproduction,deacidification,derecognition,introjection,datamation,bilocation,epithelialization,deindividuation,prestation,solemnisation,reaccreditation,minification,geometrization,etiolation,natation,hemodilution,particularization,autoxidation,decimalization,extenuation,conspiration,venesection,reindustrialization,laicization,colourisation,vacuolation,trilateration,reignition,deodorization,photoexcitation,swaption,consubstantiation,maladaptation,superelevation,misconstruction,refoundation,syllabification,remigration,decongestion,isomerisation,reconviction,decortication,diphthongization,vacuolization,overnutrition,depolarisation,cupellation,abreaction,chemoreception,fructification,externalisation,revaccination,jollification,departmentalization,acclimatation,symmetrization,postinfection,patronization,schematization,romanticisation,gustation,fossilisation,instauration,marination,systemization,fulmination,suburbanisation,devitrification,recolonisation,hypercorrection,pauperization,embrocation,routinization,demutualization,silicification,preelection,triplication,trisection,postgraduation,laudation,vandalization,overprotection,carburation,ghettoisation,humification,arabisation,malversation,trituration,furcation,transillumination,decussation,dolomitization,carbonisation,totalization,neglection,reimportation,villagization,variolation,cartelization
floccinaucinihilipilification

play | Name a word that ends in -ism | storm
criticism,tourism,mechanism,racism,terrorism,journalism,autism,capitalism,socialism,feminism,nationalism,communism
metabolism,realism,activism,optimism,patriotism,fascism,baptism,sexism,liberalism,symbolism,atheism,alcoholism,prism,conservatism,skepticism,professionalism,imperialism,catholicism,colonialism,vandalism,extremism,heroism,plagiarism,cynicism,modernism
idealism,multiculturalism,mysticism,narcissism,materialism,magnetism,secularism,populism,anarchism,schism,cannibalism,individualism,humanism,federalism,consumerism,athleticism,romanticism,pessimism,pragmatism,scepticism,altruism,nepotism,catechism,euphemism,fundamentalism,pluralism,minimalism,radicalism,exorcism,evangelism,counterterrorism,antagonism,protectionism,dynamism,paganism,naturalism,neoliberalism,feudalism,militarism,favoritism,surrealism,embolism,barbarism,creationism,determinism,nihilism,fanaticism,polymorphism,unionism,postmodernism,separatism,recidivism,environmentalism,republicanism,formalism,hypothyroidism,tribalism,relativism,veganism,exceptionalism,pacifism,bilingualism,escapism,impressionism,elitism,stoicism,lyricism,rheumatism,revisionism,rationalism,dualism,theism,urbanism,hedonism,existentialism,spiritualism,globalism,parallelism,expressionism,absenteeism,perfectionism,satanism,opportunism,progressivism,cronyism,isolationism,anachronism,sensationalism,intellectualism,monotheism,chauvinism,aphorism,empiricism,collectivism,classicism,futurism,volcanism,despotism,hypnotism,universalism,shamanism,lesbianism,internationalism,bolshevism,photojournalism,absolutism,astigmatism,botulism,commercialism,ecotourism,masochism,hooliganism,truism,fetishism,positivism,isomorphism,electromagnetism,cubism,asceticism,ageism,regionalism,egoism,dwarfism,corporatism,orientalism,interventionism,gnosticism,agnosticism,expansionism,evangelicalism,constructivism,dimorphism,hyperthyroidism,ostracism,volunteerism,albinism,eclecticism,constitutionalism,localism,traditionalism,favouritism,vigilantism,monasticism,polytheism,fatalism,structuralism,exhibitionism,factionalism,puritanism,mannerism,egotism,parasitism,paternalism,syndicalism,deism,occultism,vampirism,neuroticism
leftism,metamorphism,legalism,ableism,essentialism,functionalism,cosmopolitanism,classism,jingoism,objectivism,aneurism,specialism,behaviorism,statism,syncretism,mercantilism,pantheism,defeatism,communalism,animism,historicism,multilingualism,syllogism,solipsism,monism,dogmatism,platonism,obstructionism,nativism,reductionism,ecumenism,scientism,ethnocentrism,primitivism,centralism,centrism,exoticism,jihadism,catabolism,amateurism,mutualism,abolitionism,nudism,anthropomorphism,colloquialism,antiterrorism,literalism,sadomasochism,brutalism,ventriloquism,multilateralism,presbyterianism,neologism,scholasticism,herbalism,naturism,magmatism,colorism,revivalism,thromboembolism,priapism,utopianism,adventurism,reformism,automorphism,voluntarism,transcendentalism,physicalism,holism,parkinsonism,gigantism,mentalism,mutism,parochialism,hyperparathyroidism,alarmism,mesmerism,emotionalism,bruxism,racialism,purism,industrialism,gradualism,pietism,proselytism,clericalism,unilateralism,neoconservatism,automatism,sentimentalism,conformism,triumphalism,chrism,hirsutism,monarchism,pointillism,casteism,medievalism,charism,speciesism,vitalism,atomism,entrepreneurialism,interactionism,messianism,institutionalism,neoclassicism,photorealism,dichroism,witticism,subjectivism,aestheticism,initialism,constructionism,transnationalism,gangsterism,heterosexism,experimentalism,esotericism,incrementalism,spiritism,transvestism,evolutionism,neocolonialism,provincialism,monetarism,careerism,dadaism,supremacism,conceptualism,nominalism,endemism,mosaicism,obscurantism,nomadism,homeomorphism,epicureanism,nimbyism,hermaphroditism,ritualism,tropism,druidism,ferromagnetism,neorealism,negativism,absurdism,isomerism,chartism,survivalism,particularism,personalism,parliamentarism,cyberterrorism,supernaturalism,egocentrism,antinomianism,loyalism,congregationalism,didacticism,synergism,presentism,bipedalism,intuitionism,irredentism,pugilism,workaholism,brahmanism,entryism
fauvism,revanchism,tsarism,infantilism,anticommunism,quietism,anthropocentrism,illusionism,hermeticism,cultism,panpsychism,anabolism,asterism,geomagnetism,somnambulism,serialism,synchronism,externalism,atavism,antiracism,bohemianism,hypopituitarism,panentheism,chromaticism,archaism,voluntourism,chimerism,philistinism,indeterminism,heathenism,bimetallism,ecofeminism,cryptorchidism,cognitivism,boosterism,secessionism,womanism,slacktivism,anabaptism,agritourism,textualism,suprematism,managerialism,presenteeism,sectionalism,exclusivism,behaviourism,welfarism,totemism,charlatanism,prescriptivism,voluntaryism,warlordism,onanism,imagism,apocalypticism,equestrianism,irrationalism,antifascism,animalism,malapropism,hypoparathyroidism,pauperism,millennialism,endomorphism,bicameralism,anticlericalism,alpinism,cretinism,denominationalism,neutralism,catastrophism,hyperrealism,conventionalism,instrumentalism,ergotism,pianism,melanism,premillennialism,ultranationalism,connectionism,lookism,biculturalism,rowdyism,landlordism,sophism,academicism,paleomagnetism,brahminism,dandyism,abstractionism,libertinism,teetotalism,phototropism,antifeminism,prognathism,galvanism,tantrism,royalism,commensalism,metasomatism,illiberalism,vocalism,pictorialism,perspectivism,pleomorphism,sensualism,skeuomorphism,phenomenalism,reconstructionism,televangelism,psychologism,territorialism,hyperinsulinism,modalism,orphism,totalism,diamagnetism,westernism,divisionism,sovietism,henotheism,pedestrianism,probabilism,confessionalism,neopaganism,monolingualism,anglicism,servomechanism,aldosteronism,ultramontanism,fideism,annihilationism,solecism,vorticism,indifferentism,heightism,epiphenomenalism,tautomerism,familism,multiracialism,dilettantism,descriptivism,tectonism,paramagnetism,monophysitism,situationism,logicism,tritheism,giantism,representationalism,occidentalism,esoterism,stigmatism,vanguardism,fallibilism,credentialism,economism,monomorphism,emotivism,rebaptism,vulcanism,schematism,pleochroism,marginalism,metamerism,digitalism
antidisestablishmentarianism

play | Name a word with exactly two letters
to,of,in,is,it,on,be
as,at,by,my,we,or,an,so,me,if
up,no,do,us,go,am,oh,de,st,al,uk,la,hi,ex,ed,ad,ya,et,mm,ah,ma,un,id,ha,em,el,da,en,pa,yo,ny,na,op,mo
di,mi,eh,uh,ye,li,er,ai,ho,fa,si,ba,um,aw,xi,os,te,lo,ar,ab,ne,bi,jo,ta,aa,bo,po,ch,ag,es,pi,yu,ur,fe,ki,ti
ka,ea,ky,ou,ko,gi,pe,ut,oi,ja,wo,mu,ow,ay,ee,oo,om,nu,ae,ox,ob,io,gu,od,ao,ax,xu,ef,ua,sj,fy,oy,za,ug,oe,zo
qi

play | Name a word that starts with Z | storm
zone,zero,zoo,zombie,zip,zoom,zinc,zack,zoning,zodiac,zebra,zipper
zeppelin,zeal,zoology,zest,zulu,zee,zoned,zenith,za,zeta,zig,zoological,zed,zealous,zap,zucchini,zooming,zo,zine,zaire,zephyr,zoomed,zigzag,zag,zing
zeitgeist,zorro,zipped,zonal,zeroes,zapata,zany,zillion,zona,zipping,zander,zircon,zooey,zaman,zirconia,zippy,zoologist,zealot,zeroed,zilch,zebrafish,zippo,zirconium,zapped,zookeeper,zoot,zesty,zooplankton,zealously,zit,zinger,zin,zilla,zygote,zakat,zeroing,zapping,zoster,zzz,zoonotic,zea,ziff,zapper,zeolite,zep,zinfandel,ziplock,zinke,zippered,zigzagging,zolpidem,zygomatic,zaibatsu,zloty,zouk,zodiacal
ziggurat,zari,zein,zinnia,zither,ziti,zydeco,zante,zealotry,zazen,zombified,zowie,zel,zonda,zagging,zeroth,zocalo,zingy,zamindar,zindabad,zebu,zonked,zigzagged,zillah,zila,zoonoses,zoon,zagged,zerk,zamindari,zombi,zygon,zoetrope,zek,zarzuela,zonation,zoophilia,zoa,zidovudine,zygotic,zounds,zenaida,zoomorphic,zenana,zonk,ziz,zill,zinging,zemstvo,zappy,zax,zwitterionic,zorbing,zinged,zol,zealousness,zambo,zaniness,zillionaire,zoonosis
zeze,zingano,zingiber,zoophile,zanamivir,zoner,zoysia,zoisite,zouave,zori,zineb,zymogen,zigged,zooid,zoogeography,zupan,zanies,zombification,zigging,zygomorphic,zelkova,zaftig,zanier,zeugma,zillionth,zymosan,zamia,zonally,zircaloy,zebrina,zeolitic,zooks,zester,zwanziger,zingaro,zenithal,zygoma,zingara,zanza,zabaglione,zaffar,zuz,zebrawood,zanella,zeppole,zex,zho,zanthoxylum,zoic,zorilla,zoogeographic,zyme,zanja,zwieback,zoophytes,zoospore,zite,zati,zettabyte,zwitterion
zyzzyva

play | Name a word with the letter J that doesn't start with J | storm
major,project,enjoy,subject,majority,injury,enjoyed,object,injured,injuries,enjoying,rejected
objective,marijuana,benjamin,adjacent,adjusted,adjust,majesty,reject,projected,injection,conjunction,enjoyable,rejection,adjustment,ninja,subjected,injustice,enjoyment,projection,prejudice,subjective,objection,adjusting,injected,trajectory
adjustable,rejecting,projecting,majestic,raj,objected,adjoining,rejoice,inject,unjust,projector,injuring,ejected,conjecture,adjective,adjourned,mojo,perjury,raja,adjunct,hallelujah,taj,hijacked,objectively,injure,banjo,projectile,injecting,fuji,rejoin,sj,blackjack,hijab,adjutant,hijack,objectivity,hijacking,conjure,ejection,objectionable,prejudiced,unjustified,rejoined,kanji,abject,dojo,cajun,eject,rejoicing,overjoyed,majorities,majoring,unjustly,trajectories,masjid,pooja,objecting,subjecting,disjointed,conjuring,conjured,injector,conjugate,subjectivity,haji,pajama,fjord,photojournalist,rejuvenation,majored,conjugated,misjudged,dejected,conjoined,sojourn,rejuvenated,bonjour,adjudication,puja,ouija,pejorative,conjugation,projective,subjugation,lumberjack,adjourn,mujahideen,maharaja,prejudicial,majorly,subjugated,adjuster,majlis,extrajudicial,rejuvenate,adjournment,rajah,conjugal,rejoiced,subjectively,uninjured,objectification,mahjong,rejoining,adjudged,koji,unjustifiable,injectable,injurious,adjuvant,readjust,ajar,hijacker,subjunctive,adjudicated,ejecting,objector,haj,mojito,inkjet,swaraj,deejay,rejuvenating,subjection,bijou,conjectured,disjoint,subjugate,adjudicate,carjacking,djinn,ejector,objectified,adjudicator,majestically,photojournalism,cajon,rioja,serjeant,supermajority,conjunct
straitjacket,conjunctivitis,enjoined,interject,perjured,applejack,interjected,majesties,objectifying,beaujolais,pyjama,adjoint,yojana,sojourner,nutjob,objectify,maharajah,shoji,lockjaw,adjacency,readjustment,conjurer,hadji,hijinks,bejeweled,disjunction,rejoinder,unjustifiably,projet,projectionist,misjudge,cajoled,gaijin,enjoin,cajole,adjoined,objectivism,hajji,adjudicating,objectivist,interjection,readjusting,dejection,readjusted,adjectival,marjoram,goji,flapjack,maladjusted,turbojet,ejecta,cajoling,carjacked,benj,unadjusted,adjunctive,ninjutsu,coadjutor,fajita,cojones,subjugating,logjam,hijra,bajan,prejudge,bhajan,skipjack,crackerjack,objet,conjectural,majolica,nightjar,basij,enjoyably,disjunctive,adjourning,adjoin,soja,conjunctive,conjunctiva,bejesus,conjointly,misjudgment,conjoint,pejoratively,ramjet,adjudicatory,misjudging,abjectly,perjure,nonjudgmental,mujahedin,hijrah,interjecting,showjumping,hadj,injective,disjunct,ejaculatory,enjoining,conjuration,carjacker,unprejudiced,conjugating,bhaji,majordomo,brinjal,frijoles,bijoux,abjure,conjunctival,abjuration,straightjacket,bluejay,djembe,objectifies,carjack,baju,donjon,eejit,prejudging,bijection,injera,prejudicing,scramjet,maryjane,subjectivism,thuja,majorette,bejewelled,mujahedeen,conjuncture,doorjamb,dejectedly,conjuror,romaji,subjectivities,waterjet,windjammer,mujahidin,unobjectionable,injudicious,perjurer,abjured,muntjac,adjustability,pujari,intersubjective,amberjack,misjudgement
conjunto,thingamajig,intersubjectivity,prajna,perjuring,ijtihad,cajones,harijan,prejudged,abjection,khoja,maladjustment,djebel,bluejeans,bluejacket,prejudgment,sojourned,surjective,subproject,basenji,bajra,ninjitsu,conjoin,adjunction,microinjection,popinjay,shinju,unconjugated,adjudge,conjoining,reinjured,megaproject,conjecturing,rejig,kopje,subjoined,deejaying,djinni,katzenjammer,polje,hajjah,feijoada,mejlis,unenjoyable,ujamaa,leatherjacket,extrajudicially,sojourning,bejeezus,adjudicative,adjustor,majestical,adjacencies,bijective,hodja,azulejos,highjack,highjacked,goujon,multijet,subjectivist,rojak,disjuncture,ejectment,conjecturally,irukandji,enjoyer,bajada,verjuice,rejectionist,keratoconjunctivitis,showjumper,punji,adjure,natterjack,panjandrum,supermajorities,sanjak,mudejar,djin,nonjudicial,rejigged,adjacently,rakija,rejuvenator,kurrajong,kinkajou,frabjous,boojum,dejeuner,tajine,majuscule,superjet,abjuring,demijohn,kilojoule,nondisjunction,photojournalistic,disjoined,enjambment,khanjar,conjugative,projectable,objectiveness,bijouterie,conjunctively,reinjected,ajuga,injuriously,ejaculator,subjacent,introjection,prejudicially,hejira,mahjongg,unjam,deject,djellaba,fjeld,adjustive,skijoring,veejay,reinjury,banjoist,rejigger,feijoa,superjumbo,ajee,sjambok,objectionably,straitjacketed,disjointedness,steeplejack,rejector,highjacking,rejiggered,adjectivally,adjudging,zanja,gajo,interjurisdictional,disjunctively,roji,rejigging,traject,megajoule,adjustably,ejective,adjured,serjeanty
hajj

play | Name a word that ends in the letter I | storm
anti,semi,mini,taxi,ski,sri,shanghai,chi,alumni,modi,kai,chili
bikini,uni,rabbi,sushi,graffiti,spaghetti,samurai,safari,jedi,wiki,shri,phi,mali,tsunami,tai,broccoli,quasi,fungi,psi,boi,stimuli,gemini,midi,jai,deli
obi,dui,kiwi,ami,siri,chai,dei,chilli,tripoli,sai,martini,moi,rai,mani,fuji,kali,hui,paparazzi,ani,nuclei,tori,lei,yogi,wai,bhai,rei,macaroni,tiki,sensei,alibi,illuminati,desi,koi,sari,khaki,swami,sui,confetti,kami,pepperoni,kanji,yeti,peri,rani,petri,bambi,zucchini,rami,alkali,origami,maki,jacuzzi,magi,dali,hoi,jihadi,salami,sei,garibaldi,mufti,ravioli,kimchi,poi,corgi,fermi,puri,haji,mariachi,wadi,simi,shanti,bonsai,loci,wasabi,tui,parti,cardi,rishi,cacti,ghibli,marconi,muni,ghazi,panini,mandi,meri,tutti,bani,koji,miri,sashimi,bodhi,nori,wali,kabuki,reiki,beni,calamari,saki,kundalini,roti,tali,taki,radii,divi,venturi,gobi,bhakti,gnocchi,teriyaki,dari,machi,sakai,chianti,biryani,hori,afghani,sati,termini,moti,certiorari,avanti,quai,noni,rabi,foci,soli,arti,patchouli,pastrami,samadhi,padi,ennui,nisi,ahi,lazuli,pylori,potpourri,umami,combi,bindi,kumari,tandoori,kuti,cannoli,banzai,acai,libri,papyri,kabaddi,tabi,literati,tahini,aioli,roshi,lanai,kati,chichi,fini,basti,gori,daiquiri,yoni,vali,shoji,issei,biscotti,syllabi,ngai,amici,carabinieri,paoli,askari,tatami,genii,muesli,hadji,effendi,aarti,guarani,inti,smriti,muti,moduli,sori,alveoli,torii,basmati,khadi,pahlavi,timpani,kazi,deni,maharishi,tortellini,renminbi,tipi,scampi,kaki,gari,iwi,samiti,hajji
pili,yagi,goji,vermicelli,rastafari,gardai,hibachi,satori,puli,sarcophagi,matsuri,munshi,balti,capi,nisei,marri,bidi,unai,braai,moai,mehndi,fasti,defi,lari,ragini,brindisi,tanuki,dashi,denarii,pierogi,kadi,rangi,villi,zari,bassi,ocelli,matai,raki,carpi,halloumi,dhoti,lassi,porcini,rikishi,nkosi,terai,bronchi,mirchi,mauri,bacilli,ziti,asci,topi,budi,calculi,sensi,palpi,khi,streptococci,shogi,dilli,cerci,cedi,karri,ragi,maestri,mihi,kauri,peni,souvlaki,suni,sadi,lungi,tamari,tzatziki,mafiosi,pipi,thali,chapati,tempi,maharani,putti,garni,coni,kuri,murti,barramundi,campi,nevi,frangipani,pardi,ghi,agouti,frascati,shikari,nigiri,tangi,linguini,rigatoni,tympani,colossi,crostini,cadi,guanxi,okapi,tarsi,bhaji,signori,ngati,loti,kohlrabi,emboli,dhimmi,nashi,lathi,tumuli,qadi,glitterati,gadi,bambini,cognoscenti,mooi,yakitori,neroli,filii,biriyani,acari,imari,maulvi,senti,rangoli,lati,devanagari,abri,sukiyaki,beriberi,serai,siddhi,cocci,benni,kukri,supermini,sundari,sulci,gobbi,primi,caroli,gyri,tanti,dashiki,lobi,soldi,zamindari,celli,uteri,saluki,virtuosi,tragi,oculi,gladioli,wili,vitelli,arrivederci,wapiti,zombi,choli,lactobacilli,antipasti,succubi,yogini,sherwani,glomeruli,pappi,fusilli,staphylococci,enoki,romaji,concerti,indri,homunculi,dhobi,beedi,tankini,jinni,colibri,borzoi,thalli,palazzi,shakuhachi,caravanserai,pujari,cirri,monokini,kulfi,dolci,assai,gelati,moki,castrati,marchesi,tsotsi,kathakali,broccolini,lapilli,feni,cannelloni,havarti,tifosi,narcissi,gourami,fundi,katti,salmi,bouzouki,meranti
cannellini,deshi,sandhi,coati,ariki,momi,koori,hongi,filmi,scudi,basenji,brewski,salmagundi,thrombi,gaddi,dewani,libretti,styli,ozeki,principi,hoki,rosti,thesauri,kepi,sarangi,azuki,impi,solidi,casini,nagari,vlei,blini,petti,darzi,fasci,mankini,poori,enterococci,djinni,recti,piccalilli,microvilli,envoi,incubi,humeri,bravi,laogai,kaikai,adzuki,punani,fettuccini,surimi,brei,dilettanti,condottieri,lenti,ugali,sansei,sannyasi,waterski,manicotti,bandari,ceili,medii,coloni,haloumi,sanyasi,qawwali,piki,topoi,bhindi,charivari,cappelletti,tetrazzini,tortelli,hili,frati,octroi,murri,hippopotami,crorepati,dixi,signorini,hippocampi,fascisti,taglioni,canzoni,buzkashi,bucatini,samithi,peperoni,micronuclei,hangi,segni,irukandji,kufi,nucleoli,pindari,bocci,penni,zori,amoretti,punji,yanqui,capellini,bhikkhuni,mopani,cappuccini,strati,millefiori,chapatti,amaretti,assegai,vagi,annuli,liri,denari,spumoni,menisci,parcheesi,karoshi,animi,culti,sengi,chokri,banditti,palagi,funiculi,rapini,emeriti,parki,chatti,tofutti,reversi,nilgai,jalfrezi,pulli,brocoli,tabouli,pirozhki,padri,etui,saimiri,piani,somoni,houri,croci,fettucini,abaci,heishi,appui,borlotti,tortoni,busti,cremini,logoi,korowai,digerati,oboli,kokiri,bolsheviki,perfecti,secondi,perai,grigri,cursi,maqui,glissandi,bersaglieri,mooli,moirai,inkosi,rabboni,consiglieri,lazzaroni,tophi,leylandii,decani,acini,scallopini,pneumococci,sestertii,modelli,buriti,agami,bailli,oribi,crimini,nauplii,disci,bouilli,strobili,korai,haikai,elemi,mahimahi,pithoi,capitani,cestui,brahmani,argali,loculi,nodi,roji,kirigami,jamdani,intermezzi,manati,eucalypti,kalamkari,zati,volti,bocconcini,spaghettini,succi
octopi
`;

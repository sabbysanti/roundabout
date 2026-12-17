/* ---------- puzzle bank ---------- */
const SOUNDS=[
 {id:'phone',a:'Phone ringing',cat:'Machine',ok:['phone','phone ringing','telephone','telephone ringing','ringing phone','landline','phone call'],ch:['Phone ringing','Doorbell','Alarm clock','Microwave beeping']},
 {id:'siren',a:'Police siren',cat:'Machine',ok:['siren','police siren','police car','ambulance','ambulance siren','fire engine','fire truck','emergency siren'],ch:['Police siren','Car alarm','Air raid warning','Whistle']},
 {id:'heart',a:'Heartbeat',cat:'Body',ok:['heartbeat','heart beat','heart','heart beating','beating heart','pulse'],ch:['Heartbeat','Footsteps','Drum','Knocking on a door']},
 {id:'clock',a:'Ticking clock',cat:'Object',ok:['clock','ticking clock','clock ticking','ticking','watch','timer','tick tock'],ch:['Ticking clock','Typing on a keyboard','Dripping tap','Metronome']},
 {id:'micro',a:'Microwave beeping',cat:'Machine',ok:['microwave','microwave beeping','microwave finishing','microwave oven','microwave done'],ch:['Microwave beeping','Phone ringing','Smoke alarm','Truck reversing']},
 {id:'bell',a:'Doorbell',cat:'Object',ok:['doorbell','door bell','doorbell ringing','ding dong'],ch:['Doorbell','Church bells','Ice cream truck','Phone ringing']},
 {id:'waves',a:'Ocean waves',cat:'Nature',ok:['ocean','waves','ocean waves','sea','beach','waves crashing','surf','seaside'],ch:['Ocean waves','Wind','Traffic','Rain']},
 {id:'drip',a:'Dripping tap',cat:'Object',ok:['dripping tap','dripping faucet','drip','dripping','leaky tap','leaky faucet','water dripping','faucet','tap'],ch:['Dripping tap','Ticking clock','Bubbles','Frog croaking']}
];
const SOUND_LIST=['Phone ringing','Police siren','Heartbeat','Ticking clock','Microwave beeping','Doorbell','Ocean waves','Dripping tap','Cat purring','Dog barking','Train','Vacuum cleaner','Typing on a keyboard','Footsteps','Smoke alarm','Alarm clock','Wind','Thunder','Rain','Kettle boiling','Applause','Car horn','Church bells','Bowling alley','Coffee grinder','Washing machine','Helicopter','Frog croaking','Truck reversing','Metronome'];
const PRICES=[
 {n:'A movie ticket',y:1985,p:3.55,f:'The average US ticket price in 1985.'},
 {n:'A first-class stamp',y:1991,p:0.29,f:'US first-class postage went to 29 cents in 1991.'},
 {n:'The original iPhone (4 GB)',y:2007,p:499,f:'The 8 GB model cost $599 at launch.'},
 {n:'The original iPod',y:2001,p:399,f:'It held about 1,000 songs.'},
 {n:'A first-class stamp',y:1975,p:0.13,f:'Postage rose to 13 cents at the very end of 1975.'},
 {n:'A movie ticket',y:1995,p:4.35,f:'The average US ticket price in 1995.'},
 {n:'A Ford Model T Runabout',y:1925,p:260,f:'Mass production pushed the price down year after year.'},
 {n:'A Big Mac',y:1968,p:0.49,f:'The year it went on sale across the US.'},
 {n:'A Sony Walkman',y:1980,p:200,f:'It launched in the US at about $200.'}
];
const EMOJI=[
 {c:'Movie',a:'Inception',ok:['inception'],e:['🧳','🚂','💤','🏙️','🌀'],f:'Christopher Nolan\'s 2010 film about stealing secrets inside dreams.'},
 {c:'Movie',a:'The Truman Show',ok:['the truman show','truman show'],e:['🌧️','⛵','🏝️','🎬','📺'],f:'Truman\'s whole life is a TV show, and he is the last to know.'},
 {c:'Movie',a:'Parasite',ok:['parasite'],e:['🍑','🪨','🌧️','🪜','🏠'],f:'In 2020 it became the first non-English-language film to win Best Picture.'},
 {c:'Movie',a:'The Martian',ok:['the martian','martian'],e:['🥔','🌱','🔴','👨‍🚀','🚀'],f:'An astronaut stranded on Mars survives by growing potatoes.'},
 {c:'Movie',a:'Interstellar',ok:['interstellar'],e:['🌽','📚','⏳','🕳️','🚀'],f:'A crop blight on Earth sends astronauts through a wormhole.'},
 {c:'Movie',a:'Ratatouille',ok:['ratatouille'],e:['🍲','🗼','🧑‍🍳','🧀','🐀'],f:'A rat named Remy secretly cooks in a Paris restaurant.'},
 {c:'Movie',a:'Back to the Future',ok:['back to the future'],e:['🧪','⏰','🎸','⚡','🚗'],f:'Marty McFly travels to 1955 in a DeLorean.'},
 {c:'Event',a:'The Moon landing',ok:['the moon landing','moon landing','apollo 11','apollo 11 moon landing','first moon landing'],e:['📺','👣','🏳️','👨‍🚀','🌕'],f:'Apollo 11 landed on the Moon in July 1969.'}
];
const TITLES=['Inception','The Truman Show','Parasite','The Martian','Interstellar','Ratatouille','Back to the Future','The Moon landing','Gravity','Tenet','The Matrix','Memento','Arrival','Get Out','Whiplash','La La Land','The Prestige','Cast Away','The Social Network','Her','Everything Everywhere All at Once','Oppenheimer','Dune','WALL-E','Coco','Inside Out','Jurassic Park','Titanic','Avatar','Mad Max: Fury Road','Jaws','Alien','Blade Runner','Groundhog Day','Pulp Fiction','The Shining','The Fall of the Berlin Wall','The first iPhone launch','Up','Moana'];
const RANKS=[
 {q:'Sort by top speed, fastest first',it:[['Cheetah','about 70 mph'],['Greyhound','about 45 mph'],['Grizzly bear','about 35 mph'],['Usain Bolt','about 28 mph'],['Chicken','about 9 mph']]},
 {q:'Sort by height, tallest first',it:[['Burj Khalifa','828 m'],['Shanghai Tower','632 m'],['Empire State Building','443 m to the tip'],['Eiffel Tower','330 m'],['Statue of Liberty','93 m with pedestal']]},
 {q:'Sort by population, largest first',it:[['India','about 1.44 billion'],['China','about 1.41 billion'],['United States','about 340 million'],['Indonesia','about 280 million'],['Pakistan','about 240 million']]},
 {q:'Sort by age, oldest first',it:[['Great Pyramid of Giza','about 2560 BC'],['The Colosseum','AD 80'],['Machu Picchu','about 1450'],['Eiffel Tower','1889'],['Sydney Opera House','1973']]}
];
const MAJ=[
 {qid:'hotdog',q:'Is a hot dog a sandwich?',o:[['No',70],['Yes',30]]},
 {qid:'pizza',q:'Best pizza topping?',o:[['Pepperoni',52],['Plain cheese',26],['Mushroom',13],['Pineapple',9]]},
 {qid:'pets',q:'Cats or dogs?',o:[['Dogs',58],['Cats',29],['Neither',13]]},
 {qid:'holiday',q:'Dream holiday: beach or mountains?',o:[['Beach',55],['Mountains',45]]}
];
const CROWDS=[64,97,138,182,236,291,347,412];
const PCT=[
 {q:'Out of every 100 people, how many are left-handed?',a:10,f:'About 1 in 10 people is left-handed.'},
 {q:'How much of Earth\'s surface, out of 100, is covered by water?',a:71,f:'About 71% of the surface is ocean, lakes and rivers.'},
 {q:'Out of 100 pounds of an adult\'s body weight, how much is water?',a:60,f:'An adult body is roughly 60% water.'},
 {q:'Out of every 100 people in the world, how many live in cities?',a:57,f:'Just over half the world has lived in cities since about 2007.'},
 {q:'Out of 100 bones in an adult skeleton, how many are in the hands and feet?',a:51,f:'106 of the 206 bones in an adult are in the hands and feet.'}
];
const YEARS=[
 {y:1969,h:['People walk on the Moon for the first time','Woodstock music festival draws huge crowds','Sesame Street airs its first episode']},
 {y:1985,h:['Live Aid concerts are held in London and Philadelphia','Back to the Future opens in cinemas','Windows 1.0 is released']},
 {y:1989,h:['The Berlin Wall falls','The Simpsons begins as a weekly TV series','Nintendo\'s Game Boy goes on sale']},
 {y:1997,h:['The first Harry Potter book is published','Titanic opens in cinemas','Hong Kong is handed back to China']},
 {y:2007,h:['Apple releases the first iPhone','The final Harry Potter book comes out','Rihanna\'s Umbrella tops the charts']},
 {y:2012,h:['London hosts the Summer Olympics','Gangnam Style goes viral','NASA\'s Curiosity rover lands on Mars']}
];
const ODD=[
 {it:['Mercury','Venus','Pluto','Mars','Jupiter'],a:'Pluto',why:['It is no longer classed as a planet','It has no moons','It is a gas giant','It is named after a Greek god'],w:0},
 {it:['Kiwi','Penguin','Ostrich','Emu','Albatross'],a:'Albatross',why:['It can fly','It lives only in Antarctica','It is the largest bird','It does not lay eggs'],w:0},
 {it:['Spider','Scorpion','Tick','Centipede','Mite'],a:'Centipede',why:['It is not an arachnid','It is venomous','It has wings','It lives underwater'],w:0},
 {it:['Canberra','Ottawa','Brasília','Sydney','Wellington'],a:'Sydney',why:['It is not a capital city','It is in the Southern Hemisphere','It is in South America','It sits on the equator'],w:0},
 {it:['Tomato','Cucumber','Carrot','Pepper','Pumpkin'],a:'Carrot',why:['Botanically it is not a fruit','It is orange','It grows on a vine','It is always eaten cooked'],w:0},
 {it:['Spain','Brazil','Mexico','Argentina','Colombia'],a:'Brazil',why:['Spanish is not its main language','It is in South America','It borders the Pacific Ocean','It is in the Southern Hemisphere'],w:0}
];
const LINKS=[['Sun','Pot','flower'],['Foot','Room','ball'],['Rain','Tie','bow'],['Star','Bowl','fish'],['Tooth','Stroke','brush'],['Hand','Case','book'],['Pan','Mix','cake'],['Door','Boy','bell'],['Key','Walk','board'],['Head','House','light'],['Rain','Fall','water'],['Cup','Pop','cake']];
const EVENTS=[['Disneyland opens',1955],['Sputnik becomes the first satellite in orbit',1957],['President Kennedy is assassinated',1963],['The Beatles play The Ed Sullivan Show',1964],['The first Moon landing',1969],['The first Star Wars film',1977],['MTV launches',1981],['The Chernobyl disaster',1986],['The Berlin Wall falls',1989],['The World Wide Web goes public',1991],['Google is founded',1998],['Wikipedia launches',2001],['Facebook launches',2004],['YouTube launches',2005],['The first iPhone',2007],['Instagram launches',2010]];
const ZOOM=[['🍍','Pineapple'],['🎸','Guitar'],['🦓','Zebra'],['🍉','Watermelon'],['🚲','Bicycle'],['🌵','Cactus'],['🐙','Octopus'],['🎹','Piano']];
const OBJ_LIST=['Pineapple','Guitar','Zebra','Watermelon','Bicycle','Cactus','Octopus','Piano','Strawberry','Tiger','Pizza','Cookie','Basketball','Violin','Turtle','Snake','Tree','Car','Clock','Umbrella','Kiwi','Orange','Giraffe','Spider','Drum','Rainbow','Corn','Broccoli','Peacock','Hedgehog'];

const VOTEQ=[
 {qid:'hotdog',q:'Is a hot dog a sandwich?',o:['No','Yes']},
 {qid:'pizza',q:'Best pizza topping?',o:['Pepperoni','Plain cheese','Mushroom','Pineapple']},
 {qid:'pets',q:'Cats or dogs?',o:['Dogs','Cats','Neither']},
 {qid:'holiday',q:'Dream holiday: beach or mountains?',o:['Beach','Mountains']},
 {qid:'cereal',q:'Is cereal a soup?',o:['No','Yes']},
 {qid:'gif',q:'How do you say GIF?',o:['Hard G, like gift','Soft G, like jif']},
 {qid:'tp',q:'Toilet paper: over or under?',o:['Over','Under']},
 {qid:'meal',q:'Best meal of the day?',o:['Breakfast','Lunch','Dinner','Snacks']},
 {qid:'season',q:'Best season?',o:['Summer','Autumn','Spring','Winter']},
 {qid:'shower',q:'Shower in the morning or at night?',o:['Morning','Night']}
];

/* ---------- content pack 1 (2026-12-17) ---------- */
PRICES.push(
 {n:'A first-class stamp',y:1963,p:0.05,f:'The first ZIP codes were also introduced in 1963.'},
 {n:'A first-class stamp',y:1971,p:0.08,f:'The year the US Postal Service replaced the Post Office Department.'},
 {n:'A first-class stamp',y:1978,p:0.15,f:'Rates rose fast in the 1970s because of high inflation.'},
 {n:'A first-class stamp',y:1985,p:0.22,f:'In 1985 a stamp cost 22 cents.'},
 {n:'A first-class stamp',y:1995,p:0.32,f:'In 1995 a stamp cost 32 cents.'},
 {n:'A first-class stamp',y:2002,p:0.37,f:'In 2002 a stamp cost 37 cents.'},
 {n:'A first-class stamp',y:2009,p:0.44,f:'In 2009 a stamp cost 44 cents.'},
 {n:'A first-class stamp',y:2019,p:0.55,f:'In 2019 a stamp cost 55 cents.'},
 {n:'A movie ticket',y:1975,p:2.03,f:'The average US ticket price in 1975, the year Jaws came out.'},
 {n:'A movie ticket',y:1980,p:2.69,f:'The average US ticket price in 1980.'},
 {n:'A movie ticket',y:1990,p:4.22,f:'The average US ticket price in 1990.'},
 {n:'A movie ticket',y:2000,p:5.39,f:'The average US ticket price in 2000.'},
 {n:'A movie ticket',y:2010,p:7.89,f:'3D films pushed the average up around 2010.'},
 {n:'A movie ticket',y:2019,p:9.16,f:'The average US ticket price in 2019.'},
 {n:'The original Apple Macintosh',y:1984,p:2495,f:'It launched with a famous Super Bowl ad.'},
 {n:'A Nintendo Game Boy',y:1989,p:89.99,f:'It came with Tetris in North America.'},
 {n:'The original PlayStation',y:1995,p:299,f:'Its US price was announced on stage in one word: "$299".'},
 {n:'A PlayStation 2',y:2000,p:299,f:'It became one of the best-selling consoles ever made.'},
 {n:'The original Xbox',y:2001,p:299,f:'It launched alongside Halo.'},
 {n:'A Nintendo Wii',y:2006,p:249.99,f:'It came bundled with Wii Sports.'},
 {n:'The first iPad',y:2010,p:499,f:'The base model had 16 GB of storage.'},
 {n:'The first Amazon Kindle',y:2007,p:399,f:'It sold out in about five and a half hours.'},
 {n:'A PlayStation 4',y:2013,p:399,f:'It undercut the Xbox One by $100.'},
 {n:'An Xbox One',y:2013,p:499,f:'It launched with the Kinect camera included.'},
 {n:'The first Apple Watch',y:2015,p:349,f:'A gold edition cost $10,000 and up.'},
 {n:'The first AirPods',y:2016,p:159,f:'They came out the same year Apple dropped the headphone jack.'},
 {n:'A Nintendo Switch',y:2017,p:299.99,f:'It launched with Zelda: Breath of the Wild.'},
 {n:'A month of streaming-only Netflix',y:2010,p:7.99,f:'Netflix first offered a streaming-only plan in the US in 2010.'},
 {n:'A month of Spotify Premium in the US',y:2011,p:9.99,f:'Spotify launched in the US in July 2011.'}
);
EMOJI.push(
 {c:'Movie',a:'Jaws',ok:['jaws'],e:['🏖️','🚤','🎵','🩸','🦈'],f:'Steven Spielberg\'s 1975 hit is often called the first summer blockbuster.'},
 {c:'Movie',a:'Up',ok:['up'],e:['📮','👴','🐕','🏠','🎈'],f:'Pixar\'s 2009 film opens with one of cinema\'s saddest montages.'},
 {c:'Movie',a:'Home Alone',ok:['home alone'],e:['✈️','🎄','🪤','👦','🏠'],f:'Kevin defends the house from two burglars in the 1990 film.'},
 {c:'Movie',a:'The Matrix',ok:['the matrix','matrix'],e:['🐇','📞','🕶️','🟢','💊'],f:'Neo chooses the red pill in the 1999 film.'},
 {c:'Movie',a:'Groundhog Day',ok:['groundhog day'],e:['📻','❄️','⏰','🔁','🦫'],f:'Bill Murray relives the same day over and over in the 1993 film.'},
 {c:'Movie',a:'Jurassic Park',ok:['jurassic park'],e:['🦟','🧬','🏝️','🚙','🦖'],f:'The dinosaurs were cloned from DNA found in mosquitoes in amber.'},
 {c:'Movie',a:'Shrek',ok:['shrek'],e:['🧅','🏰','🐴','🐉','🟢'],f:'Ogres have layers, like onions.'},
 {c:'Movie',a:'Cast Away',ok:['cast away','castaway'],e:['📦','✈️','🔥','🏝️','🏐'],f:'Tom Hanks\'s only companion is a volleyball named Wilson.'},
 {c:'Movie',a:'The Wizard of Oz',ok:['the wizard of oz','wizard of oz'],e:['🌪️','🏠','🦁','👠','🌈'],f:'The 1939 film switches from sepia to color when Dorothy lands in Oz.'},
 {c:'Movie',a:'Ghostbusters',ok:['ghostbusters','ghost busters'],e:['📞','🗽','🍬','🧪','👻'],f:'The 1984 film ends with a giant marshmallow man.'},
 {c:'Movie',a:'Toy Story',ok:['toy story'],e:['📦','👦','🚀','🤠','🧸'],f:'The 1995 film was the first fully computer-animated feature.'},
 {c:'Event',a:'The fall of the Berlin Wall',ok:['the fall of the berlin wall','fall of the berlin wall','berlin wall','the berlin wall'],e:['📺','🇩🇪','🔨','🎉','🧱'],f:'The wall opened on 9 November 1989.'}
);
TITLES.push('Jaws','Up','Home Alone','The Matrix','Groundhog Day','Shrek','Cast Away','The Wizard of Oz','Ghostbusters','Toy Story','The fall of the Berlin Wall','Finding Nemo','Frozen','The Lion King','Star Wars','E.T.','Gremlins','Big','Jumanji','Hook');
RANKS.push(
 {q:'Sort planets by size, largest first',it:[['Jupiter','about 140,000 km across'],['Saturn','about 116,000 km'],['Uranus','about 51,000 km'],['Earth','about 12,700 km'],['Mars','about 6,800 km']]},
 {q:'Sort rivers by length, longest first',it:[['Yangtze','about 6,300 km'],['Mississippi','about 3,700 km'],['Danube','about 2,850 km'],['Rhine','about 1,230 km'],['Thames','about 350 km']]},
 {q:'Sort mountains by height, highest first',it:[['Mount Everest','8,849 m'],['K2','8,611 m'],['Kilimanjaro','5,895 m'],['Mont Blanc','about 4,806 m'],['Mount Fuji','3,776 m']]},
 {q:'Sort animals by weight, heaviest first',it:[['Blue whale','about 150 tonnes'],['African elephant','about 6 tonnes'],['Hippopotamus','about 1.5 tonnes'],['Polar bear','about 450 kg'],['Gorilla','about 160 kg']]},
 {q:'Sort films by release year, oldest first',it:[['The Wizard of Oz','1939'],['Psycho','1960'],['Star Wars','1977'],['Jurassic Park','1993'],['Avatar','2009']]},
 {q:'Sort countries by area, largest first',it:[['Russia','about 17.1 million km²'],['Canada','about 10 million km²'],['Brazil','about 8.5 million km²'],['Australia','about 7.7 million km²'],['India','about 3.3 million km²']]},
 {q:'Sort inventions by age, oldest first',it:[['Printing press','about 1440'],['Telescope','1608'],['Telephone','1876'],['Television','1920s'],['World Wide Web','1989']]},
 {q:'Sort US states by population, largest first',it:[['California','about 39 million'],['Texas','about 30 million'],['Florida','about 22 million'],['New York','about 20 million'],['Pennsylvania','about 13 million']]}
);
CROWDS.push(45,78,118,160,205,260,318,380,450);
PCT.push(
 {q:'Out of 100 parts of the air we breathe, how many are nitrogen?',a:78,f:'Air is about 78% nitrogen and 21% oxygen.'},
 {q:'Out of 100 parts of Earth\'s fresh water, how many are frozen in ice caps and glaciers?',a:69,f:'About 69% of fresh water is locked in ice.'},
 {q:'Out of every 100 litres of water on Earth, how many are fresh water?',a:3,f:'Only about 2.5% of Earth\'s water is fresh.'},
 {q:'How much of the human genome, out of 100, do we share with chimpanzees?',a:99,f:'Humans and chimps share about 98.8% of their DNA.'},
 {q:'Out of 100 parts of the Moon\'s surface, how much can we see from Earth over time?',a:59,f:'A slight wobble lets us see about 59% of the Moon.'},
 {q:'Out of 100 parts of Earth\'s land, how much is Antarctica?',a:9,f:'Antarctica covers about 9 to 10% of Earth\'s land.'},
 {q:'Out of 100 Americans, how many live in California?',a:12,f:'About 39 million of roughly 335 million Americans live in California.'},
 {q:'Out of 100 grams of watermelon, how much is water?',a:92,f:'Watermelon is about 92% water.'},
 {q:'Out of 100 parts of the Amazon rainforest, how many are in Brazil?',a:60,f:'About 60% of the Amazon rainforest is in Brazil.'},
 {q:'Out of every 100 people in the world, how many live in Asia?',a:59,f:'About 59% of the world\'s people live in Asia.'}
);
YEARS.push(
 {y:1977,h:['Star Wars opens in cinemas','Elvis Presley dies','The Apple II computer goes on sale']},
 {y:1981,h:['MTV launches','Prince Charles marries Lady Diana','The first Space Shuttle flies']},
 {y:1986,h:['The Chernobyl nuclear disaster','The Space Shuttle Challenger breaks apart after launch','Top Gun opens in cinemas']},
 {y:1991,h:['The World Wide Web opens to the public','The Soviet Union dissolves','Nirvana releases Nevermind']},
 {y:1994,h:['Friends premieres on TV','Nelson Mandela becomes president of South Africa','The Lion King opens in cinemas']},
 {y:1998,h:['Google is founded','Titanic wins 11 Oscars','France wins its first football World Cup']},
 {y:2001,h:['Wikipedia launches','Apple releases the first iPod','Shrek opens in cinemas']},
 {y:2004,h:['Facebook launches','Athens hosts the Summer Olympics','A huge tsunami strikes the Indian Ocean']},
 {y:2008,h:['Barack Obama is elected US president','Beijing hosts the Summer Olympics','The Bitcoin white paper is published']},
 {y:2010,h:['Instagram launches','Apple releases the first iPad','The Deepwater Horizon oil spill']},
 {y:2015,h:['Adele\'s Hello breaks streaming records','Star Wars: The Force Awakens opens','The US Supreme Court legalizes same-sex marriage nationwide']},
 {y:2016,h:['Pokémon Go becomes a worldwide craze','The UK votes to leave the EU','Rio de Janeiro hosts the Summer Olympics']},
 {y:2019,h:['Notre-Dame cathedral catches fire','Scientists show the first image of a black hole','Avengers: Endgame becomes the top-grossing film']}
);
ODD.push(
 {it:['Dolphin','Whale','Shark','Seal','Manatee'],a:'Shark',why:['It is a fish, not a mammal','It lives in the ocean','It has fins','It eats meat'],w:0},
 {it:['Mozart','Beethoven','Bach','Picasso','Chopin'],a:'Picasso',why:['He was a painter, not a composer','He was deaf','He wrote operas','He was born in Austria'],w:0},
 {it:['Mercury','Copper','Iron','Oxygen','Gold'],a:'Oxygen',why:['It is not a metal','It is magnetic','It is liquid at room temperature','It is a precious metal'],w:0},
 {it:['Python','Java','Ruby','Excel','Swift'],a:'Excel',why:['It is not a programming language','It is named after a gemstone','It was made by Apple','It is named after an island'],w:0},
 {it:['Rome','Paris','Venice','Milan','Florence'],a:'Paris',why:['It is not in Italy','It is built on canals','It is on the coast','It co-hosted the 2026 Winter Olympics'],w:0},
 {it:['Square','Rectangle','Rhombus','Triangle','Trapezoid'],a:'Triangle',why:['It does not have four sides','All its sides are equal','It has curved sides','It has no corners'],w:0},
 {it:['Neptune','Uranus','Saturn','Jupiter','Mars'],a:'Mars',why:['It is a rocky planet, not a giant','It has rings','It is the largest planet','It has no moons'],w:0},
 {it:['Lion','Tiger','Leopard','Hyena','Jaguar'],a:'Hyena',why:['It is not a member of the cat family','It is the largest cat','It lives in South America','It is a pet'],w:0},
 {it:['Euro','Dollar','Yen','Pound','Bitcoin'],a:'Bitcoin',why:['No government issues it','It is used in Japan','It is the oldest currency still in use','Its notes show a king or queen'],w:0}
);
LINKS.splice(LINKS.findIndex(l=>l[0]==='Cup'),1);
LINKS.push(['Butter','Ball','fly'],['Cheese','Walk','cake'],['Air','Hole','port'],['Silk','Hole','worm'],['Pass','Play','word'],['Snow','Park','ball'],['Fire','Shop','work'],['Sea','Fish','shell'],['Pop','Field','corn'],['Bed','Line','time'],['Head','Wagon','band'],['Wild','Fly','fire'],['Bath','Mate','room'],['Rattle','Skin','snake'],['Note','Mark','book'],['Grand','Hood','father'],['Week','Note','end'],['Day','House','light']);
EVENTS.push(['The first modern Olympic Games',1896],['The first Nobel Prizes are awarded',1901],['The Wright brothers\' first flight',1903],['The Titanic sinks',1912],['World War I begins',1914],['Mickey Mouse debuts in Steamboat Willie',1928],['The attack on Pearl Harbor',1941],['World War II ends',1945],['The structure of DNA is described',1953],['The Hubble Space Telescope launches',1990],['Amazon is founded',1994],['Dolly the sheep is cloned',1996],['NASA\'s Curiosity rover lands on Mars',2012],['The UK votes to leave the EU',2016]);
ZOOM.push(['🦔','Hedgehog'],['🍓','Strawberry'],['🦒','Giraffe'],['🥥','Coconut'],['🏀','Basketball'],['🌽','Corn'],['🦚','Peacock'],['🥨','Pretzel'],['🐝','Bee'],['🍄','Mushroom'],['🦩','Flamingo'],['🧲','Magnet'],['🎻','Violin'],['🐢','Turtle'],['🍩','Donut',['doughnut']],['🥝','Kiwi',['kiwi fruit','kiwifruit']],['🪐','Saturn',['planet']]);
OBJ_LIST.push('Coconut','Pretzel','Bee','Mushroom','Flamingo','Magnet','Donut','Saturn','Jellyfish','Lemon','Avocado','Owl','Parrot','Crab','Lobster','Anchor','Compass','Trumpet','Banana','Grapes');
/* Majority Rules: real YouGov results (U.S. adults). Shares as reported; they may not add to 100. */
SOUNDS.push(
 {id:'ball',a:'Bouncing ball',cat:'Object',ok:['bouncing ball','ball bouncing','ball','basketball','ping pong ball','ping pong','table tennis ball','bouncy ball'],ch:['Bouncing ball','Footsteps','Hammering','Woodpecker']},
 {id:'clap',a:'Applause',cat:'Person',ok:['applause','clapping','people clapping','audience clapping','crowd clapping','claps','clap'],ch:['Applause','Rain','Fire crackling','Popcorn popping']},
 {id:'reverse',a:'Truck reversing',cat:'Machine',ok:['truck reversing','reversing truck','truck backing up','backup beeper','reversing beeper','reverse alarm','reversing lorry','lorry reversing','backup alarm'],ch:['Truck reversing','Smoke alarm','Microwave beeping','Alarm clock']},
 {id:'monitor',a:'Heart monitor',cat:'Machine',ok:['heart monitor','hospital monitor','ecg','ekg','heart rate monitor','cardiac monitor','hospital machine'],ch:['Heart monitor','Microwave beeping','Sonar','Alarm clock']},
 {id:'crickets',a:'Crickets',cat:'Nature',ok:['crickets','cricket','crickets chirping','cricket chirping','chirping crickets'],ch:['Crickets','Birds singing','Frogs croaking','Cicadas']},
 {id:'heli',a:'Helicopter',cat:'Machine',ok:['helicopter','chopper','helicopter flying','helicopter blades'],ch:['Helicopter','Lawn mower','Washing machine','Train']}
);
MAJ.length=0;
const YG25={src:'YouGov plc, 2025, © All rights reserved',url:'https://yougov.com/en-us/articles/53202-accounting-for-taste-12-food-fights-that-split-americans'};
const YG23T={src:'YouGov plc, 2023, © All rights reserved',url:'https://yougov.com/en-us/articles/45245-toilet-talk-polling-americans-potty-preferences'};
const YG23P={src:'YouGov plc, 2023, © All rights reserved',url:'https://yougov.com/en-us/articles/45715-americans-favorite-pizza-topping-pepperoni-poll'};
MAJ.push(
 {...YG25,q:'Is chili a soup, a stew, or neither?',o:[['Stew',60],['Neither',23],['Soup',18]]},
 {...YG25,qid:'hotdog',q:'Is a hot dog a sandwich?',o:[['No',53],['Yes',40]]},
 {...YG25,q:'Is a hamburger a sandwich?',o:[['Yes',73],['No',23]]},
 {...YG25,q:'How should a sandwich be cut?',o:[['Diagonally',49],['Straight down the middle',29],['No preference',22]]},
 {...YG25,q:'Is coleslaw a salad?',o:[['Yes',67],['No',25]]},
 {...YG25,q:'Ketchup on eggs?',o:[['Dislike or hate it',57],['Like or love it',32]]},
 {...YG25,q:'Pineapple on pizza?',o:[['Like or love it',48],['Dislike or hate it',44]]},
 {...YG25,q:'Leftover pizza: warmed up or cold?',o:[['Warmed up',65],['Cold',28]]},
 {...YG25,q:'Brownies: from the edge or the center of the pan?',o:[['Edge',45],['Center',39]]},
 {...YG25,q:'Cereal or milk first?',o:[['Cereal first',93],['Milk first',4]]},
 {...YG25,q:'Should you rinse rice before cooking it?',o:[['Yes',53],['No',29]]},
 {...YG23T,qid:'tp',q:'Toilet paper: over or under?',o:[['Over',57],['No preference',24],['Under',14]]},
 {...YG23T,q:'Do you fold toilet paper or wad it up?',o:[['Fold it',44],['Wad it up',22]]},
 {...YG23T,q:'Flush with the toilet lid up or down?',o:[['Up',44],['Down',27],['It varies',22]]},
 {...YG23T,q:'How often do you look at your phone on the toilet?',o:[['Often or always',29],['Sometimes',26],['Never',25],['Rarely',20]]},
 {...YG23T,q:'Public toilets: sit or squat?',o:[['Usually sit',63],['Squat',21],['Never use them',9]]},
 {...YG23T,q:'Which bathroom usually has the longer line?',o:[['Women\'s',71],['About the same',15],['Men\'s',5]]},
 {...YG23T,q:'Out with a group and need the bathroom. What do you do?',o:[['Say where I\'m going',57],['Say I\'m leaving, not where',28],['Just get up and go',10]]},
 {...YG23P,q:'Favorite pizza topping?',o:[['Pepperoni',24],['Sausage',13],['Extra cheese',11],['Mushrooms',9]]}
);


/* ---------- content pack 2: real recorded sounds (all CC0, from Freesound) ---------- */
SOUNDS.push(
 {id:'dog',a:'Dog barking',cat:'Animal',ok:['dog','dog barking','barking dog','barking','dogs barking','bark','puppy'],ch:['Dog barking','Seal','Goose honking','Fox']},
 {id:'cat',a:'Cat purring',cat:'Animal',ok:['cat','cat purring','purring','purring cat','purr','kitten','kitten purring'],ch:['Cat purring','Snoring','Engine idling','Electric razor']},
 {id:'train',a:'Train passing',cat:'Machine',ok:['train','train passing','passing train','subway','metro','tram','railway','commuter train','train going by'],ch:['Train passing','Thunder','Truck on a highway','Wind']},
 {id:'vacuum',a:'Vacuum cleaner',cat:'Machine',ok:['vacuum','vacuum cleaner','hoover','hoovering','vacuuming','hair dryer','hairdryer'],ch:['Vacuum cleaner','Lawn mower','Hair dryer','Jet engine']},
 {id:'typing',a:'Typing on a keyboard',cat:'Person',ok:['typing','typing on a keyboard','keyboard','keyboard typing','computer keyboard','typewriter','someone typing'],ch:['Typing on a keyboard','Rain on a window','Popcorn popping','Ticking clock']},
 {id:'steps',a:'Footsteps',cat:'Person',ok:['footsteps','footstep','walking','someone walking','steps','person walking','shoes walking'],ch:['Footsteps','Heartbeat','Horse trotting','Knocking on a door']},
 {id:'thunder',a:'Thunder',cat:'Nature',ok:['thunder','thunderstorm','storm','lightning','thunder clap','thunderclap'],ch:['Thunder','Fireworks','Train passing','Avalanche']},
 {id:'kettle',a:'Whistling kettle',cat:'Object',ok:['kettle','whistling kettle','kettle whistle','kettle boiling','teapot','whistling teapot','tea kettle','boiling kettle'],ch:['Whistling kettle','Train whistle','Referee whistle','Steam engine']},
 {id:'horn',a:'Car horn',cat:'Machine',ok:['car horn','horn','honking','car honking','beeping horn','honk'],ch:['Car horn','Goose honking','Ship horn','Bicycle bell']},
 {id:'church',a:'Church bell',cat:'Place',ok:['church bell','church bells','bell','bells','bell tower','church','cathedral bell','clock tower'],ch:['Church bell','Doorbell','Gong','School bell']},
 {id:'bowling',a:'Bowling strike',cat:'Place',ok:['bowling','bowling strike','bowling alley','bowling pins','bowling ball','strike'],ch:['Bowling strike','Car crash','Dishes breaking','Thunder']},
 {id:'grinder',a:'Coffee grinder',cat:'Machine',ok:['coffee grinder','grinding coffee','coffee','grinder','grinding beans','coffee beans','blender','pepper grinder'],ch:['Coffee grinder','Blender','Electric drill','Garbage disposal']},
 {id:'frog',a:'Frog croaking',cat:'Animal',ok:['frog','frogs','frog croaking','croaking','toad','frogs croaking','toads'],ch:['Frog croaking','Duck quacking','Crickets','Woodpecker']},
 {id:'smoke',a:'Smoke alarm',cat:'Machine',ok:['smoke alarm','smoke detector','fire alarm','alarm','smoke alarm beeping','carbon monoxide alarm'],ch:['Smoke alarm','Alarm clock','Truck reversing','Microwave beeping']},
 {id:'register',a:'Cash register',cat:'Machine',ok:['cash register','till','register','cha ching','cash drawer','checkout','till opening'],ch:['Cash register','Bicycle bell','Slot machine','Typewriter']},
 {id:'popcorn',a:'Popcorn popping',cat:'Object',ok:['popcorn','popcorn popping','popping corn','corn popping','making popcorn'],ch:['Popcorn popping','Fire crackling','Rain on a roof','Bubble wrap popping']},
 {id:'rooster',a:'Rooster crowing',cat:'Animal',ok:['rooster','rooster crowing','chicken','chickens','cockerel','cock','farm','hen','hens','cock a doodle doo'],ch:['Rooster crowing','Goose honking','Peacock','Donkey']},
 {id:'chainsaw',a:'Chainsaw',cat:'Machine',ok:['chainsaw','chain saw','saw','motorbike','dirt bike','leaf blower'],ch:['Chainsaw','Motorbike','Lawn mower','Leaf blower']},
 {id:'zipper',a:'Zipper',cat:'Object',ok:['zipper','zip','zipping','unzipping','zipping a jacket','zipper being zipped','fly'],ch:['Zipper','Tearing paper','Velcro','Ripping fabric']},
 {id:'toilet',a:'Toilet flushing',cat:'Object',ok:['toilet','toilet flushing','flush','flushing toilet','toilet flush','flushing'],ch:['Toilet flushing','Waterfall','Washing machine draining','Dishwasher']},
 {id:'can',a:'Soda can opening',cat:'Object',ok:['soda can','can opening','opening a can','soda','can of soda','pop can','beer can','can','fizzy drink','coke can'],ch:['Soda can opening','Bottle cap','Lighter flicking','Bubble wrap popping']},
 {id:'shutter',a:'Camera shutter',cat:'Object',ok:['camera','camera shutter','shutter','taking a photo','taking a picture','photo','camera click','camera flash'],ch:['Camera shutter','Stapler','Light switch','Gun cocking']},
 {id:'horse',a:'Horse galloping',cat:'Animal',ok:['horse','horses','horse galloping','galloping','gallop','horse running','hooves','horse trotting'],ch:['Horse galloping','Coconut shells','Drum roll','Footsteps']},
 {id:'cow',a:'Cow mooing',cat:'Animal',ok:['cow','cows','cow mooing','moo','mooing','cattle','bull'],ch:['Cow mooing','Foghorn','Tuba','Elephant']}
);
SOUND_LIST.push('Train passing','Whistling kettle','Church bell','Bowling strike','Smoke alarm','Cash register','Rooster crowing','Chainsaw','Zipper','Toilet flushing','Soda can opening','Camera shutter','Horse galloping','Cow mooing','Bouncing ball','Heart monitor','Crickets','Leaf blower','Hair dryer','Blender','Motorbike');
{const c=SOUNDS.find(s=>s.id==='clap');c.a='Applause';c.ok.push('cheering','crowd cheering','cheering crowd','crowd','audience','clapping and cheering');}
{const m=SOUNDS.find(s=>s.id==='micro');m.ok.push('beeping','beep','beeps');}
/* recorded clip for every sound: file path (hashed so the answer isn't in the URL) + credit */
const SOUND_FILES={"phone":{"f":"/s/1c59935520.mp3","by":"transitking","t":"telephonering.wav","u":"https://freesound.org/people/transitking/sounds/15826/"},"siren":{"f":"/s/4416866b70.mp3","by":"MultiMax2121","t":"Police siren.mp3","u":"https://freesound.org/people/MultiMax2121/sounds/156869/"},"heart":{"f":"/s/b8fa0e4864.mp3","by":"greyseraphim","t":"heart beat.mp3","u":"https://freesound.org/people/greyseraphim/sounds/21409/"},"clock":{"f":"/s/4a5a7013fa.mp3","by":"Mortifreshman","t":"Clock ticking","u":"https://freesound.org/people/Mortifreshman/sounds/237210/"},"micro":{"f":"/s/c2c0d51826.mp3","by":"photogtony","t":"microwave beep.wav","u":"https://freesound.org/people/photogtony/sounds/242006/"},"bell":{"f":"/s/a4aefcf8da.mp3","by":"guitarguy1985","t":"doorbell2.wav","u":"https://freesound.org/people/guitarguy1985/sounds/69385/"},"waves":{"f":"/s/f8fd8409e4.mp3","by":"szegvari","t":"Water wave Beach Field-recording 200815_0036.wav","u":"https://freesound.org/people/szegvari/sounds/530699/"},"drip":{"f":"/s/683644a68b.mp3","by":"ftpalad","t":"Water Dripping on Water.aif","u":"https://freesound.org/people/ftpalad/sounds/119938/"},"ball":{"f":"/s/8003622217.mp3","by":"cribbler","t":"Basketball bounce.WAV","u":"https://freesound.org/people/cribbler/sounds/396309/"},"clap":{"f":"/s/fa344d92ae.mp3","by":"AlaskaRobotics","t":"cheering and clapping crowd 1","u":"https://freesound.org/people/AlaskaRobotics/sounds/221568/"},"reverse":{"f":"/s/b06706515e.mp3","by":"Qvantor","t":"Truck Reversing Beeps","u":"https://freesound.org/people/Qvantor/sounds/882933/"},"monitor":{"f":"/s/146b9047c7.mp3","by":"samfk360","t":"Heart Monitor Beep","u":"https://freesound.org/people/samfk360/sounds/148897/"},"crickets":{"f":"/s/2a35c744cc.mp3","by":"FreethinkerAnon","t":"crickets","u":"https://freesound.org/people/FreethinkerAnon/sounds/129678/"},"heli":{"f":"/s/3803d04dd4.mp3","by":"bzamecnik","t":"Powerful helicopter sound Bell 407 OK-ALB","u":"https://freesound.org/people/bzamecnik/sounds/348991/"},"dog":{"f":"/s/5df235cc11.mp3","by":"SuperStudioBR","t":"Barking Dog","u":"https://freesound.org/people/SuperStudioBR/sounds/180977/"},"cat":{"f":"/s/3a9f179c47.mp3","by":"cubilon","t":"Cat purring","u":"https://freesound.org/people/cubilon/sounds/130968/"},"train":{"f":"/s/b822e2243e.mp3","by":"PirateScottie","t":"Commuter train passing.mp3","u":"https://freesound.org/people/PirateScottie/sounds/608267/"},"vacuum":{"f":"/s/cb66a57c46.mp3","by":"sundet7","t":"vacuum cleaner.wav","u":"https://freesound.org/people/sundet7/sounds/194680/"},"typing":{"f":"/s/47149fdf34.mp3","by":"Trollarch2","t":"Keyboard Typing","u":"https://freesound.org/people/Trollarch2/sounds/331656/"},"steps":{"f":"/s/91ccd7f63f.mp3","by":"JohnsonBrandEditing","t":"Walking on pavement.wav","u":"https://freesound.org/people/JohnsonBrandEditing/sounds/244310/"},"thunder":{"f":"/s/2e24a84307.mp3","by":"lennyboy","t":"Thunder.ogg","u":"https://freesound.org/people/lennyboy/sounds/244053/"},"kettle":{"f":"/s/74e0441447.mp3","by":"keweldog","t":"whistling teapot.wav","u":"https://freesound.org/people/keweldog/sounds/181718/"},"horn":{"f":"/s/7019c8289a.mp3","by":"keweldog","t":"car horn.wav","u":"https://freesound.org/people/keweldog/sounds/182474/"},"church":{"f":"/s/74a75551a1.mp3","by":"Audeption","t":"Church bell.wav","u":"https://freesound.org/people/Audeption/sounds/425172/"},"bowling":{"f":"/s/e5cd8ed261.mp3","by":"Yarmonics","t":"B_2 Bowling ball striking pins.wav","u":"https://freesound.org/people/Yarmonics/sounds/441856/"},"grinder":{"f":"/s/0a0235c70e.mp3","by":"ToddBradley","t":"grinding beans.wav","u":"https://freesound.org/people/ToddBradley/sounds/32913/"},"frog":{"f":"/s/1d1b00fb1b.mp3","by":"shaunhillyard","t":"Frog Croaking (UK Common Frog)","u":"https://freesound.org/people/shaunhillyard/sounds/532235/"},"smoke":{"f":"/s/85fb825743.mp3","by":"SpliceSound","t":"Smoke detector alarm, close perspective.wav","u":"https://freesound.org/people/SpliceSound/sounds/369848/"},"register":{"f":"/s/48db395e1f.mp3","by":"Zott820","t":"Cash Register Purchase","u":"https://freesound.org/people/Zott820/sounds/209578/"},"popcorn":{"f":"/s/a953719b33.mp3","by":"Kevinflo","t":"Popcorn Real.wav","u":"https://freesound.org/people/Kevinflo/sounds/91262/"},"rooster":{"f":"/s/86f06a05cf.mp3","by":"evsecrets","t":"Chickens clucking and rooster with cockadoodledoo.wav","u":"https://freesound.org/people/evsecrets/sounds/346961/"},"chainsaw":{"f":"/s/5c6432a2da.mp3","by":"esperri","t":"Chainsaw.wav","u":"https://freesound.org/people/esperri/sounds/118972/"},"zipper":{"f":"/s/f5fac564ab.mp3","by":"Tee_Hee_Tummy_Tums","t":"Zipper.aif","u":"https://freesound.org/people/Tee_Hee_Tummy_Tums/sounds/263039/"},"toilet":{"f":"/s/6f670665a0.mp3","by":"lorenzgillner","t":"Toilet Flushing","u":"https://freesound.org/people/lorenzgillner/sounds/274448/"},"can":{"f":"/s/993dfc425f.mp3","by":"michorvath","t":"Opening a can of soda","u":"https://freesound.org/people/michorvath/sounds/386887/"},"shutter":{"f":"/s/d3adbb742d.mp3","by":"montclairguy","t":"Camera shutter and flash combined","u":"https://freesound.org/people/montclairguy/sounds/353044/"},"horse":{"f":"/s/d53325216a.mp3","by":"Max_Headroom","t":"Horse Galloping.wav","u":"https://freesound.org/people/Max_Headroom/sounds/175356/"},"cow":{"f":"/s/629a51e6cd.mp3","by":"JosephSardin","t":"Cow moos","u":"https://freesound.org/people/JosephSardin/sounds/177253/"}};
for(const s of SOUNDS){const f=SOUND_FILES[s.id];if(f){s.f=f.f;s.cr={by:f.by,u:f.u}}}

export {SOUND_FILES,VOTEQ,SOUNDS,PRICES,EMOJI,RANKS,MAJ,CROWDS,PCT,YEARS,ODD,LINKS,EVENTS,ZOOM};

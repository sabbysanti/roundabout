/* ---------- puzzle data (prototype samples) ---------- */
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
 {q:'Out of 100 bones in an adult skeleton, how many are in the hands and feet?',a:52,f:'106 of the 206 bones in an adult are in the hands and feet.'}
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
export {VOTEQ,SOUNDS,PRICES,EMOJI,RANKS,MAJ,CROWDS,PCT,YEARS,ODD,LINKS,EVENTS,ZOOM};

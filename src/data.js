// Dark companion data. Every item carries `ep` = "S.E" — the episode that unlocks it.
// `until` = episode at which the item is superseded (shown struck through with `later`).
// Rule: when unsure whether something is a spoiler, it is gated later or left out.

const EPISODES = [
  // Season 1
  ["1.1","Secrets"],["1.2","Lies"],["1.3","Past and Present"],["1.4","Double Lives"],["1.5","Truths"],
  ["1.6","Sic Mundus Creatus Est"],["1.7","Crossroads"],["1.8","As You Sow, so You Shall Reap"],
  ["1.9","Everything Is Now"],["1.10","Alpha and Omega"],
  // Season 2
  ["2.1","Beginnings and Endings"],["2.2","Dark Matter"],["2.3","Ghosts"],["2.4","The Travelers"],
  ["2.5","Lost and Found"],["2.6","An Endless Cycle"],["2.7","The White Devil"],["2.8","Endings and Beginnings"],
  // Season 3
  ["3.1","Deja-vu"],["3.2","The Survivors"],["3.3","Adam and Eva"],["3.4","The Origin"],
  ["3.5","Life and Death"],["3.6","Light and Shadow"],["3.7","Between the Time"],["3.8","The Paradise"]
];

const FAMILIES = {
  kahnwald:  {name:"Kahnwald",  color:"#E3B43C"},
  nielsen:   {name:"Nielsen",   color:"#5E93C4"},
  tiedemann: {name:"Tiedemann", color:"#A585D6"},
  doppler:   {name:"Doppler",   color:"#6FAF7A"},
  tannhaus:  {name:"Tannhaus",  color:"#C98A55"},
  albers:    {name:"Albers",    color:"#4FB3AE"},
  obendorf:  {name:"Obendorf",  color:"#9AA3AB"},
  others:    {name:"Others",    color:"#8C949C"},
  unknown:   {name:"Unidentified", color:"#D9D9D9"},
  otherworld:{name:"Other world", color:"#E07A9A"}
};

// pos: [column, generation row 0-3]  posFrom: [{ep, pos}] to move a node once its truth is revealed.
const CHARACTERS = [
  // ---------- Unidentified / mystery personas (placed apart so position never hints) ----------
  {id:"kidnapper", name:"The hooded figure", fam:"unknown", ep:"1.1", role:[{ep:"1.1", t:"Unidentified figure holding Erik captive"}], pos:[0,1],
    bio:[
      {ep:"1.1", t:"A hooded figure holds Erik Obendorf in a strange room with an electric-chair-like device."},
      {ep:"1.4", t:"A hooded man stops Yasin on his way to school: \"Noah sent me.\""}
    ]},
  {id:"stranger", name:"The Stranger", fam:"unknown", ep:"1.2", role:[{ep:"1.2", t:"Mysterious guest at the Waldhotel"},{ep:"1.10", t:"Jonas, grown up, from the future"}], pos:[0,2],
    bio:[
      {ep:"1.2", t:"A scarred man with a briefcase and a brass device. Checks into Regina's hotel (room 8) and covers the walls with notes about time, black holes and myth."},
      {ep:"1.4", t:"Watches Jonas slip past the cave barrier."},
      {ep:"1.5", t:"Asks Regina to pass a package to Jonas. Visits clockmaker Tannhaus in 1986."},
      {ep:"1.8", t:"Tells Tannhaus he came from the future through a wormhole in Winden and wants to destroy it."},
      {ep:"1.10", t:"Loads Cesium-137 from the plant's barrels into his device at Tannhaus's shop, to destroy the wormhole.", until:"2.1", later:"It didn't work: the passage was only closed, and he is stranded."},
      {ep:"2.1", t:"Stops Hannah's suicide attempt and shows her who he is."},
      {ep:"2.8", t:"Locks Martha in the bunker on apocalypse day, saying her death is his fault."},
      {ep:"3.1", t:"In 1888, working on a machine with Bartosz, Magnus and Franziska."},
      {ep:"3.7", t:"Burned by the God particle in 1890. The scars begin."}
    ]},
  {id:"oldclaudia", name:"The old woman", fam:"unknown", ep:"1.10", role:[{ep:"1.10", t:"White-haired woman giving orders in the bunker"},{ep:"2.2", t:"Claudia Tiedemann, older; a time traveller"}], pos:[1,0],
    bio:[
      {ep:"1.10", t:"A white-haired woman called Claudia directs Peter and Tronte in the bunker. Noah tells Bartosz she is his enemy."},
      {ep:"2.2", t:"Reveals herself to the 1987 Claudia Tiedemann as her older self."},
      {ep:"2.3", t:"Shot by Noah in the Doppler cabin in 1954."},
      {ep:"2.7", t:"Helge calls her \"the White Devil\"."}
    ]},
  {id:"soldier", name:"The masked soldier", fam:"unknown", ep:"1.10", job:[{ep:"1.10", t:"Soldier"}], role:[{ep:"1.10", t:"Soldier in the ruins of 2052"},{ep:"2.1", t:"Elisabeth Doppler, grown up, in 2052"}], pos:[1,3],
    bio:[{ep:"1.10", t:"A soldier in 2052 who knocks Jonas out: \"Welcome to the future.\""}]},
  {id:"adam", name:"Adam", fam:"unknown", ep:"2.1", job:[{ep:"2.1", t:"Leader of Sic Mundus"}], role:[{ep:"2.1", t:"Scarred leader of Sic Mundus (1921)"},{ep:"2.4", t:"Jonas, very old; leader of Sic Mundus"}], pos:[0,0],
    bio:[
      {ep:"2.1", t:"Heavily scarred leader of Sic Mundus. Says the apocalypse must happen, like burning a forest so new trees can grow."},
      {ep:"2.4", t:"Opens his collar to show Jonas the scar: \"I am you.\""},
      {ep:"2.5", t:"Says the God particle can send Jonas back to stop Michael's suicide.", until:"2.6", later:"Claudia: Adam lied. Jonas's visit is what causes the suicide."},
      {ep:"2.8", t:"Shoots Martha on apocalypse day."},
      {ep:"3.4", t:"Tells the time-travelling Martha her unborn son is \"the Origin\"."},
      {ep:"3.6", t:"Believes both apocalypses together can destroy the Origin and end the knot.", until:"3.7", later:"It fails: nothing changes."},
      {ep:"3.8", t:"Learns the truth from Claudia and gives Jonas the way out. Fades with Eva."}
    ]},
  {id:"unknown", name:"The Unknown", fam:"unknown", ep:"3.1", role:[{ep:"3.1", t:"Scarred man, seen at three ages"},{ep:"3.8", t:"Jonas and Martha's son: the Origin"}], pos:[0,3],
    bio:[
      {ep:"3.1", t:"Three men with the same cleft-lip scar, at three ages. They kill Bernd Doppler for the plant's master key."},
      {ep:"3.2", t:"Kills Claudia's secretary Jasmin."},
      {ep:"3.4", t:"In 1954 gives young Tronte his missing mother's bracelet, and forces the town hall to sign the plant's building permit at gunpoint."},
      {ep:"3.6", t:"Triggers the June 21, 1986 incident at the plants in both worlds."},
      {ep:"3.8", t:"Jonas and Martha's son: the Origin. The youngest hugs Martha."}
    ]},
  {id:"silja", name:"Silja", fam:"unknown", ep:"2.1", role:[{ep:"2.1", t:"Teen sign-language interpreter for Elisabeth (2052)"},{ep:"3.7", t:"Hannah and Egon's daughter"}], pos:[1,2], posFrom:[{ep:"3.7", pos:[9.25,3]}],
    bio:[
      {ep:"2.1", t:"A teenage girl among the survivors in 2052 who interprets sign language for Elisabeth."},
      {ep:"2.2", t:"Secretly frees Jonas after he's caught in the forbidden zone."},
      {ep:"3.4", t:"In 2053 she hugs Agnes goodbye before Agnes enters the God particle."},
      {ep:"3.6", t:"One of Adam's followers in 2053."},
      {ep:"3.7", t:"Hannah's daughter by Egon. Travels to 1890, meets Bartosz, and has Hanno (Noah) and later Agnes. Dies giving birth to Agnes."}
    ]},

  // ---------- Tannhaus ----------
  {id:"tannhaus", name:"H.G. Tannhaus", fam:"tannhaus", ep:"1.3", job:[{ep:"1.3", t:"Clockmaker"}], role:[{ep:"1.3", t:"Clockmaker; author of a book on time travel"}], pos:[3,0],
    bio:[
      {ep:"1.3", t:"An old clockmaker in 1986. Finishes a brass device identical to the Stranger's."},
      {ep:"1.8", t:"Explains wormholes, the triquetra and the 33-year cycle to the Stranger. Builds a second machine."},
      {ep:"1.9", t:"In 1953, an elderly woman asks the young Tannhaus to build a time machine."},
      {ep:"2.1", t:"Charlotte's grandfather.", until:"2.5", later:"Not her biological grandfather: he raised her."},
      {ep:"2.3", t:"His book existed before he wrote it: he got it from an old woman."},
      {ep:"3.5", t:"His son, daughter-in-law and granddaughter died in a car crash; the granddaughter's body was never found."},
      {ep:"3.8", t:"His son Marek, daughter-in-law Sonja and granddaughter died in 1971. Trying to undo their deaths, he split the origin world into two."}
    ]},
  {id:"marek", name:"Marek Tannhaus", fam:"tannhaus", ep:"3.8", role:[{ep:"3.8", t:"Tannhaus's son (origin world)"}], pos:[2.5,1],
    bio:[{ep:"3.8", t:"Tannhaus's son in the origin world. Jonas and Martha stop his car on the night of the crash."}]},
  {id:"sonja", name:"Sonja Tannhaus", fam:"tannhaus", ep:"3.8", role:[{ep:"3.8", t:"Marek's wife (origin world)"}], pos:[3.5,1],
    bio:[{ep:"3.8", t:"Marek's wife, origin world."}]},
  {id:"charlotte_o", name:"Charlotte Tannhaus", fam:"tannhaus", ep:"3.8", role:[{ep:"3.8", t:"Marek and Sonja's baby (origin world)"}], pos:[3,2],
    bio:[{ep:"3.8", t:"Marek and Sonja's baby daughter in the origin world."}]},

  // ---------- Doppler ----------
  {id:"bernd", name:"Bernd Doppler", fam:"doppler", ep:"1.3", job:[{ep:"1.3", t:"Plant director"}], role:[{ep:"1.3", t:"Retiring director of the Winden power plant (1986)"}], pos:[5,0],
    bio:[
      {ep:"1.3", t:"Retiring plant director in 1986. Hid yellow barrels of waste in the caves after a summer incident."},
      {ep:"1.8", t:"In 1953, Helge's father: pushing the new plant as \"The Energy of the Future\"."},
      {ep:"2.5", t:"Shows Claudia data: the 1986 incident matches the Higgs mechanism."},
      {ep:"3.1", t:"Strangled in 1987 by the scarred man, who takes his master key."}
    ]},
  {id:"greta", name:"Greta Doppler", fam:"doppler", ep:"1.8", role:[{ep:"1.8", t:"Helge's strict mother (1953)"}], pos:[6,0],
    bio:[{ep:"1.8", t:"Helge's strict mother in 1953."},{ep:"1.9", t:"Confesses to the pastor that she prayed for Helge to be taken, unsure he was her husband's child."},{ep:"3.2", t:"Helge's real father was Anatol Veliev."}]},
  {id:"helge", name:"Helge Doppler", fam:"doppler", ep:"1.1", job:[{ep:"1.3", t:"Plant security guard"}], role:[{ep:"1.1", t:"Peter's father; old man in a care home"},{ep:"1.3", t:"Peter's father; plant security guard in 1986"}], pos:[5.5,1],
    bio:[
      {ep:"1.1", t:"Peter's father, in a nursing home with dementia and a damaged ear. Warns: \"It's going to happen again.\""},
      {ep:"1.3", t:"A security guard at the plant in 1986; Claudia's old friend."},
      {ep:"1.7", t:"In 1986 he is the hooded kidnapper, working with Noah. Old Helge says he remembers everything."},
      {ep:"1.8", t:"As a boy in 1953, beaten with a rock by Ulrich and left in the bunker."},
      {ep:"1.10", t:"Old Helge travels to 1986 and dies in a car crash with his younger self. Young Helge (1953) is swept to 1986."},
      {ep:"2.3", t:"Returns home in 1954 after seven months, silent."},
      {ep:"2.7", t:"Calls the dead old woman \"the White Devil\"."},
      {ep:"3.3", t:"In the other world, confesses to killing Mads."}
    ]},
  {id:"peter", name:"Peter Doppler", fam:"doppler", ep:"1.1", job:[{ep:"1.1", t:"Therapist"}], role:[{ep:"1.1", t:"Therapist; Charlotte's husband"}], pos:[5,2],
    bio:[
      {ep:"1.1", t:"Jonas's therapist, Charlotte's husband, Helge's son."},
      {ep:"1.4", t:"Sleeps apart from Charlotte since she learned he'd visited Bernadette. Lies about where he was the night Mikkel vanished.", until:"1.10", later:"He was in the bunker when a dead boy (Mads) fell through a flash of light."},
      {ep:"1.10", t:"Secretly visits Benni. Works with Tronte on Claudia's instructions."},
      {ep:"2.4", t:"Says he and Tronte planned for these events with Claudia."},
      {ep:"3.1", t:"In the other world, he's a priest."},
      {ep:"3.5", t:"Met teen Charlotte in 1987 when he came to Winden to find his father. Killed by an attacker in 2020."}
    ]},
  {id:"charlotte", name:"Charlotte Doppler", fam:"doppler", ep:"1.1", job:[{ep:"1.1", t:"Police chief"}], role:[{ep:"1.1", t:"Winden's police chief"}], pos:[6,2],
    bio:[
      {ep:"1.1", t:"Winden's police chief. Peter's wife."},
      {ep:"1.3", t:"As a teen in 1986, sketches dead birds in the forest."},
      {ep:"2.5", t:"Noah tells her he is her father."},
      {ep:"2.8", t:"Elisabeth's daughter, and also her mother."},
      {ep:"3.2", t:"Survived the apocalypse by crossing to 2053."},
      {ep:"3.7", t:"Taken as a newborn from 2041 by Elisabeth and left with Tannhaus."}
    ]},
  {id:"franziska", name:"Franziska Doppler", fam:"doppler", ep:"1.1", role:[{ep:"1.1", t:"Peter and Charlotte's elder daughter"}], pos:[5,3],
    bio:[
      {ep:"1.1", t:"Peter and Charlotte's elder daughter; steals the teens' drug stash."},
      {ep:"1.4", t:"Keeps a hidden cash stash; sleeps with Magnus."},
      {ep:"2.2", t:"Has been supplying hormones to Benni."},
      {ep:"2.8", t:"An older Franziska serves Sic Mundus."},
      {ep:"3.1", t:"In the other world she is deaf."}
    ]},
  {id:"elisabeth", name:"Elisabeth Doppler", fam:"doppler", ep:"1.4", job:[{ep:"2.1", t:"Survivors' leader (2052)"}], role:[{ep:"1.4", t:"Peter and Charlotte's deaf younger daughter"},{ep:"2.1", t:"Deaf Doppler daughter; leads the survivors in 2052"}], pos:[6,3],
    bio:[
      {ep:"1.4", t:"Charlotte and Peter's deaf younger daughter. Meets a man named Noah who gives her a pocket watch."},
      {ep:"2.1", t:"In 2052 she leads the survivors near the forbidden zone."},
      {ep:"2.8", t:"Finds polaroids of herself, Noah and their baby, Charlotte."},
      {ep:"3.5", t:"Kills the man who killed Peter."},
      {ep:"3.7", t:"Pregnant by Noah; later takes newborn Charlotte to Tannhaus."}
    ]},

  // ---------- Tiedemann ----------
  {id:"egon", name:"Egon Tiedemann", fam:"tiedemann", ep:"1.3", job:[{ep:"1.3", t:"Police inspector"}], role:[{ep:"1.3", t:"Police inspector (1986); Claudia's father"}], pos:[7.75,0],
    bio:[
      {ep:"1.3", t:"Chief investigator in 1986, Claudia's father. Despises teen Ulrich."},
      {ep:"1.8", t:"A young officer in 1953."},
      {ep:"2.2", t:"Has cancer in 1987; still haunted by Mads's case."},
      {ep:"2.7", t:"Dies on June 26, 1987 after a struggle with Claudia: \"You are the White Devil.\""},
      {ep:"3.4", t:"Has an affair with Hannah in 1954."}
    ]},
  {id:"doris", name:"Doris Tiedemann", fam:"tiedemann", ep:"1.8", role:[{ep:"1.8", t:"Egon's wife (1953)"}], pos:[8.75,0],
    bio:[{ep:"1.8", t:"Egon's wife in 1953."},{ep:"2.3", t:"Grows close to Agnes."},{ep:"3.4", t:"Asks Egon for a divorce."}]},
  {id:"claudia", name:"Claudia Tiedemann", fam:"tiedemann", ep:"1.3", job:[{ep:"1.3", t:"Plant director"}], role:[{ep:"1.3", t:"New director of the Winden power plant (1986)"}], pos:[8.25,1],
    bio:[
      {ep:"1.3", t:"In 1986, the plant's new director. Regina's mother. Tronte's lover."},
      {ep:"1.8", t:"A girl in 1953, tutoring Helge."},
      {ep:"1.9", t:"Hires Aleksander to seal the cave door."},
      {ep:"2.2", t:"Meets her older self and digs up a time machine."},
      {ep:"2.3", t:"Travels from 1987 to 2020 and finds Regina sick."},
      {ep:"2.6", t:"Her older self tells Jonas that Adam lied and must be fought."},
      {ep:"2.7", t:"Lets Egon die to keep the secret. Leaves with Jonas \"to the future\"."},
      {ep:"3.2", t:"After the apocalypse, she cares for Regina and starts the string wall."},
      {ep:"3.8", t:"Her real goal all along: a world where Regina can live."}
    ]},
  {id:"regina", name:"Regina Tiedemann", fam:"tiedemann", ep:"1.1", job:[{ep:"1.1", t:"Hotel owner"}], role:[{ep:"1.1", t:"Owner of the Waldhotel; Bartosz's mother"}], pos:[7.75,2],
    bio:[
      {ep:"1.1", t:"Runs the Waldhotel. Bartosz's mother, Aleksander's wife."},
      {ep:"1.3", t:"A bullied, unhappy teen in 1986."},
      {ep:"1.6", t:"Was the last to see Mads alive. Her cancer has spread."},
      {ep:"1.9", t:"Raised by Claudia alone; she doesn't know who her father is."},
      {ep:"3.2", t:"Smothered by Tronte after the apocalypse."},
      {ep:"3.8", t:"Claudia tells Tronte he was never Regina's father."}
    ]},
  {id:"aleksander", name:"Aleksander Tiedemann", fam:"tiedemann", ep:"1.1", job:[{ep:"1.1", t:"Plant director"}], role:[{ep:"1.1", t:"Director of the Winden power plant"}], pos:[8.75,2],
    bio:[
      {ep:"1.1", t:"Director of the Winden nuclear plant; in Winden 33 years."},
      {ep:"1.9", t:"Arrived in 1986 wounded, carrying a gun and passports for \"Boris Niewald\" and \"Aleksander Köhler\". Hannah blackmails him."},
      {ep:"2.7", t:"Arrested by Clausen: the real Aleksander Köhler was Clausen's brother."},
      {ep:"3.6", t:"In the other world, confesses his name is Boris Niewald."}
    ]},
  {id:"bartosz", name:"Bartosz Tiedemann", fam:"tiedemann", ep:"1.1", role:[{ep:"1.1", t:"Jonas's best friend; Martha's boyfriend"}], pos:[8.25,3],
    bio:[
      {ep:"1.1", t:"Jonas's best friend; Martha's boyfriend."},
      {ep:"1.5", t:"Gets into Noah's car."},
      {ep:"1.10", t:"Recruited by Noah, who gives him a notebook."},
      {ep:"3.2", t:"Stranded in 1888 with Magnus and Franziska."},
      {ep:"3.7", t:"With Silja, becomes the father of Hanno (Noah) and Agnes."}
    ]},

  // ---------- Kahnwald ----------
  {id:"daniel", name:"Daniel Kahnwald", fam:"kahnwald", ep:"1.8", job:[{ep:"1.8", t:"Police chief"}], role:[{ep:"1.8", t:"Winden's police chief (1953)"}], pos:[10.5,0],
    bio:[{ep:"1.8", t:"Winden's police chief in 1953, and Ines's father."}]},
  {id:"ines", name:"Ines Kahnwald", fam:"kahnwald", ep:"1.1", job:[{ep:"1.3", t:"Nurse"}], role:[{ep:"1.1", t:"Michael's mother; Jonas's grandmother"},{ep:"1.3", t:"Nurse (1986); Jonas's grandmother"}], pos:[10.5,1],
    bio:[
      {ep:"1.1", t:"Michael's mother, Jonas's grandmother. Reads Michael's letter and cries."},
      {ep:"1.3", t:"A nurse in 1986 who cares for the boy from the future."},
      {ep:"1.5", t:"Once had a son who died at birth."},
      {ep:"1.10", t:"Adopts Mikkel and names him Michael."},
      {ep:"2.5", t:"Drugs old Ulrich to protect Mikkel."}
    ]},
  {id:"michael", name:"Michael Kahnwald", fam:"kahnwald", ep:"1.1", job:[{ep:"1.1", t:"Painter"}], role:[{ep:"1.1", t:"Jonas's late father, a painter"}], pos:[10.5,2],
    bio:[
      {ep:"1.1", t:"Jonas's father, a painter. Hanged himself on June 21, 2019, leaving a letter not to be opened before Nov 4, 22:13. No one knows why.", until:"2.6", later:"Jonas's visit from 1921 made him remember who he was."},
      {ep:"1.5", t:"His letter: he was Mikkel Nielsen, who fell from 2019 into 1986."},
      {ep:"2.6", t:"Writes the letter on June 20, 2019 after meeting Jonas."}
    ]},
  {id:"hannah", name:"Hannah Kahnwald", fam:"kahnwald", ep:"1.1", role:[{ep:"1.1", t:"Jonas's mother; Michael's widow"}], pos:[11.5,2],
    bio:[
      {ep:"1.1", t:"Jonas's mother, Michael's widow. Secretly sleeping with Ulrich."},
      {ep:"1.5", t:"As a teen in 1986, reports Ulrich for raping Katharina."},
      {ep:"1.9", t:"Maiden name Krüger. Blackmails Aleksander into ruining Ulrich."},
      {ep:"2.2", t:"Travels to 1987 with the Stranger and sees Mikkel with Ines."},
      {ep:"2.7", t:"Goes to 1954 posing as \"Katharina Nielsen\" and stays."},
      {ep:"3.4", t:"Affair with Egon; pregnant. Gives her St. Christopher medal to a girl named Helene."},
      {ep:"3.7", t:"Gives birth to Egon's daughter, Silja, and later takes her to 1911 to find Jonas. Hannah dies there."},
      {ep:"3.8", t:"In the origin world, pregnant and thinking of the name Jonas."}
    ]},
  {id:"jonas", name:"Jonas Kahnwald", fam:"kahnwald", ep:"1.1", role:[{ep:"1.1", t:"Teenager; Hannah and Michael's son"}], pos:[11,3],
    bio:[
      {ep:"1.1", t:"Teen returning to school after his father's suicide; in therapy with Peter. In love with Martha."},
      {ep:"1.5", t:"Learns from his father's letter that Michael was Mikkel."},
      {ep:"1.6", t:"Passes through the cave door into 1986."},
      {ep:"1.10", t:"Swept by a wormhole to 2052."},
      {ep:"2.2", t:"Steps into the God particle in 2053."},
      {ep:"2.4", t:"Wakes in 1921, found in a field and given a room in town. Meets young Noah."},
      {ep:"2.6", t:"Visits Michael on June 20, 2019. The visit is what drives Michael to it."},
      {ep:"2.7", t:"Trained for a year by old Claudia; leaves 1987 with Claudia."},
      {ep:"2.8", t:"Watches Adam shoot Martha. Another Martha takes him away."},
      {ep:"3.1", t:"Lands in a Winden where he was never born."},
      {ep:"3.5", t:"Shot dead in the other world by an older Martha."},
      {ep:"3.6", t:"In another branch he survived the apocalypse in his own world."},
      {ep:"3.8", t:"Goes with the other Martha to the origin world to prevent the split. Both fade away."}
    ]},

  // ---------- Nielsen ----------
  {id:"agnes", name:"Agnes Nielsen", fam:"nielsen", ep:"1.8", role:[{ep:"1.8", t:"Tronte's mother, new in Winden (1953)"}], pos:[13,0],
    bio:[
      {ep:"1.8", t:"Arrives in Winden in 1953 with her son Tronte. Ulrich's grandmother."},
      {ep:"1.9", t:"Says her late husband was not a good man."},
      {ep:"2.3", t:"Works with Noah and the old woman. Wants to return to Adam."},
      {ep:"2.3", t:"Noah's sister."},
      {ep:"2.8", t:"Shoots older Noah in 1921."},
      {ep:"3.4", t:"Enters the God particle in 2053."},
      {ep:"3.7", t:"Daughter of Bartosz and Silja."}
    ]},
  {id:"tronte", name:"Tronte Nielsen", fam:"nielsen", ep:"1.2", job:[{ep:"1.3", t:"Journalist"}], role:[{ep:"1.2", t:"Ulrich's father; Jana's husband"},{ep:"1.3", t:"Ulrich's father; a journalist in 1986"}], pos:[13,1],
    bio:[
      {ep:"1.2", t:"Jana's husband. Can't explain where he was the night Mikkel vanished.", until:"1.10", later:"He was helping Peter with Mads's body on Claudia's orders."},
      {ep:"1.3", t:"A journalist in 1986, Claudia's lover."},
      {ep:"1.8", t:"A boy in 1953 with cigarette burns, son of Agnes."},
      {ep:"3.2", t:"Smothers Regina after the apocalypse."}
    ]},
  {id:"jana", name:"Jana Nielsen", fam:"nielsen", ep:"1.1", role:[{ep:"1.1", t:"Ulrich's mother"}], pos:[14,1],
    bio:[
      {ep:"1.1", t:"Ulrich's mother. Saw a large-headed figure in the forest. \"History is repeating itself.\""},
      {ep:"1.3", t:"In 1986, mistakes Mikkel for her missing son Mads."},
      {ep:"1.6", t:"Admits she lied about Tronte's whereabouts in 1986."},
      {ep:"1.8", t:"A young woman in 1953."}
    ]},
  {id:"ulrich", name:"Ulrich Nielsen", fam:"nielsen", ep:"1.1", job:[{ep:"1.1", t:"Police officer"}], role:[{ep:"1.1", t:"Police officer; Katharina's husband"}], pos:[12.5,2],
    bio:[
      {ep:"1.1", t:"Police officer. Katharina's husband, father of Magnus, Martha and Mikkel. Brother of Mads, who vanished in 1986. Sleeping with Hannah."},
      {ep:"1.3", t:"A rebellious teen in 1986."},
      {ep:"1.5", t:"Ends the affair with Hannah."},
      {ep:"1.7", t:"Works out Helge took the boys; suspended."},
      {ep:"1.8", t:"Lands in 1953 and beats young Helge, hoping to stop the future."},
      {ep:"1.9", t:"Arrested by Egon in 1953."},
      {ep:"2.2", t:"Still locked in an asylum in 1987, now old: \"the Inspector\"."},
      {ep:"2.5", t:"Escapes, finds Mikkel, is recaptured."},
      {ep:"3.1", t:"In the other world: police chief, married to Hannah."}
    ]},
  {id:"mads", name:"Mads Nielsen", fam:"nielsen", ep:"1.1", role:[{ep:"1.1", t:"Ulrich's little brother, missing since 1986"}], pos:[14.5,2],
    bio:[
      {ep:"1.1", t:"Ulrich's little brother. Vanished in 1986 and was never found."},
      {ep:"1.6", t:"The dead boy found in 2019 is Mads."},
      {ep:"1.10", t:"His body fell through a flash of light in the bunker on Nov 4, 2019."}
    ]},
  {id:"magnus", name:"Magnus Nielsen", fam:"nielsen", ep:"1.1", role:[{ep:"1.1", t:"Eldest Nielsen child"}], pos:[12,3],
    bio:[
      {ep:"1.1", t:"Eldest Nielsen child."},
      {ep:"1.4", t:"Sleeps with Franziska."},
      {ep:"2.6", t:"An older Magnus is with Adam in 1921."},
      {ep:"3.2", t:"Stranded in 1888."}
    ]},
  {id:"martha", name:"Martha Nielsen", fam:"nielsen", ep:"1.1", role:[{ep:"1.1", t:"Ulrich and Katharina's daughter"}], pos:[13,3],
    bio:[
      {ep:"1.1", t:"Ulrich and Katharina's daughter. Dating Bartosz. Plays Ariadne in the school play."},
      {ep:"1.5", t:"Kisses Jonas."},
      {ep:"1.5", t:"If Michael was Mikkel, she is Jonas's aunt."},
      {ep:"2.6", t:"Sleeps with Jonas on June 20, 2019."},
      {ep:"2.7", t:"Ends things with Bartosz; learns the Stranger is Jonas."},
      {ep:"2.8", t:"Shot by Adam on apocalypse day."}
    ]},
  {id:"mikkel", name:"Mikkel Nielsen", fam:"nielsen", ep:"1.1", role:[{ep:"1.1", t:"Youngest Nielsen child; loves magic tricks"}], pos:[14,3],
    bio:[
      {ep:"1.1", t:"Youngest Nielsen, a boy who loves magic tricks: \"The question isn't how, it's when.\" Vanishes near the caves.", until:"1.2", later:"He came out of the caves in 1986."},
      {ep:"1.2", t:"Walks out of the caves into 1986."},
      {ep:"1.3", t:"In hospital in 1986, cared for by Ines."},
      {ep:"1.10", t:"Adopted by Ines and renamed Michael Kahnwald."}
    ]},

  // ---------- Albers ----------
  {id:"katharina", name:"Katharina Nielsen", fam:"albers", ep:"1.1", job:[{ep:"1.1", t:"School principal"}], role:[{ep:"1.1", t:"School principal; Ulrich's wife"}], pos:[13.5,2],
    bio:[
      {ep:"1.1", t:"School principal, Ulrich's wife. Finds a long hair on his hoodie."},
      {ep:"1.3", t:"Teen Katharina Albers, Ulrich's girlfriend in 1986."},
      {ep:"2.4", t:"Learns Mikkel went to the 1980s."},
      {ep:"2.8", t:"Takes the time machine into the caves."},
      {ep:"3.2", t:"In 1987, finds her mother Helene working as a nurse."},
      {ep:"3.5", t:"Killed by Helene, who doesn't know who she is."}
    ]},
  {id:"helene", name:"Helene Albers", fam:"albers", ep:"3.2", job:[{ep:"3.2", t:"Nurse"}], role:[{ep:"3.2", t:"Nurse (1987); Katharina's mother"}], pos:[16.5,1],
    bio:[
      {ep:"3.2", t:"A nurse in 1987. Katharina's violent mother."},
      {ep:"3.4", t:"As a girl in 1954, receives a St. Christopher medal from Hannah."},
      {ep:"3.5", t:"Kills adult Katharina by the lake."}
    ]},

  // ---------- Others ----------
  {id:"jurgen", name:"Jürgen Obendorf", fam:"obendorf", ep:"1.1", role:[{ep:"1.1", t:"Erik's father"}], pos:[16.5,2],
    bio:[{ep:"1.1", t:"Erik's father."},{ep:"1.2", t:"Drives for the plant; Aleksander orders him to \"get rid of them\"."}]},
  {id:"ulla", name:"Ulla Obendorf", fam:"obendorf", ep:"1.1", role:[{ep:"1.1", t:"Erik's mother"}], pos:[17.5,2],
    bio:[{ep:"1.1", t:"Erik's mother. Spits on Charlotte."}]},
  {id:"erik", name:"Erik Obendorf", fam:"obendorf", ep:"1.1", role:[{ep:"1.1", t:"Teen dealer, missing since October"}], pos:[17,3],
    bio:[{ep:"1.1", t:"Teen dealer, missing since Oct 22, 2019."},{ep:"1.8", t:"Two dead boys found in 1953 are implied to be Erik and Yasin."}]},
  {id:"yasin", name:"Yasin Friese", fam:"others", ep:"1.4", role:[{ep:"1.4", t:"Elisabeth's friend"}], pos:[18,3],
    bio:[{ep:"1.4", t:"Elisabeth's friend."},{ep:"1.5", t:"Goes missing."}]},
  {id:"torben", name:"Torben Wöller", fam:"others", ep:"1.2", job:[{ep:"1.2", t:"Police officer"}], role:[{ep:"1.2", t:"Police officer"}], pos:[19,2],
    bio:[{ep:"1.2", t:"Police officer with an eyepatch."},{ep:"2.8", t:"Admits he helped hide radioactive waste."},{ep:"3.1", t:"In the other world, missing an arm."}]},
  {id:"benni", name:"Benni (Bernadette)", fam:"others", ep:"1.4", role:[{ep:"1.4", t:"Sex worker living in a caravan at the truck stop"}], pos:[20,2],
    bio:[{ep:"1.4", t:"Works out of a caravan in the truck-stop car park. Charlotte knows Peter has visited her."},{ep:"1.10", t:"On the night Mikkel vanished, Peter drove to her but changed his mind."},{ep:"2.1", t:"Torben Wöller is her sibling; he visits for coffee, and hides the plant's yellow barrels where she lives."},{ep:"2.2", t:"Gets hormones from Franziska."},{ep:"3.8", t:"Full name: Bernadette Wöller."}]},
  {id:"jasmin", name:"Jasmin Trewen", fam:"others", ep:"1.3", job:[{ep:"1.3", t:"Plant secretary"}], role:[{ep:"1.3", t:"Claudia's secretary at the plant"}], pos:[20,1],
    bio:[{ep:"1.3", t:"Claudia's secretary."},{ep:"3.2", t:"Murdered in 1987 by the scarred man."}]},
  {id:"clausen", name:"Clausen", fam:"others", ep:"2.1", job:[{ep:"2.1", t:"Federal investigator"}], role:[{ep:"2.1", t:"Federal police investigator"}], pos:[19,1],
    bio:[{ep:"2.1", t:"Federal investigator sent to Winden in 2020."},{ep:"2.7", t:"Brother of the real Aleksander Köhler."}]},
  {id:"noah", name:"Noah", fam:"unknown", ep:"1.4", job:[{ep:"1.5", t:"Priest"},{ep:"2.1", t:"Sic Mundus"}], role:[{ep:"1.4", t:"Tall man in a hat who meets Elisabeth"},{ep:"1.5", t:"Poses as a priest; recruits Bartosz"},{ep:"2.1", t:"Sic Mundus member; travels through time"}], pos:[1,1],
    bio:[
      {ep:"1.4", t:"A tall man with a hat who gives Elisabeth a pocket watch. Old Helge keeps naming him."},
      {ep:"1.5", t:"Appears as a priest in 1986 and debates God with Mikkel. Picks up Bartosz in 2019. Carries a black notebook."},
      {ep:"1.7", t:"Bare-chested in the bunker, an Emerald Tablet tattoo on his back."},
      {ep:"1.9", t:"In the 1950s he's Winden's pastor, Hanno Tauber. Unchanged in 1986 and 2019, he and Helge are behind the kidnapped boys."},
      {ep:"1.10", t:"Tells Bartosz Claudia is his enemy in a war of light and shadow."},
      {ep:"2.1", t:"A young Noah kills a man in the caves in 1921. Works for Adam."},
      {ep:"2.3", t:"Shoots the old woman; reads the missing pages and lies to Adam."},
      {ep:"2.5", t:"Charlotte's father."},
      {ep:"2.8", t:"Shot by Agnes in 1921 after turning a gun on Adam."},
      {ep:"3.7", t:"Son of Bartosz and Silja, who named him Hanno; Adam renamed him Noah. The man he killed in 1921 was his own father, Bartosz."}
    ]},

  // ---------- Added from the official Netflix guide's family tree ----------
  {id:"heinrich", name:"Heinrich Tannhaus", fam:"tannhaus", ep:"3.3", role:[{ep:"3.3", t:"Gustav Tannhaus's father"}], pos:[3,-3],
    bio:[{ep:"3.3", t:"Gustav's father. The family's old pocket watch starts with him, as a gift to his wife Charlotte."}]},
  {id:"gustav", name:"Gustav Tannhaus", fam:"tannhaus", ep:"3.2", job:[{ep:"3.2", t:"Factory owner"}], role:[{ep:"3.2", t:"Blind factory owner; Sic Mundus member (1888)"}], pos:[3,-2],
    bio:[{ep:"3.2", t:"Blind owner of the Tannhaus factory in 1888, an early Sic Mundus member and an ancestor of the clockmaker."},
         {ep:"3.3", t:"Killed by the Unknown on his way to tell the world about the time travellers."}]},
  {id:"leopold", name:"Leopold Tannhaus", fam:"tannhaus", ep:"3.2", role:[{ep:"3.2", t:"H.G. Tannhaus's father"}], pos:[3,-1],
    bio:[{ep:"3.2", t:"Gustav's son and H.G. Tannhaus's father."}]},
  {id:"anatol", name:"Anatol Veliev", fam:"doppler", ep:"3.2", role:[{ep:"3.2", t:"Helge's biological father"}], pos:[6.9,0],
    bio:[{ep:"3.2", t:"Helge's biological father, per the official family tree. Greta had doubted Bernd was."}]},
  {id:"ulla_s", name:"Ulla Schmidt", fam:"doppler", ep:"3.2", role:[{ep:"3.2", t:"Peter's mother"}], pos:[6.5,1],
    bio:[{ep:"3.2", t:"Helge's partner and Peter's mother."}]},
  {id:"hermann", name:"Hermann Albers", fam:"albers", ep:"1.3", job:[{ep:"1.3", t:"Farmer"}], role:[{ep:"1.3", t:"Katharina's father"}], pos:[15.5,1],
    bio:[{ep:"1.3", t:"Katharina's father. In 1986, 33 sheep die on his farm."}]},
  {id:"sebastian", name:"Sebastian Krüger", fam:"kahnwald", ep:"1.5", role:[{ep:"1.5", t:"Hannah's father"}], pos:[11.75,1],
    bio:[{ep:"1.5", t:"Teenage Hannah's father in 1986."},{ep:"1.6", t:"With Hannah, gives a stranded Jonas a lift in 1986."}]},

  // ---------- Other world ----------
  {id:"martha_alt", name:"Martha (other world)", fam:"otherworld", ep:"2.8", role:[{ep:"2.8", t:"A Martha from somewhere else"},{ep:"3.1", t:"Martha from another world"}], pos:[21.5,3],
    bio:[
      {ep:"2.8", t:"A Martha appears after Martha's death, with a strange device: \"The question isn't when, but what world.\""},
      {ep:"3.1", t:"From a Winden where Jonas never existed. A scarred, older version of her reaches the Stranger in 1888."},
      {ep:"3.2", t:"Tells the 1888 group that Jonas is Adam."},
      {ep:"3.3", t:"Escapes 1888 to Adam in 2053: she gave \"it\" to Jonas."},
      {ep:"3.4", t:"Pregnant. Young Martha and Jonas sleep together in 2019."},
      {ep:"3.5", t:"The Martha who brought Jonas to her world shoots him; the young one promises to make things right."},
      {ep:"3.6", t:"Engulfed by the God particle in 2053."},
      {ep:"3.8", t:"Goes with Jonas to the origin world. Both fade away."}
    ]},
  {id:"eva", name:"Eva", fam:"otherworld", ep:"3.1", role:[{ep:"3.1", t:"Old woman with a scar under her eye"},{ep:"3.2", t:"Eva: an older Martha from the other world"}], pos:[21.5,1],
    bio:[
      {ep:"3.1", t:"An old woman with a scar under her eye. Tells Jonas his presence will make this world fall apart."},
      {ep:"3.2", t:"Calls herself Eva: an older Martha from the other world. Says the ends are fixed."},
      {ep:"3.3", t:"\"We are Adam and Eva.\" Says Martha must die so others can live."},
      {ep:"3.5", t:"\"So it begins anew\": her side kills Jonas."},
      {ep:"3.8", t:"Accepts she and Adam are the mistake. Fades with him."}
    ]}
];

// Relationship types: parent, married, partner, affair, sibling, adoptive, same, counterpart, raised
const LINKS = [
  // Kahnwald
  {a:"hannah", b:"michael", type:"married", ep:"1.1"},
  {a:"michael", b:"jonas", type:"parent", ep:"1.1"},
  {a:"hannah", b:"jonas", type:"parent", ep:"1.1"},
  {a:"ines", b:"michael", type:"parent", ep:"1.1", until:"1.10", later:"Adoptive mother"},
  {a:"ines", b:"michael", type:"adoptive", ep:"1.10"},
  {a:"mikkel", b:"michael", type:"same", ep:"1.5"},
  // Nielsen
  {a:"ulrich", b:"katharina", type:"married", ep:"1.1"},
  {a:"ulrich", b:"magnus", type:"parent", ep:"1.1"},{a:"katharina", b:"magnus", type:"parent", ep:"1.1"},
  {a:"ulrich", b:"martha", type:"parent", ep:"1.1"},{a:"katharina", b:"martha", type:"parent", ep:"1.1"},
  {a:"ulrich", b:"mikkel", type:"parent", ep:"1.1"},{a:"katharina", b:"mikkel", type:"parent", ep:"1.1"},
  {a:"jana", b:"ulrich", type:"parent", ep:"1.1"},{a:"jana", b:"mads", type:"parent", ep:"1.1"},
  {a:"tronte", b:"jana", type:"married", ep:"1.2"},
  {a:"tronte", b:"ulrich", type:"parent", ep:"1.2"},{a:"tronte", b:"mads", type:"parent", ep:"1.2"},
  {a:"agnes", b:"tronte", type:"parent", ep:"1.8"},
  {a:"ulrich", b:"hannah", type:"affair", ep:"1.1"},
  {a:"helene", b:"katharina", type:"parent", ep:"3.2"},
  // Doppler
  {a:"peter", b:"charlotte", type:"married", ep:"1.1"},
  {a:"peter", b:"franziska", type:"parent", ep:"1.1"},{a:"charlotte", b:"franziska", type:"parent", ep:"1.1"},
  {a:"peter", b:"elisabeth", type:"parent", ep:"1.4"},{a:"charlotte", b:"elisabeth", type:"parent", ep:"1.4"},
  {a:"helge", b:"peter", type:"parent", ep:"1.1"},
  {a:"bernd", b:"greta", type:"married", ep:"1.8"},
  {a:"bernd", b:"helge", type:"parent", ep:"1.8", until:"1.9", later:"Greta isn't sure Bernd is Helge's father"},{a:"greta", b:"helge", type:"parent", ep:"1.8"},
  {a:"peter", b:"benni", type:"affair", ep:"1.4"},{a:"torben", b:"benni", type:"sibling", ep:"2.1"},
  {a:"kidnapper", b:"helge", type:"same", ep:"1.7"},
  {a:"soldier", b:"elisabeth", type:"same", ep:"2.1"},
  {a:"tannhaus", b:"charlotte", type:"raised", ep:"2.1", label:"grandfather", until:"2.5", later:"Raised her; not related by blood"},
  {a:"tannhaus", b:"charlotte", type:"adoptive", ep:"2.5", label:"raised her"},
  {a:"noah", b:"charlotte", type:"parent", ep:"2.5"},
  {a:"elisabeth", b:"charlotte", type:"parent", ep:"2.8"},
  {a:"noah", b:"elisabeth", type:"partner", ep:"2.8"},
  // Tiedemann
  {a:"egon", b:"claudia", type:"parent", ep:"1.3"},
  {a:"egon", b:"doris", type:"married", ep:"1.8"},
  {a:"doris", b:"claudia", type:"parent", ep:"1.8"},
  {a:"claudia", b:"regina", type:"parent", ep:"1.3"},
  {a:"regina", b:"aleksander", type:"married", ep:"1.1"},
  {a:"regina", b:"bartosz", type:"parent", ep:"1.1"},{a:"aleksander", b:"bartosz", type:"parent", ep:"1.1"},
  {a:"tronte", b:"claudia", type:"affair", ep:"1.3"},
  {a:"agnes", b:"doris", type:"affair", ep:"2.3"},
  {a:"oldclaudia", b:"claudia", type:"same", ep:"2.2"},
  // Couples among the teens
  {a:"martha", b:"bartosz", type:"partner", ep:"1.1", until:"2.7", later:"Martha ends it"},
  {a:"magnus", b:"franziska", type:"partner", ep:"1.4"},
  {a:"jonas", b:"martha", type:"partner", ep:"1.5"},
  // Obendorf
  {a:"jurgen", b:"ulla", type:"married", ep:"1.1"},
  {a:"jurgen", b:"erik", type:"parent", ep:"1.1"},{a:"ulla", b:"erik", type:"parent", ep:"1.1"},
  // Identities
  {a:"stranger", b:"jonas", type:"same", ep:"1.10"},
  {a:"adam", b:"jonas", type:"same", ep:"2.4"},
  {a:"adam", b:"stranger", type:"same", ep:"2.4"},
  // Sic Mundus family knot
  {a:"agnes", b:"noah", type:"sibling", ep:"2.3"},
  {a:"hannah", b:"egon", type:"affair", ep:"3.4"},
  {a:"hannah", b:"silja", type:"parent", ep:"3.7"},{a:"egon", b:"silja", type:"parent", ep:"3.7"},
  {a:"bartosz", b:"silja", type:"partner", ep:"3.7"},
  {a:"bartosz", b:"noah", type:"parent", ep:"3.7"},{a:"silja", b:"noah", type:"parent", ep:"3.7"},
  {a:"bartosz", b:"agnes", type:"parent", ep:"3.7"},{a:"silja", b:"agnes", type:"parent", ep:"3.7"},
  // Other world
  {a:"martha", b:"martha_alt", type:"counterpart", ep:"3.1"},
  {a:"eva", b:"martha_alt", type:"same", ep:"3.2"},
  {a:"jonas", b:"martha_alt", type:"partner", ep:"3.4"},
  {a:"jonas", b:"unknown", type:"parent", ep:"3.8"},{a:"martha_alt", b:"unknown", type:"parent", ep:"3.8"},
  {a:"unknown", b:"tronte", type:"parent", ep:"3.8"},
  {a:"agnes", b:"unknown", type:"partner", ep:"3.8"},
  // From the official family tree
  {a:"anatol", b:"helge", type:"parent", ep:"3.2"},
  {a:"greta", b:"anatol", type:"affair", ep:"3.2"},
  {a:"helge", b:"ulla_s", type:"partner", ep:"3.2"},
  {a:"ulla_s", b:"peter", type:"parent", ep:"3.2"},
  {a:"hermann", b:"katharina", type:"parent", ep:"1.3"},
  {a:"hermann", b:"helene", type:"married", ep:"3.2"},
  {a:"sebastian", b:"hannah", type:"parent", ep:"1.5"},
  {a:"heinrich", b:"gustav", type:"parent", ep:"3.3"},
  {a:"gustav", b:"leopold", type:"parent", ep:"3.2"},
  {a:"leopold", b:"tannhaus", type:"parent", ep:"3.2"},
  {a:"tronte", b:"regina", type:"parent", ep:"3.2", until:"3.8", later:"Claudia tells Tronte he isn't Regina's father"},
  // Origin world
  {a:"tannhaus", b:"marek", type:"parent", ep:"3.8"},
  {a:"daniel", b:"ines", type:"parent", ep:"1.8"},
  {a:"marek", b:"sonja", type:"married", ep:"3.8"},
  {a:"marek", b:"charlotte_o", type:"parent", ep:"3.8"},{a:"sonja", b:"charlotte_o", type:"parent", ep:"3.8"},
  {a:"charlotte", b:"charlotte_o", type:"counterpart", ep:"3.8"}
];

// World: A = Jonas's world, B = Martha's other world, O = origin world.
// date: "YYYY", "YYYY-MM" or "YYYY-MM-DD"; null = time unknown.
const EVENTS = [
  // ---- S1E1 ----
  {ep:"1.1", w:"A", d:"2019-06-21", t:"Michael Kahnwald hangs himself in the attic. Leaves a sealed letter: don't open till Nov 4, 22:13.", who:["michael"]},
  {ep:"1.1", w:"A", d:"2019-10-22", t:"Erik Obendorf goes missing.", who:["erik"]},
  {ep:"1.1", w:"A", d:"2019-11-04", t:"Jonas is back at school after two months away. Martha is now with Bartosz. Ouch.", who:["jonas","martha","bartosz"]},
  {ep:"1.1", w:"A", d:"2019-11-04", t:"Jana tells Ulrich she saw a dark figure in the forest and found a Raider wrapper, Mads's favourite. Everything is repeating itself, she says.", who:["jana","ulrich","mads"]},
  {ep:"1.1", w:"A", d:"2019-11-04", t:"The teens go looking for Erik's stash in the caves. Something roars, the torches flicker, everyone runs. Mikkel's gone.", who:["jonas","martha","magnus","bartosz","franziska","mikkel"]},
  {ep:"1.1", w:"A", d:"2019-11-04", t:"22:13 on the dot: Ines opens Michael's letter and cries.", who:["ines"]},
  {ep:"1.1", w:"A", d:"2019-11-05", t:"Police think whoever took Erik took Mikkel too.", who:["mikkel","ulrich","charlotte"], until:"1.2", later:"Mikkel walked out of the caves... in 1986."},
  {ep:"1.1", w:"A", d:"2019-11-05", t:"Dead kid in the forest. Burned-out eyes, wrecked ears, 80s clothes, a Walkman. Not Mikkel.", who:["ulrich","charlotte"]},
  {ep:"1.1", w:"A", d:"1986", t:"Ulrich's little brother Mads vanishes. He's never found.", who:["mads","ulrich"]},
  {ep:"1.1", w:"A", d:null, t:"Somewhere, a hooded figure straps Erik into a creepy chair and hangs a coin on a red cord round his neck.", who:["erik","kidnapper"], until:"1.7", later:"This is 1986: 1986 Helge's bunker room."},

  // ---- S1E2 ----
  {ep:"1.2", w:"A", d:"2019-11-05", t:"A scarred Stranger checks into the Waldhotel, room 8, and wallpapers it with notes about time and black holes.", who:["stranger","regina"]},
  {ep:"1.2", w:"A", d:"2019-11-05", t:"Ulrich finds a steel door in the caves with a radiation sign on it. Aleksander blocks any search of the plant.", who:["ulrich","aleksander"]},
  {ep:"1.2", w:"A", d:"2019-11-05", t:"Jonas finds his dad's cave map behind a loose board in the attic ceiling. Later a note turns up in his room: \"Where is the crossing?\"", who:["jonas","michael"]},
  {ep:"1.2", w:"A", d:"2019-11-05", t:"Tronte gives two different alibis for the night Mikkel vanished: first he couldn't sleep and went into the garden, then he went to the petrol station for cord. Pick one, Tronte.", who:["tronte","jana"], until:"1.10", later:"He was helping Peter with Mads's body, on Claudia's orders."},
  {ep:"1.2", w:"A", d:"2019-11-05", t:"The Stranger changes a newspaper headline from \"Where\" to \"When\". Subtle.", who:["stranger"]},
  {ep:"1.2", w:"A", d:"1986-11-05", t:"Mikkel walks out of the caves... into 1986. Teen Ulrich slams the door on him. The paper's big story: Chernobyl.", who:["mikkel","ulrich"]},

  // ---- S1E3 ----
  {ep:"1.3", w:"A", d:"1986-08", t:"A late-summer \"incident\" at the plant gets quietly covered up.", who:["bernd"]},
  {ep:"1.3", w:"A", d:"1986-11-05", t:"Mikkel drops in on his grandma Jana, who's grieving Mads, and meets teen Hannah and Katharina.", who:["mikkel","jana","hannah","katharina"]},
  {ep:"1.3", w:"A", d:"1986-11-05", t:"1986 Claudia takes over the plant. Bernd Doppler hands her the key to yellow barrels hidden in the caves.", who:["claudia","bernd"]},
  {ep:"1.3", w:"A", d:"1986-11-05", t:"Tronte, a journalist, begs Claudia to keep their affair going. She says no.", who:["tronte","claudia"]},
  {ep:"1.3", w:"A", d:"1986-11-05", t:"Egon Tiedemann decides teen Ulrich must have hurt the boy. Nurse Ines looks after Mikkel.", who:["egon","ulrich","ines","mikkel"]},
  {ep:"1.3", w:"A", d:"1986-11-05", t:"Birds fall dead and 33 sheep die on Hermann Albers's farm. Through the passage, Mikkel (1986) and Ulrich (2019) can hear each other. Brutal.", who:["mikkel","ulrich","hermann"]},
  {ep:"1.3", w:"A", d:"1986-11-05", t:"Old clockmaker H.G. Tannhaus finishes a brass gadget that's identical to the Stranger's.", who:["tannhaus"]},

  // ---- S1E4 ----
  {ep:"1.4", w:"A", d:"2019-11-06", t:"Charlotte finds a wildlife-camera shot of Peter's car near the caves the night Mikkel vanished. Peter lied.", who:["charlotte","peter"], until:"1.10", later:"Peter was at the bunker, where Mads's body dropped through a flash of light."},
  {ep:"1.4", w:"A", d:"2019-11-06", t:"A man called Noah gives Elisabeth a pocket watch engraved \"For Charlotte\". Creepy.", who:["elisabeth","noah","charlotte"]},
  {ep:"1.4", w:"A", d:"2019-11-06", t:"Magnus finds Franziska's secret cash. They sleep together instead of fighting about it.", who:["magnus","franziska"]},
  {ep:"1.4", w:"A", d:"2019-11-07", t:"A hooded man stops Yasin on the way to school: \"Noah sent me.\"", who:["yasin","kidnapper"]},

  // ---- S1E5 ----
  {ep:"1.5", w:"A", d:"2019-11-07", t:"Yasin Friese is reported missing.", who:["yasin"]},
  {ep:"1.5", w:"A", d:"1986-11-07", t:"A priest named Noah visits Mikkel in hospital to chat about God and the Big Bang.", who:["noah","mikkel"]},
  {ep:"1.5", w:"A", d:"1986-11-07", t:"Teen Hannah tells police Ulrich raped Katharina. Egon arrests him. Yikes.", who:["hannah","ulrich","egon","katharina"]},
  {ep:"1.5", w:"A", d:"2019-11-07", t:"Ulrich ends his affair with Hannah.", who:["ulrich","hannah"]},
  {ep:"1.5", w:"A", d:"2019-11-07", t:"Bartosz gets into Noah's car. Jonas and Martha kiss.", who:["bartosz","noah","jonas","martha"]},
  {ep:"1.5", w:"A", d:"2019-11-07", t:"Through Regina, the Stranger gets Jonas a package with Michael's letter. The bombshell: Michael WAS Mikkel, who fell from 2019 into 1986.", who:["stranger","jonas","michael","mikkel"]},
  {ep:"1.5", w:"A", d:"1986-11-07", t:"The Stranger drops by Tannhaus's shop to talk about time.", who:["stranger","tannhaus"]},

  // ---- S1E6 ----
  {ep:"1.6", w:"A", d:"1986", t:"Teen Ulrich and Katharina tie Regina to a tree by the caves and leave her there. She screams at something in the dark.", who:["ulrich","katharina","regina"]},
  {ep:"1.6", w:"A", d:"2019-11-08", t:"Ulrich finds out Tronte was with Claudia the night Mads vanished, and that Regina was the last to see Mads.", who:["ulrich","tronte","claudia","regina","jana"]},
  {ep:"1.6", w:"A", d:"2019-11-08", t:"Regina's cancer has spread.", who:["regina","aleksander"]},
  {ep:"1.6", w:"A", d:"2019-11-08", t:"Jonas follows a red thread to a door marked \"Sic Mundus Creatus Est\" and walks through.", who:["jonas"]},
  {ep:"1.6", w:"A", d:"1986-11-08", t:"Jonas comes out in 1986. Teen Hannah and her dad give him a lift.", who:["jonas","hannah","sebastian"]},
  {ep:"1.6", w:"A", d:"2019-11-08", t:"Ulrich realizes the dead boy is his brother Mads. Not a day older.", who:["ulrich","mads"]},

  // ---- S1E7 ----
  {ep:"1.7", w:"A", d:"1986-11-09", t:"Jonas finds Mikkel in the 1986 hospital. The Stranger stops him: take Mikkel home and you erase yourself.", who:["jonas","mikkel","stranger","regina"]},
  {ep:"1.7", w:"A", d:"1986-11", t:"Plot twist: 1986 Helge is the kidnapper. Working with Noah, he takes boys through the bunker, and he's the one who dumps Mads's body in the forest.", who:["helge","noah","mads","kidnapper"]},
  {ep:"1.7", w:"A", d:"2019-11-09", t:"Ulrich goes after Old Helge and gets suspended. Charlotte finds out the caves run under the forest road, near the Doppler cabin.", who:["ulrich","helge","charlotte"]},
  {ep:"1.7", w:"A", d:"2019-11-09", t:"Noah chalks two dates on the bunker wall: 5.11.1953 and 9.11.1953. Ulrich chases Old Helge into the caves.", who:["noah","ulrich","helge"]},

  // ---- S1E8 ----
  {ep:"1.8", w:"A", d:"1953-11-10", t:"Two dead boys at the future plant site: burned eyes, 1986 coins on red cords, clothes made in China. In 1953.", who:["egon","daniel"]},
  {ep:"1.8", w:"A", d:"1953-11-10", t:"Ulrich lands in 1953. He meets Agnes and her little boy Tronte (his dad!) and young Jana (his mum!).", who:["ulrich","agnes","tronte","jana"]},
  {ep:"1.8", w:"A", d:"1953-11-10", t:"The Tiedemanns' dog Gretchen runs off into the caves.", who:["claudia","tronte","egon"]},
  {ep:"1.8", w:"A", d:"1953-11-10", t:"Ulrich beats young Helge with a rock and leaves him in the bunker, hoping to stop the killings before they start. Dark, Ulrich.", who:["ulrich","helge"]},
  {ep:"1.8", w:"A", d:"1953-11-10", t:"Young Tannhaus finds Ulrich's forgotten jacket. Inside: a smartphone with a 2019 photo on it.", who:["tannhaus","ulrich"]},
  {ep:"1.8", w:"A", d:"1986-11-10", t:"The Stranger tells Tannhaus he's from the future and wants to blow up the wormhole. He shows him a broken gadget with Tannhaus's own initials on it.", who:["stranger","tannhaus"]},

  // ---- S1E9 ----
  {ep:"1.9", w:"A", d:"1953-11-11", t:"Egon arrests Ulrich. Greta confesses to Pastor Noah that she never wanted Helge.", who:["egon","ulrich","noah","greta"]},
  {ep:"1.9", w:"A", d:"1986-11-11", t:"A wounded guy buries a gun and two passports, \"Boris Niewald\" and \"Aleksander Köhler\". Hannah sees the whole thing. Regina patches him up.", who:["aleksander","hannah","regina"]},
  {ep:"1.9", w:"A", d:"1986-11-11", t:"Bernd admits the summer incident leaked radiation. Claudia hires Aleksander, who seals the cave door.", who:["bernd","claudia","aleksander"]},
  {ep:"1.9", w:"A", d:"2019-11-11", t:"Hannah blackmails Aleksander into destroying Ulrich.", who:["hannah","aleksander"]},
  {ep:"1.9", w:"A", d:"2019-11-11", t:"Jonas breaks it off with Martha. The Stranger cracks open a yellow barrel.", who:["jonas","martha","stranger"]},
  {ep:"1.9", w:"A", d:"1953", t:"An old woman asks young Tannhaus to build her a time machine. No big deal.", who:["tannhaus"]},

  // ---- S1E10 ----
  {ep:"1.10", w:"A", d:"2019-11-04", t:"Same night, in the bunker: Peter sees a flash and a boy's body drops out of nowhere. Mads. Tronte and an old woman named Claudia tell him to put it where it \"must be found\".", who:["peter","tronte","oldclaudia","mads"]},
  {ep:"1.10", w:"A", d:"2019-11-09", t:"Jonas burns Michael's letter.", who:["jonas"]},
  {ep:"1.10", w:"A", d:"2019-11-12", t:"Charlotte finds a 1953 newspaper with Ulrich's photo in it, as a suspected child killer.", who:["charlotte","ulrich"]},
  {ep:"1.10", w:"A", d:"1953-11-12", t:"Egon interrogates Ulrich, and beats him.", who:["egon","ulrich"]},
  {ep:"1.10", w:"A", d:"1986-11-12", t:"Old Helge goes back to stop his younger self. Their cars smash into each other and Old Helge dies.", who:["helge"]},
  {ep:"1.10", w:"A", d:"1986-11-12", t:"Helge straps Jonas into the chair. The Stranger reveals he's Jonas, from the future.", who:["jonas","helge","noah","stranger"]},
  {ep:"1.10", w:"A", d:"2019-11-12", t:"The Stranger loads Cesium-137 from the plant's barrels into his gadget at Tannhaus's shop, to blow up the wormhole.", who:["stranger"], until:"2.1", later:"It only closed the passage. Now he's stuck."},
  {ep:"1.10", w:"A", d:"2019-11-12", t:"Noah tells Bartosz that Claudia is the enemy and signs him up.", who:["noah","bartosz","oldclaudia"]},
  {ep:"1.10", w:"A", d:"1986-11-12", t:"Ines adopts Mikkel and names him Michael Kahnwald. So that's how that happened.", who:["ines","mikkel","michael"]},
  {ep:"1.10", w:"A", d:"1986-11-12", t:"A wormhole tears open. Jonas (1986) and young Helge (1953) reach for each other and swap: Helge lands in 1986, Jonas in 2052.", who:["jonas","helge"]},
  {ep:"1.10", w:"A", d:"2052", t:"Jonas wakes up in a ruined, radioactive Winden. A masked soldier knocks him out: \"Welcome to the future.\"", who:["jonas","soldier"]},

  // ---- S2E1 ----
  {ep:"2.1", w:"A", d:"1921-06-21", t:"In the caves, young Noah kills an older Sic Mundus guy with a pickaxe.", who:["noah"]},
  {ep:"2.1", w:"A", d:"2020-06-21", t:"Six months later. A task force led by Clausen comes to Winden. Regina won't go to hospital.", who:["clausen","charlotte","regina"]},
  {ep:"2.1", w:"A", d:"2020-06-21", t:"The Stranger stops Hannah from shooting herself and shows her he's Jonas. Her son. Grown up.", who:["stranger","hannah"]},
  {ep:"2.1", w:"A", d:"2020-06", t:"Elisabeth spots Noah in an old photo; Charlotte sees it's dated January 8, 1921. He hasn't aged a day.", who:["charlotte","elisabeth","noah"]},
  {ep:"2.1", w:"A", d:"2020-06", t:"Adam tells Noah the apocalypse has to happen.", who:["adam","noah"]},
  {ep:"2.1", w:"A", d:"2020-06-27", t:"The notebook circles June 27, 2020: \"the beginning of the last cycle\". Aka: the end of the world.", who:[], until:"2.8", later:"Yep. It happens."},
  {ep:"2.1", w:"A", d:"2052", t:"Jonas hears Claudia's tapes about the God particle. Elisabeth Doppler runs what's left of the survivors.", who:["jonas","elisabeth","claudia"]},

  // ---- S2E2 ----
  {ep:"2.2", w:"A", d:"2053-06-21", t:"Jonas tries to keep the God particle stable. The diesel runs out.", who:["jonas"]},
  {ep:"2.2", w:"A", d:"1987-06-22", t:"An old woman picks up Gretchen and tells 1987 Claudia she's her future self. Her advice: stop Adam.", who:["claudia","oldclaudia"]},
  {ep:"2.2", w:"A", d:"1987-06-22", t:"Egon, sick with cancer, visits \"the Inspector\": the man who attacked Helge in 1953, now old and locked in an asylum.", who:["egon","ulrich"]},
  {ep:"2.2", w:"A", d:"1987-06-22", t:"Hannah and the Stranger go to 1987 and watch Mikkel eat dinner with Ines.", who:["hannah","stranger","mikkel","ines"]},
  {ep:"2.2", w:"A", d:"1987-06-22", t:"Regina is engaged to Aleksander.", who:["regina","aleksander"]},
  {ep:"2.2", w:"A", d:"2053-06-22", t:"Elisabeth's people catch Jonas in the forbidden zone. A girl, Silja, quietly lets him go. He refuels the particle and steps in.", who:["jonas","elisabeth","silja"]},
  {ep:"2.2", w:"A", d:"1987-06-22", t:"1987 Claudia digs up a time machine her older self buried back in 1954.", who:["claudia"]},

  // ---- S2E3 ----
  {ep:"2.3", w:"A", d:"1954-06-23", t:"Helge, missing for seven months, walks home and won't say a word.", who:["helge","greta"]},
  {ep:"2.3", w:"A", d:"1954-06-23", t:"Agnes and Doris share an intimate moment.", who:["agnes","doris"]},
  {ep:"2.3", w:"A", d:"1987-06-23", t:"Old Ulrich tells Egon exactly who he is. Egon reads a 1986 interview where the boy named Ulrich as his dad.", who:["ulrich","egon","michael"]},
  {ep:"2.3", w:"A", d:"1987-06-23", t:"Tannhaus tells Claudia he's been waiting for her. His book existed before he wrote it.", who:["tannhaus","claudia"]},
  {ep:"2.3", w:"A", d:"1954-06-23", t:"The old woman gives Tannhaus his own book.", who:["oldclaudia","tannhaus"]},
  {ep:"2.3", w:"A", d:"1954-06-23", t:"Noah shoots Old Claudia at the Doppler cabin. Her missing notebook pages mention Charlotte. He lies to Adam about it.", who:["noah","oldclaudia","agnes","adam"]},
  {ep:"2.3", w:"A", d:"2020-06-23", t:"1987 Claudia pops into 2020 and sees Regina losing her hair.", who:["claudia","regina"]},

  // ---- S2E4 ----
  {ep:"2.4", w:"A", d:"1921-06-23", t:"Jonas collapses in a field in 1921. Two men carry him into town, where Erna gives him food and a room. Next day he meets young Noah.", who:["jonas","noah","agnes"]},
  {ep:"2.4", w:"A", d:"2020-06-24", t:"Clausen grills Aleksander about his old name, Köhler.", who:["clausen","aleksander"]},
  {ep:"2.4", w:"A", d:"2020-06-24", t:"1987 Claudia learns Egon dies on June 26, 1987.", who:["claudia","egon"]},
  {ep:"2.4", w:"A", d:"2020-06-24", t:"Katharina learns Mikkel is alive in another time. A 1987 class photo proves it.", who:["katharina","mikkel","stranger"]},
  {ep:"2.4", w:"A", d:"2020-06-24", t:"Martha, Magnus and Franziska take Bartosz's time machine off him.", who:["martha","magnus","franziska","bartosz"]},
  {ep:"2.4", w:"A", d:"1921-06-24", t:"Under the church, Adam shows Jonas his scar: \"I am you.\" Old Jonas. Sure.", who:["adam","jonas"]},

  // ---- S2E5 ----
  {ep:"2.5", w:"A", d:"1921-06-25", t:"Adam offers Jonas a way to stop Michael's suicide.", who:["adam","jonas"], until:"2.6", later:"A lie. Jonas's visit is what causes the suicide."},
  {ep:"2.5", w:"A", d:"1987-06-25", t:"Old Ulrich breaks out and finds Mikkel. Ines drugs him and he's caught again.", who:["ulrich","mikkel","ines","egon"]},
  {ep:"2.5", w:"A", d:"1987-06-25", t:"Bernd's data shows the 1986 incident matches the Higgs mechanism.", who:["bernd","claudia"]},
  {ep:"2.5", w:"A", d:"2020-06-25", t:"Charlotte tells the Stranger that Tannhaus isn't really her grandad. Then Noah tells her he's her father.", who:["stranger","charlotte","noah","tannhaus"]},
  {ep:"2.5", w:"A", d:"1987-06-25", t:"Martha, Magnus, Franziska and Bartosz pop out in 1987.", who:["martha","magnus","franziska","bartosz"]},

  // ---- S2E6 ----
  {ep:"2.6", w:"A", d:"2019-06-20", t:"The day before Michael dies. Jonas, fresh from 1921, tells Michael he knows he's Mikkel.", who:["jonas","michael"]},
  {ep:"2.6", w:"A", d:"2019-06-20", t:"Michael says that on Nov 4, 2019, an older Jonas led him through the passage and told him to wait.", who:["michael","jonas"]},
  {ep:"2.6", w:"A", d:"2019-06-20", t:"Old Claudia tells Jonas that Adam lied. She's seen a world without Jonas in it.", who:["claudia","jonas"]},
  {ep:"2.6", w:"A", d:"2019-06-20", t:"Young Jonas and Martha sleep together. On a swing, Ulrich and Hannah's affair begins.", who:["jonas","martha","ulrich","hannah"]},
  {ep:"2.6", w:"A", d:"2019-06-20", t:"Michael writes his letter. Because of Jonas's visit. Of course.", who:["michael"]},
  {ep:"2.6", w:"A", d:"1921-06-25", t:"Adam holds Martha's St. Christopher medal. An older Magnus is with him.", who:["adam","magnus"]},

  // ---- S2E7 ----
  {ep:"2.7", w:"A", d:"1954-06-26", t:"Egon recognizes the dead old woman. Helge calls her \"the White Devil\".", who:["egon","oldclaudia","helge"]},
  {ep:"2.7", w:"A", d:"1954-06-26", t:"Hannah shows up calling herself Katharina, visits Ulrich in the asylum, and decides to stay.", who:["hannah","ulrich","egon"]},
  {ep:"2.7", w:"A", d:"1987-06-26", t:"Egon dies after a struggle with Claudia over a phone. Last words: \"You are the White Devil.\"", who:["egon","claudia"]},
  {ep:"2.7", w:"A", d:"1987-06-26", t:"Jonas, a year older, finds Claudia. Off they go, \"to the future\".", who:["jonas","claudia"]},
  {ep:"2.7", w:"A", d:"2020-06-26", t:"Clausen arrests Aleksander: the real Aleksander Köhler was Clausen's brother.", who:["clausen","aleksander"]},
  {ep:"2.7", w:"A", d:"2020-06-26", t:"Martha finds out the Stranger is Jonas. Katharina chimes in: Jonas is her nephew.", who:["martha","stranger","katharina"]},

  // ---- S2E8 ----
  {ep:"2.8", w:"A", d:"1921-06-27", t:"Noah pulls a gun on Adam. Adam: Charlotte is Elisabeth's daughter AND her mother. Agnes shoots Noah.", who:["noah","adam","agnes","elisabeth","charlotte"]},
  {ep:"2.8", w:"A", d:"2020-06-27", t:"Elisabeth finds polaroids of herself, Noah and baby Charlotte.", who:["elisabeth","noah","charlotte"]},
  {ep:"2.8", w:"A", d:"2020-06-27", t:"The Stranger locks Martha in the bunker. Claudia finds Regina and takes her away.", who:["stranger","martha","claudia","regina"]},
  {ep:"2.8", w:"A", d:"2020-06-27", t:"Katharina heads into the caves with the time machine.", who:["katharina"]},
  {ep:"2.8", w:"A", d:"2020-06-27", t:"Adam shoots Martha in front of young Jonas.", who:["adam","martha","jonas"]},
  {ep:"2.8", w:"A", d:"2020-06-27", t:"Another Martha shows up, golden gadget in hand: \"The question isn't when, but what world.\" She takes Jonas.", who:["martha_alt","jonas"]},
  {ep:"2.8", w:"A", d:"2020-06-27", t:"Apocalypse. Old Elisabeth (2053) and Charlotte (2020) stare at each other through a portal.", who:["elisabeth","charlotte"]},

  // ---- S3E1 ----
  {ep:"3.1", w:"A", d:"1987-09-21", t:"Three men with the same scar, at three ages, kill Bernd Doppler for the plant's master key.", who:["unknown","bernd"]},
  {ep:"3.1", w:"B", d:"2019-11-04", t:"In the other Winden, Jonas was never born. Ulrich is married to a pregnant Hannah, Martha dates Kilian, and Mikkel never vanished.", who:["jonas","martha_alt","ulrich","hannah","katharina"]},
  {ep:"3.1", w:"B", d:"2019-11-04", t:"A dead boy, Mads, drops into the bunker in this world too.", who:["mads"]},
  {ep:"3.1", w:"B", d:"2019-11-04", t:"An old woman with a scar tells Jonas this world will still fall apart because of him and Martha.", who:["eva","jonas"]},
  {ep:"3.1", w:"A", d:"1888-09-21", t:"An older, scarred Martha finds the Stranger in a building marked \"Tannhaus\".", who:["martha_alt","stranger"]},

  // ---- S3E2 ----
  {ep:"3.2", w:"A", d:"1888-09-22", t:"Bartosz, Magnus and Franziska are stuck in 1888 with the Stranger. The visiting Martha says Jonas is Adam.", who:["bartosz","magnus","franziska","stranger","martha_alt"]},
  {ep:"3.2", w:"A", d:"1987-09-22", t:"Katharina finds her mum, Helene Albers, working as a nurse, and promises Old Ulrich she'll get him out.", who:["katharina","helene","ulrich"]},
  {ep:"3.2", w:"A", d:"1987-09-22", t:"The scarred man kills Claudia's secretary Jasmin.", who:["unknown","jasmin"]},
  {ep:"3.2", w:"A", d:"2020-09-22", t:"After the apocalypse, Claudia looks after Regina and starts the string wall. Tronte smothers Regina.", who:["claudia","regina","tronte"]},
  {ep:"3.2", w:"A", d:"2020-09-22", t:"Teen Noah walks up to Elisabeth among the survivors.", who:["noah","elisabeth","peter"]},
  {ep:"3.2", w:"A", d:"2053-09-22", t:"Charlotte is living in 2053 with grown-up Elisabeth.", who:["charlotte","elisabeth"]},
  {ep:"3.2", w:"B", d:"2019-11-05", t:"Eva tells Jonas the ends are fixed. Her world's apocalypse comes in three days.", who:["eva","jonas"]},

  // ---- S3E3 ----
  {ep:"3.3", w:"A", d:"1888", t:"Blind factory owner Gustav Tannhaus sets off to tell the world about the time travellers. The Unknown stops his carriage and kills him.", who:["unknown","gustav"]},
  {ep:"3.3", w:"B", d:"2019-11-05", t:"Old Helge confesses to killing Mads.", who:["helge","ulrich","charlotte"]},
  {ep:"3.3", w:"B", d:"2019-11-05", t:"Jonas takes Martha through a cave door marked \"Erit Lux\" into the future, where an older Martha is waiting.", who:["jonas","martha_alt"]},
  {ep:"3.3", w:"A", d:"2053-09-23", t:"The scarred Martha reports back to Adam: she gave \"it\" to Jonas.", who:["martha_alt","adam"]},

  // ---- S3E4 ----
  {ep:"3.4", w:"A", d:"1954-09-24", t:"Hannah and Egon have an affair. She gets pregnant.", who:["hannah","egon"]},
  {ep:"3.4", w:"A", d:"1954-09-24", t:"At a clinic, Hannah (as \"Katharina\") gives her St. Christopher medal to a girl, Helene Albers.", who:["hannah","helene"]},
  {ep:"3.4", w:"A", d:"1954-09-24", t:"The scarred man gives young Tronte his missing mum Agnes's bracelet, then makes the guy at the town hall sign the plant's building permit, at gunpoint.", who:["unknown","tronte","agnes"]},
  {ep:"3.4", w:"A", d:"2053-09-24", t:"Adam tells Martha her unborn son is \"the Origin\". Agnes walks into the God particle; Silja hugs her goodbye.", who:["adam","martha_alt","agnes","silja"]},
  {ep:"3.4", w:"B", d:"2052-11-06", t:"An older Martha admits she lied about saving both worlds, and draws a family tree that loops back on itself.", who:["martha_alt","noah"]},
  {ep:"3.4", w:"B", d:"2019-11-06", t:"Jonas and the other Martha sleep together.", who:["jonas","martha_alt"]},

  // ---- S3E5 ----
  {ep:"3.5", w:"A", d:"2020-09-25", t:"Claudia meets her other-world self, who tries to recruit her to Eva's side.", who:["claudia"]},
  {ep:"3.5", w:"A", d:"2020-09-25", t:"A man kills Peter. Elisabeth kills him.", who:["peter","elisabeth"]},
  {ep:"3.5", w:"A", d:"1987-09-25", t:"Tannhaus gives teen Charlotte the watch, \"For Charlotte\". She meets Peter, the new kid in town.", who:["tannhaus","charlotte","peter"]},
  {ep:"3.5", w:"A", d:"1987-09-25", t:"Helene kills Katharina by the lake, not knowing who she is. The medal stays on the shore.", who:["helene","katharina"]},
  {ep:"3.5", w:"B", d:"2019-11-07", t:"Jonas works out that Eva lied. The Martha who brought him to her world says sorry and shoots him. Dying, he gives young Martha the medal.", who:["jonas","martha_alt","eva"]},
  {ep:"3.5", w:"A", d:"2053-09-25", t:"Adam stabilizes the God particle as Elisabeth and Charlotte walk toward it.", who:["adam","elisabeth","charlotte"]},

  // ---- S3E6 ----
  {ep:"3.6", w:"A", d:"1986-06-21", t:"The three scarred men flip switches at the plant, in both worlds, and set off the incident.", who:["unknown"]},
  {ep:"3.6", w:"A", d:"1888-09-24", t:"The Stranger burns Martha's letter: sacrifices must be made.", who:["stranger"]},
  {ep:"3.6", w:"B", d:"2019-11-08", t:"Aleksander confesses his real name is Boris Niewald. The apocalypse hits. Martha leaves with an older Magnus and Franziska.", who:["aleksander","martha_alt","magnus","franziska","bartosz"]},
  {ep:"3.6", w:"A", d:"2020-09-24", t:"In this branch Jonas survived: Claudia finds him at the ruined plant.", who:["claudia","jonas"]},
  {ep:"3.6", w:"A", d:"2053-09-24", t:"Adam takes Martha's medal and pulls the lever. The God particle swallows her.", who:["adam","martha_alt"]},

  // ---- S3E7 ----
  {ep:"3.7", w:"A", d:"1890", t:"The Stranger gets electrocuted climbing a tower that feeds power to the God particle. Silja, from 2053, meets Bartosz.", who:["stranger","silja","bartosz"]},
  {ep:"3.7", w:"A", d:"1910", t:"Silja dies giving birth to Agnes. Her son Hanno grows up to be Noah.", who:["silja","agnes","noah","bartosz"]},
  {ep:"3.7", w:"A", d:"2020", t:"Jonas tries to hang himself; Noah cuts him down. The gun won't fire either.", who:["jonas","noah"]},
  {ep:"3.7", w:"A", d:"2041", t:"Elisabeth takes newborn Charlotte back in time and leaves her with Tannhaus.", who:["elisabeth","charlotte","tannhaus"]},
  {ep:"3.7", w:"A", d:"2053-09-26", t:"Adam realizes destroying Martha changed absolutely nothing. Then Old Claudia walks in.", who:["adam","claudia"]},

  // ---- S3E8 ----
  {ep:"3.8", w:"A", d:"2053-09-26", t:"Claudia: there's a third world, the origin. Tannhaus split it trying to undo his family's death. Everything Adam did only kept the knot alive.", who:["claudia","adam","tannhaus"]},
  {ep:"3.8", w:"O", d:"1971", t:"On the bridge, Marek Tannhaus, his wife Sonja and baby Charlotte die in a car crash. Heartbroken, H.G. Tannhaus builds a time machine to undo it, and splits the world in two.", who:["marek","sonja","charlotte_o","tannhaus"]},
  {ep:"3.8", w:"O", d:"1971", t:"Jonas and the other Martha stop Marek Tannhaus's car on the night of the crash. They, and everything from the knot, fade away.", who:["jonas","martha_alt","marek","sonja","charlotte_o","tannhaus"]},
  {ep:"3.8", w:"O", d:null, t:"At a dinner at the Kahnwald house, Hannah says she's pregnant and likes the name Jonas.", who:["hannah","regina","peter","benni","torben"]}
];

const JOURNEYS = [
  {ep:"1.2", who:"mikkel",  from:"2019", to:"1986", how:"Caves"},
  { ep:"1.2", who:"stranger", from:"Unknown year", to:"2019", how:"Unknown" },
  {ep:"1.5", who:"stranger",from:"2019", to:"1986", how:"Caves"},
  {ep:"1.6", who:"jonas",   from:"2019", to:"1986", how:"Caves"},
  {ep:"1.7", who:"helge",   from:"1986", to:"2019", how:"Bunker passage", note:"to take boys"},
  {ep:"1.8", who:"ulrich",  from:"2019", to:"1953", how:"Caves"},
  
  {ep:"1.9", who:"noah",    from:"1953", to:"2019", how:"Unknown", note:"seen unaged in 1953, 1986, 2019"},
  {ep:"1.10",who:"helge",   from:"2019", to:"1986", how:"Caves", note:"old Helge"},
  {ep:"1.10",who:"jonas",   from:"1986", to:"2052", how:"Wormhole"},
  {ep:"1.10",who:"helge",   from:"1953", to:"1986", how:"Wormhole", note:"young Helge"},
  {ep:"2.2", who:"jonas",   from:"2053", to:"1921", how:"God particle", toAt:"2.4" },
  {ep:"2.2", who:"hannah",  from:"2020", to:"1987", how:"Caves", note:"with the Stranger"},
  {ep:"2.2", who:"oldclaudia",from:"?", to:"1987 · 1954", how:"Device"},
  {ep:"2.3", who:"claudia", from:"1987", to:"2020", how:"Device"},
  {ep:"2.5", who:"martha",  from:"2020", to:"1987", how:"Caves", note:"with Magnus, Franziska, Bartosz"},
  {ep:"2.5", who:"jonas",   from:"1921", to:"2019", how:"God particle", note:"to June 20, 2019"},
  {ep:"2.7", who:"hannah",  from:"2020", to:"1954", how:"Device"},
  {ep:"2.7", who:"jonas",   from:"1987", to:"2020", how:"Device", note:"with Claudia (1987)", toAt:"2.8" },
  {ep:"2.8", who:"katharina",from:"2020", to:"?", how:"Caves"},
  {ep:"2.8", who:"jonas",   from:"2020 (A)", to:"Other world", how:"Orb", note:"taken by the other Martha"},
  {ep:"3.1", who:"martha_alt",from:"Other world", to:"1888", how:"Orb"},
  {ep:"3.2", who:"katharina",from:"2020", to:"1987", how:"Caves"},
  {ep:"3.2", who:"charlotte",from:"2020", to:"2053", how:"Portal"},
  {ep:"3.2", who:"bartosz", from:"2020", to:"1888", how:"?", note:"with Magnus and Franziska; the Stranger is there too"},
  {ep:"3.3", who:"martha_alt",from:"1888", to:"2053", how:"Orb"},
  {ep:"3.3", who:"jonas",   from:"2019 (B)", to:"2052 (B)", how:"Erit Lux door"},
  {ep:"3.4", who:"agnes",   from:"2053", to:"?", how:"God particle"},
  {ep:"3.7", who:"silja",   from:"2053", to:"1890", how:"God particle"},
  {ep:"3.7", who:"elisabeth",from:"2053", to:"2041", how:"Device", note:"takes baby Charlotte"},
  {ep:"3.8", who:"jonas",   from:"2020 (A)", to:"Origin world", how:"Orb", note:"via the other world's 2019, where he takes Martha with him"}
];

const MYSTERIES = [
  {q:"Where is Erik Obendorf?", ep:"1.1", a:[{ep:"1.7", t:"Taken by Helge Doppler to his bunker room."},{ep:"1.8", t:"Two dead boys turn up in 1953; the show implies Erik and Yasin."}]},
  {q:"What happened to Mikkel?", ep:"1.1", a:[{ep:"1.2", t:"He walked out of the caves in 1986."},{ep:"1.5", t:"He grew up as Michael Kahnwald, Jonas's father."}]},
  {q:"Who is the dead boy with burned eyes?", ep:"1.1", a:[{ep:"1.6", t:"Mads Nielsen, missing since 1986."}]},
  {q:"What did Michael's letter say?", ep:"1.1", a:[{ep:"1.5", t:"That he was Mikkel, the boy from 2019."}]},
  {q:"Why did Michael kill himself?", ep:"1.1", a:[{ep:"2.6", t:"Jonas's visit on June 20, 2019 made him face who he was."}]},
  {q:"Who is the hooded kidnapper?", ep:"1.1", a:[{ep:"1.7", t:"Helge Doppler, in 1986, working with Noah."}]},
  {q:"What does Helge mean, \"It's going to happen again\"?", ep:"1.1", a:[{ep:"1.7", t:"He remembers what he did in 1986."}]},
  {q:"Who is the Stranger?", ep:"1.2", a:[{ep:"1.8", t:"He says he came from the future."},{ep:"1.10", t:"He is Jonas, grown up."}]},
  {q:"What's behind the steel door in the caves?", ep:"1.2", a:[{ep:"1.3", t:"Yellow barrels of nuclear waste hidden after a 1986 incident."},{ep:"1.9", t:"Aleksander sealed it for Claudia."}]},
  {q:"Where was Tronte the night Mikkel vanished?", ep:"1.2", a:[{ep:"1.10", t:"In the bunker with Peter and Mads's body."}]},
  {q:"Who is Noah?", ep:"1.4", a:[{ep:"1.5", t:"Poses as a priest."},{ep:"1.9", t:"A time traveller, unchanged across 1953, 1986 and 2019."},{ep:"2.5", t:"Charlotte's father."},{ep:"3.7", t:"Hanno, son of Bartosz and Silja."}]},
  {q:"Where was Peter that night?", ep:"1.4", a:[{ep:"1.10", t:"At the bunker, where Mads's body fell through a flash of light."}]},
  {q:"Why every 33 years?", ep:"1.5", a:[{ep:"1.8", t:"Tannhaus: the lunar and solar calendars realign every 33 years."}]},
  {q:"Who gave the Stranger his device?", ep:"1.3", a:[{ep:"1.8", t:"It bears Tannhaus's initials."},{ep:"1.9", t:"An old woman brought Tannhaus the plans."}]},
  {q:"Who is the old woman giving orders?", ep:"1.10", a:[{ep:"2.2", t:"Claudia Tiedemann, from the future."},{ep:"3.8", t:"She wanted a world where Regina could live."}]},
  {q:"Who is the soldier in 2052?", ep:"1.10", a:[{ep:"2.1", t:"Elisabeth Doppler, grown up."}]},
  {q:"Who is Adam?", ep:"2.1", a:[{ep:"2.4", t:"Jonas, very old."}]},
  {q:"What happens on June 27, 2020?", ep:"2.1", a:[{ep:"2.8", t:"The apocalypse."}]},
  {q:"Who is the \"Inspector\" in the asylum?", ep:"2.2", a:[{ep:"2.3", t:"Ulrich Nielsen, still locked up since 1953."}]},
  {q:"What do the missing pages say about Charlotte?", ep:"2.3", a:[{ep:"2.5", t:"Noah is her father."},{ep:"2.8", t:"Elisabeth is her mother, and her daughter."}]},
  {q:"Who is the White Devil?", ep:"2.2", a:[{ep:"2.7", t:"Egon's last words name Claudia."}]},
  {q:"Who is the other Martha?", ep:"2.8", a:[{ep:"3.1", t:"Martha from another world, one where Jonas was never born."}]},
  {q:"Who are the men with the scar?", ep:"3.1", a:[{ep:"3.8", t:"One man at three ages: Jonas and Martha's son, the Origin."}]},
  {q:"Who is Eva?", ep:"3.1", a:[{ep:"3.2", t:"An older Martha from the other world."}]},
  {q:"Who killed Regina?", ep:"3.2", a:[{ep:"3.2", t:"Tronte."}]},
  {q:"What happened to Katharina?", ep:"2.8", a:[{ep:"3.2", t:"She reached 1987."},{ep:"3.5", t:"Killed by her own mother, Helene."}]},
  {q:"What is \"the Origin\"?", ep:"3.4", a:[{ep:"3.8", t:"Jonas and Martha's son, and the knot's source: a third world split by Tannhaus."}]},
  {q:"Why can't the Stranger remember Martha's world?", ep:"3.2", a:[{ep:"3.6", t:"In his branch, the other Martha never took him."}]},
  {q:"Who is Silja?", ep:"3.4", a:[{ep:"3.7", t:"Hannah and Egon's daughter; mother of Noah and Agnes."}]},
  {q:"How does it end?", ep:"3.8", a:[{ep:"3.8", t:"Jonas and Martha stop the origin crash. The knot never happens."}]}
];

const GLOSSARY = [
  {term:"The caves", ep:"1.1", t:"Winden's caves, near the plant. Kids go there for drugs."},
  {term:"The passage", ep:"1.3", t:"A route through the caves that links 1986 and 2019, 33 years apart."},
  {term:"The bunker", ep:"1.4", t:"A hidden room near the Doppler cabin in the forest."},
  {term:"Sic Mundus Creatus Est", ep:"1.6", t:"\"Thus the world was created\": Latin words from the Emerald Tablet, carved on the cave door."},
  {term:"Sic Mundus", ep:"2.1", t:"A secret society led by Adam, headquartered under the church in 1921."},
  {term:"Triquetra", ep:"1.8", t:"Three interlinked arcs: past, present and future, per Tannhaus."},
  {term:"The 33-year cycle", ep:"1.8", t:"Lunar and solar years realign every 33 years. The passage spans exactly that."},
  {term:"The chair", ep:"1.7", t:"Helge and Noah's device in the bunker. Noah calls it an ark."},
  {term:"The apparatus", ep:"1.10", t:"Tannhaus's portable time machine, powered by Cesium-137."},
  {term:"God particle", ep:"2.1", t:"A sphere of dark matter at the plant that can send people through time."},
  {term:"The White Devil", ep:"2.2", t:"Helge's name for someone he fears."},
  {term:"St. Christopher medal", ep:"2.5", t:"Martha's pendant, patron saint of travellers. It keeps turning up."},
  {term:"The knot", ep:"2.8", t:"Adam's word for the loop of families tied across time."},
  {term:"Erit Lux", ep:"3.3", t:"\"Let there be light\": the cave door in the other world."},
  {term:"The Origin", ep:"3.4", t:"Adam's name for Martha's unborn son, the bridge between worlds."},
  {term:"The origin world", ep:"3.8", t:"A third world, before the split, where none of this happens."}
];

const RECAPS = {
  "1.1":"Michael Kahnwald's suicide still hangs over Winden. Erik Obendorf is missing, and on a night trip to the caves little Mikkel Nielsen vanishes too. Next morning a dead boy turns up: burned-out eyes, 80s clothes. Not Mikkel.",
  "1.2":"The police search the caves and the plant. A scarred Stranger checks into the hotel and covers his room in notes about time. Jonas finds his dad's cave map. Mikkel walks out of the caves... into 1986.",
  "1.3":"In 1986, Mikkel bumps into younger versions of his whole family. 1986 Claudia takes over the plant and learns about the hidden barrels. Father and son almost reach each other through the caves, 33 years apart.",
  "1.4":"Charlotte catches Peter lying. A man called Noah gives Elisabeth a pocket watch. Old Helge keeps escaping, insisting he has to stop someone. And a hooded man tells Yasin \"Noah sent me\".",
  "1.5":"Yasin is gone. In 1986 a priest called Noah drops in on Mikkel. Ulrich dumps Hannah. A package from the Stranger finally reveals what Michael's letter said, and it's a big one.",
  "1.6":"Ulrich digs into the 1986 case and his parents' secrets. Jonas follows the red thread to a door marked Sic Mundus Creatus Est and comes out in 1986. Ulrich works out who the dead boy is.",
  "1.7":"Jonas explores 1986 and the Stranger warns him not to mess with the past. Ulrich realizes the question isn't how the boys were taken, but when, and chases Old Helge into the caves.",
  "1.8":"Ulrich lands in 1953 and meets his family as kids, and Helge as a boy. It does not go well. In 1986, the Stranger tells Tannhaus where he's really from.",
  "1.9":"In 1953 Ulrich gets arrested. In 1986 a stranger with two passports shows up. In 2019 Hannah turns blackmailer and the Stranger cracks open a barrel.",
  "1.10":"Peter's mystery night is explained. The Stranger reveals himself to Jonas. A wormhole rips through 1953, 1986 and 2019. Jonas wakes up in a wrecked 2052.",
  "2.1":"Six months on: June 2020. Jonas is stuck in a wasted 2052. Sic Mundus works out of 1921 under a scarred leader called Adam. The Stranger tells Hannah who he is. The notebook names June 27 as the end.",
  "2.2":"In 1987, an old woman tells Claudia who she is, and Egon meets an inmate called the Inspector. Hannah sees where her husband grew up. Jonas steps into the God particle.",
  "2.3":"In 1954 Helge comes home silent and Old Claudia meets Tannhaus. In 1987 Egon finds out who the Inspector is. Noah finds the notebook's missing pages and lies to Adam about them.",
  "2.4":"Jonas wakes up in 1921. Clausen closes in on Aleksander. Katharina finds out where Mikkel is. Under the church, Adam tells Jonas who he is.",
  "2.5":"Adam offers Jonas a way to save his dad. Old Ulrich breaks out in 1987 and finds Mikkel. Charlotte learns who her father is. The teens make it to 1987.",
  "2.6":"June 20, 2019: the day before Michael's suicide. Jonas tries to stop it. Old Claudia tells Jonas the truth about Adam.",
  "2.7":"In 1954 the old woman's body gets identified. In 1987 Egon dies and Claudia leaves with Jonas. In 2020 Clausen arrests Aleksander, and Martha finds out who the Stranger is.",
  "2.8":"Apocalypse day. Noah confronts Adam about Charlotte. The Stranger hides Martha, but Adam finds her anyway. As the end hits, another Martha shows up for Jonas.",
  "3.1":"Jonas is in a Winden where he was never born, and everything is slightly off. Three scarred men kill Bernd in 1987. An older Martha finds the Stranger in 1888.",
  "3.2":"The teens are stuck in 1888. Katharina reaches 1987 and finds her mum. After the apocalypse, Claudia looks after Regina. Jonas meets Eva.",
  "3.3":"Eva calls Jonas and Martha Adam and Eva. In the other world Helge confesses. The scarred Martha leaves 1888 and reports to Adam.",
  "3.4":"In 1954: Hannah and Egon. The scarred man meets young Tronte. In 2053, Adam tells Martha her son is the Origin, and Agnes walks into the God particle.",
  "3.5":"Claudia meets her other self. Katharina's escape plan ends at the lake. In the other world, Jonas spots Eva's lie, too late.",
  "3.6":"The other world's apocalypse arrives. In another branch, Jonas lived. The June 1986 incident gets triggered. Adam makes his move against the Origin.",
  "3.7":"The loop, from the inside: how the Stranger becomes Adam, where Noah and Agnes come from, how Charlotte ended up with Tannhaus. Adam's plan fails.",
  "3.8":"Claudia shows Adam the way out: a third, origin world. Jonas and Martha go back to stop the crash that started it all."
};

// Details to notice. src = where the observation is recorded.
const NOTES = {
  "1.1":[{k:"Detail", t:"Michael's letter says not to open it before 10:13 pm on 4 November, the same time Mikkel goes missing that night.", src:"Dark Wiki"},{k:"Detail", t:"The Waldhotel's key board has 21 room keys, and only room 8's is in use.", src:"Dark Wiki"},{k:"Detail", t:"Mikkel's magic trick comes with the line \"The question isn't how, it's when\".", src:"Dark Wiki"},{k:"Colour", t:"Yellow keeps turning up: Jonas's raincoat, Mikkel's trick props, the cassette in the boy's Walkman. Red marks others: Erik's jacket, the hotel wallpaper.", src:"Dark Wiki"},{k:"Real world", t:"Raider, the chocolate bar Jana says Mads loved, was the German name for Twix until 1991.", src:"Dark Wiki"},{k:"Real world", t:"Jonas calls déjà vu \"a glitch in the matrix\", and Bartosz compares the kidnapper to the witch in the Grimms' Hansel and Gretel.", src:"Dark Wiki"},{k:"Music", t:"The opening theme is \"Goodbye\" by Apparat with Soap & Skin. The TV in Erik's room plays Nena's \"Irgendwie, irgendwo, irgendwann\".", src:"Dark Wiki"}],
  "1.2":[{k:"Detail", t:"The Stranger turns the newspaper headline's \"Wo\" (where) into \"Wann\" (when).", src:"Dark Wiki"},{k:"Detail", t:"This is the first episode with scenes set in 1986, and the coin found with the boy is a 1986 pfennig.", src:"Dark Wiki"},{k:"Echo", t:"Teen Katharina smacks Ulrich on the back of the head, just as Magnus does to Mikkel in 2019.", src:"Dark Wiki"},{k:"Detail", t:"The Stranger covers his hotel room wall with pictures from myths.", src:"Dark Wiki"},{k:"Music", t:"\"Industry\" by Mire Kay plays over the grieving Nielsen family.", src:"Dark Wiki"}],
  "1.3":[{k:"Detail", t:"This is the first episode to use split screens. Agnes Obel's \"Familiar\" plays over them.", src:"Dark Wiki"},{k:"Echo", t:"In both 1986 and 2019 a Nielsen boy is missing, the lights flicker and animals die: sheep then, birds now.", src:"Dark Wiki"},{k:"Detail", t:"Teen Ulrich's \"NO FUTURE\" scrawl matches the graffiti in the power plant car park.", src:"Dark Wiki"},{k:"Detail", t:"Teen Ulrich wishes for \"a world without Winden\".", src:"Dark Wiki"},{k:"Real world", t:"The 1986 news about a chemical fire is real: the Sandoz warehouse fire near Basel poisoned the Rhine that November.", src:"Dark Wiki"},{k:"Real world", t:"1986 details: Hannah picks Nino D'Angelo over Falco, Mikkel solves a Rubik's Cube on Egon's desk, and Bernd quotes Isaac Newton.", src:"Dark Wiki"},{k:"Music", t:"Tears for Fears' \"Shout\" plays as Mikkel walks into the 1986 school.", src:"Dark Wiki"}],
  "1.4":[{k:"Detail", t:"The opening montage gives the first look at the Emerald Tablet.", src:"r/DarK rewatch notes"},{k:"Detail", t:"A red thread is tied to a bike.", src:"r/DarK rewatch notes"},{k:"Detail", t:"Peter anxiously cleans grains of red soil off his car mat.", src:"Dark Wiki"}],
  "1.5":[{k:"Detail", t:"The episode cuts between 2019 and 1986 without showing the year on screen. A loud tick marks each jump.", src:"Dark Wiki"},{k:"Echo", t:"Ulrich says everything is the same as it was 33 years ago, and Charlotte notices the same 33-year pattern.", src:"Dark Wiki"},{k:"Words", t:"Martha rehearses \"Ariadne\": in the myth, Ariadne's thread guides Theseus out of the Minotaur's labyrinth. The Stranger's wall shows the same labyrinth.", src:"Dark Wiki"},{k:"Real world", t:"Teen Hannah quotes \"The Breakfast Club\" (1985) to Ulrich.", src:"Dark Wiki"},{k:"Detail", t:"The Kahnwald house address is Felding 8.", src:"Dark Wiki"},{k:"Music", t:"Soap & Skin's \"Me and the Devil\" plays as teen Ulrich is arrested.", src:"Dark Wiki"}],
  "1.6":[{k:"Words", t:"The title is Latin for \"Thus the world was created\".", src:"Dark Wiki"},{k:"Detail", t:"The cave door carries the title words and a triquetra.", src:"TV Tropes"}],
  "1.8":[{k:"Real world", t:"The 1953 news Ulrich hears is real: Elizabeth II's coronation, the first ascent of Nanga Parbat and Stalin's death.", src:"Dark Wiki"},{k:"Real world", t:"The Nielsens arrive in a Lloyd 300, a car built from 1950 to 1953, and Ines jokes about the 1953 film \"Invaders from Mars\".", src:"Dark Wiki"},{k:"Words", t:"The Einstein-Rosen bridge mentioned here is the scientific name for a wormhole. Tannhaus draws the triquetra: past, present, future.", src:"Dark Wiki"},{k:"Echo", t:"Ulrich drags the beaten young Helge into the bunker, mirroring Helge dragging a body in S1E7.", src:"Dark Wiki"},{k:"Echo", t:"Young Helge collects dead birds, just as Charlotte finds them in 2019.", src:"Dark Wiki"},{k:"Detail", t:"Bernd walks with a cane in 1953 and uses a wheelchair in 1986.", src:"Dark Wiki"},{k:"Music", t:"\"Es wird ja alles wieder gut\" by Detlev Lais plays as Helge comes home in 1953.", src:"Dark Wiki"}],
  "1.9":[{k:"Real world", t:"Claudia says Tronte's haircut makes him look like James Dean, the 1950s film star.", src:"Dark Wiki"},{k:"Words", t:"Noah calls the chair his \"ark\", a nod to Noah's Ark in Genesis.", src:"Dark Wiki"},{k:"Echo", t:"Egon and Ulrich clash in 1953 just as they do in 1986.", src:"Dark Wiki"}],
  "1.10":[{k:"Words", t:"Alpha and omega are the first and last letters of the Greek alphabet; in Revelation the phrase means \"the beginning and the end\".", src:"Dark Wiki"},{k:"Echo", t:"Jonas and Helge reaching toward each other through the wormhole echoes Michelangelo's \"The Creation of Adam\".", src:"Dark Wiki"},{k:"Echo", t:"Young Helge wakes in the same forest watchtower where Jonas woke in S1E7.", src:"Dark Wiki"},{k:"Detail", t:"Ines's copy of the letter looks new; the Stranger's is worn from being carried for 33 years.", src:"Dark Wiki"}],
  "2.1":[{k:"Detail", t:"At the end, Clausen is reading a letter.", src:"r/DarK episode discussion"}],
  "2.6":[{k:"Detail", t:"Jonas finds the St. Christopher medal on the lake beach.", src:"Dark Wiki"}],
  "2.7":[{k:"Detail", t:"Adam: \"Pain is their ship, desire their compass.\"", src:"Dark Wiki"}],
  "3.1":[{k:"Detail", t:"The other world is mirrored. Viewers noticed watches, scars and even the door hinge flipped.", src:"r/DarK"}],
  "3.3":[{k:"Detail", t:"The other world's door reads \"Erit Lux\". The bunker is shot from the opposite side of the 180° line.", src:"r/DarK episode discussion"}]
};

// ---------- The three worlds (from the official Netflix guide's per-episode family trees) ----------
// A = Jonas's world (later called Adam's world), B = Martha's world (later Eva's world), C = the origin world.
// Every person belongs to one world; "twin" names their counterpart in Jonas's world.
const WORLD_OF = {martha_alt:"B", eva:"B", marek:"C", sonja:"C", charlotte_o:"C"};
const WORLD_POS = {martha_alt:[13,3], eva:[1,0]};
const WORLD_TWIN = {martha_alt:"martha"};
CHARACTERS.forEach(c => { if (c.id === "martha_alt" || c.id === "eva") c.fam = "nielsen"; c.world = WORLD_OF[c.id] || "A"; if (WORLD_POS[c.id]) c.pos = WORLD_POS[c.id]; if (WORLD_TWIN[c.id]) c.twin = WORLD_TWIN[c.id]; });
const WORLD_CHARS = [{"id": "magnus_b", "name": "Magnus Nielsen", "fam": "nielsen", "world": "B", "ep": "3.1", "twin": "magnus", "code": "C43", "pos": [12, 3], "role": [{"ep": "3.1", "t": "Magnus Nielsen in the other world"}], "bio": [{"ep": "3.1", "t": "Magnus Nielsen as they exist in the other world."}]}, {"id": "mikkel_b", "name": "Mikkel Nielsen", "fam": "nielsen", "world": "B", "ep": "3.1", "twin": "mikkel", "code": "C44", "pos": [14, 3], "role": [{"ep": "3.1", "t": "Mikkel Nielsen in the other world"}], "bio": [{"ep": "3.1", "t": "Mikkel Nielsen as they exist in the other world."}, {"ep": "3.1", "t": "Never went missing: he grew up in his own time."}]}, {"id": "ulrich_b", "name": "Ulrich Nielsen", "fam": "nielsen", "world": "B", "ep": "3.1", "twin": "ulrich", "code": "C45", "pos": [12.5, 2], "role": [{"ep": "3.1", "t": "Ulrich Nielsen in the other world"}], "bio": [{"ep": "3.1", "t": "Ulrich Nielsen as they exist in the other world."}, {"ep": "3.1", "t": "Police chief. Married to Hannah, who is pregnant with his child."}]}, {"id": "katharina_b", "name": "Katharina Nielsen", "fam": "albers", "world": "B", "ep": "3.1", "twin": "katharina", "code": "C46", "pos": [13.5, 2], "role": [{"ep": "3.1", "t": "Katharina Nielsen in the other world"}], "bio": [{"ep": "3.1", "t": "Katharina Nielsen as they exist in the other world."}]}, {"id": "mads_b", "name": "Mads Nielsen", "fam": "nielsen", "world": "B", "ep": "3.1", "twin": "mads", "code": "C47", "pos": [14.5, 2], "role": [{"ep": "3.1", "t": "Mads Nielsen in the other world"}], "bio": [{"ep": "3.1", "t": "Mads Nielsen as they exist in the other world."}]}, {"id": "franziska_b", "name": "Franziska Doppler", "fam": "doppler", "world": "B", "ep": "3.1", "twin": "franziska", "code": "C48", "pos": [5, 3], "role": [{"ep": "3.1", "t": "Franziska Doppler in the other world"}], "bio": [{"ep": "3.1", "t": "Franziska Doppler as they exist in the other world."}, {"ep": "3.1", "t": "Deaf in this world."}]}, {"id": "elisabeth_b", "name": "Elisabeth Doppler", "fam": "doppler", "world": "B", "ep": "3.1", "twin": "elisabeth", "code": "C49", "pos": [6, 3], "role": [{"ep": "3.1", "t": "Elisabeth Doppler in the other world"}], "bio": [{"ep": "3.1", "t": "Elisabeth Doppler as they exist in the other world."}]}, {"id": "peter_b", "name": "Peter Doppler", "fam": "doppler", "world": "B", "ep": "3.1", "twin": "peter", "code": "C50", "pos": [5, 2], "role": [{"ep": "3.1", "t": "Peter Doppler in the other world"}], "bio": [{"ep": "3.1", "t": "Peter Doppler as they exist in the other world."}, {"ep": "3.1", "t": "A priest in this world."}]}, {"id": "charlotte_b", "name": "Charlotte Doppler", "fam": "doppler", "world": "B", "ep": "3.1", "twin": "charlotte", "code": "C51", "pos": [6, 2], "role": [{"ep": "3.1", "t": "Charlotte Doppler in the other world"}], "bio": [{"ep": "3.1", "t": "Charlotte Doppler as they exist in the other world."}]}, {"id": "helge_b", "name": "Helge Doppler", "fam": "doppler", "world": "B", "ep": "3.1", "twin": "helge", "code": "C52", "pos": [5.5, 1], "role": [{"ep": "3.1", "t": "Helge Doppler in the other world"}], "bio": [{"ep": "3.1", "t": "Helge Doppler as they exist in the other world."}, {"ep": "3.3", "t": "Confesses to killing Mads."}]}, {"id": "bartosz_b", "name": "Bartosz Tiedemann", "fam": "tiedemann", "world": "B", "ep": "3.1", "twin": "bartosz", "code": "C53", "pos": [8.25, 3], "role": [{"ep": "3.1", "t": "Bartosz Tiedemann in the other world"}], "bio": [{"ep": "3.1", "t": "Bartosz Tiedemann as they exist in the other world."}]}, {"id": "aleksander_b", "name": "Aleksander Tiedemann", "fam": "tiedemann", "world": "B", "ep": "3.1", "twin": "aleksander", "code": "C54", "pos": [8.75, 2], "role": [{"ep": "3.1", "t": "Aleksander Tiedemann in the other world"}], "bio": [{"ep": "3.1", "t": "Aleksander Tiedemann as they exist in the other world."}, {"ep": "3.6", "t": "Confesses his real name is Boris Niewald."}]}, {"id": "regina_b", "name": "Regina Tiedemann", "fam": "tiedemann", "world": "B", "ep": "3.1", "twin": "regina", "code": "C55", "pos": [7.75, 2], "role": [{"ep": "3.1", "t": "Regina Tiedemann in the other world"}], "bio": [{"ep": "3.1", "t": "Regina Tiedemann as they exist in the other world."}]}, {"id": "claudia_b", "name": "Claudia Tiedemann", "fam": "tiedemann", "world": "B", "ep": "3.5", "twin": "claudia", "code": "C56", "pos": [8.25, 1], "role": [{"ep": "3.5", "t": "Claudia Tiedemann in the other world"}], "bio": [{"ep": "3.5", "t": "Claudia Tiedemann as they exist in the other world."}]}, {"id": "egon_b", "name": "Egon Tiedemann", "fam": "tiedemann", "world": "B", "ep": "3.6", "twin": "egon", "code": "C57", "pos": [7.75, 0], "role": [{"ep": "3.6", "t": "Egon Tiedemann in the other world"}], "bio": [{"ep": "3.6", "t": "Egon Tiedemann as they exist in the other world."}]}, {"id": "hannah_b", "name": "Hannah Nielsen", "fam": "kahnwald", "world": "B", "ep": "3.1", "twin": "hannah", "code": "C58", "pos": [11.5, 2], "role": [{"ep": "3.1", "t": "Hannah Nielsen in the other world"}], "bio": [{"ep": "3.1", "t": "Hannah Nielsen as they exist in the other world."}, {"ep": "3.1", "t": "Married to Ulrich and pregnant. She has never had a son called Jonas."}]}, {"id": "kilian_b", "name": "Kilian Obendorf", "fam": "obendorf", "world": "B", "ep": "3.1", "twin": null, "code": "C59", "pos": [18, 3], "role": [{"ep": "3.1", "t": "Kilian Obendorf in the other world"}], "bio": [{"ep": "3.1", "t": "Kilian Obendorf as they exist in the other world."}, {"ep": "3.1", "t": "Erik's brother, and Martha's boyfriend in this world."}]}, {"id": "jurgen_b", "name": "Jürgen Obendorf", "fam": "obendorf", "world": "B", "ep": "3.1", "twin": "jurgen", "code": "C60", "pos": [16.5, 2], "role": [{"ep": "3.1", "t": "Jürgen Obendorf in the other world"}], "bio": [{"ep": "3.1", "t": "Jürgen Obendorf as they exist in the other world."}]}, {"id": "noah_b", "name": "Noah", "fam": "unknown", "world": "B", "ep": "3.4", "twin": "noah", "code": "C62", "pos": [1, 1], "role": [{"ep": "3.4", "t": "Noah in the other world"}], "bio": [{"ep": "3.4", "t": "Noah as they exist in the other world."}]}, {"id": "torben_b", "name": "Torben Wöller", "fam": "others", "world": "B", "ep": "3.1", "twin": "torben", "code": "C63", "pos": [19, 2], "role": [{"ep": "3.1", "t": "Torben Wöller in the other world"}], "bio": [{"ep": "3.1", "t": "Torben Wöller as they exist in the other world."}, {"ep": "3.1", "t": "Missing an arm in this world."}]}, {"id": "benjamin_b", "name": "Benjamin Wöller", "fam": "others", "world": "B", "ep": "3.1", "twin": "benni", "code": "C64", "pos": [20, 2], "role": [{"ep": "3.1", "t": "Benjamin Wöller in the other world"}], "bio": [{"ep": "3.1", "t": "Benjamin Wöller as they exist in the other world."}]}, {"id": "tannhaus_c", "name": "H.G. Tannhaus", "fam": "tannhaus", "world": "C", "ep": "3.8", "twin": "tannhaus", "code": "C65", "pos": [3, 0], "role": [{"ep": "3.8", "t": "H.G. Tannhaus in the origin world"}], "bio": [{"ep": "3.8", "t": "H.G. Tannhaus as they exist in the origin world."}]}, {"id": "katharina_c", "name": "Katharina Albers", "fam": "albers", "world": "C", "ep": "3.8", "twin": "katharina", "code": "C69", "pos": [13.5, 2], "role": [{"ep": "3.8", "t": "Katharina Albers in the origin world"}], "bio": [{"ep": "3.8", "t": "Katharina Albers as they exist in the origin world."}]}, {"id": "regina_c", "name": "Regina Doppler", "fam": "tiedemann", "world": "C", "ep": "3.8", "twin": "regina", "code": "C70", "pos": [7.75, 2], "role": [{"ep": "3.8", "t": "Regina Doppler in the origin world"}], "bio": [{"ep": "3.8", "t": "Regina Doppler as they exist in the origin world."}, {"ep": "3.8", "t": "Claudia's daughter in the origin world."}]}, {"id": "peter_c", "name": "Peter Doppler", "fam": "doppler", "world": "C", "ep": "3.8", "twin": "peter", "code": "C71", "pos": [5, 2], "role": [{"ep": "3.8", "t": "Peter Doppler in the origin world"}], "bio": [{"ep": "3.8", "t": "Peter Doppler as they exist in the origin world."}, {"ep": "3.8", "t": "With Bernadette in the origin world."}]}, {"id": "bernadette_c", "name": "Bernadette Wöller", "fam": "others", "world": "C", "ep": "3.8", "twin": "benni", "code": "C72", "pos": [6, 2], "role": [{"ep": "3.8", "t": "Bernadette Wöller in the origin world"}], "bio": [{"ep": "3.8", "t": "Bernadette Wöller as they exist in the origin world."}]}, {"id": "hannah_c", "name": "Hannah Wöller", "fam": "kahnwald", "world": "C", "ep": "3.8", "twin": "hannah", "code": "C73", "pos": [11.5, 2], "role": [{"ep": "3.8", "t": "Hannah Wöller in the origin world"}], "bio": [{"ep": "3.8", "t": "Hannah Wöller as they exist in the origin world."}, {"ep": "3.8", "t": "Married to Torben. At a dinner party she says she's pregnant and likes the name Jonas."}]}, {"id": "torben_c", "name": "Torben Wöller", "fam": "others", "world": "C", "ep": "3.8", "twin": "torben", "code": "C74", "pos": [12.5, 2], "role": [{"ep": "3.8", "t": "Torben Wöller in the origin world"}], "bio": [{"ep": "3.8", "t": "Torben Wöller as they exist in the origin world."}]}, {"id": "erik_b", "name": "Erik Obendorf", "fam": "obendorf", "world": "B", "ep": "3.1", "twin": "erik", "code": "C75", "pos": [17, 3], "role": [{"ep": "3.1", "t": "Erik Obendorf in the other world"}], "bio": [{"ep": "3.1", "t": "Erik Obendorf as they exist in the other world."}]}, {"id": "tronte_b", "name": "Tronte Nielsen", "fam": "nielsen", "world": "B", "ep": "3.1", "twin": "tronte", "code": "C82", "pos": [13, 1], "role": [{"ep": "3.1", "t": "Tronte Nielsen in the other world"}], "bio": [{"ep": "3.1", "t": "Tronte Nielsen as they exist in the other world."}]}, {"id": "jana_b", "name": "Jana Nielsen", "fam": "nielsen", "world": "B", "ep": "3.1", "twin": "jana", "code": "C83", "pos": [14, 1], "role": [{"ep": "3.1", "t": "Jana Nielsen in the other world"}], "bio": [{"ep": "3.1", "t": "Jana Nielsen as they exist in the other world."}]}, {"id": "hermann_b", "name": "Hermann Albers", "fam": "albers", "world": "B", "ep": "3.1", "twin": "hermann", "code": "C84", "pos": [15.5, 1], "role": [{"ep": "3.1", "t": "Hermann Albers in the other world"}], "bio": [{"ep": "3.1", "t": "Hermann Albers as they exist in the other world."}]}, {"id": "agnes_b", "name": "Agnes Nielsen", "fam": "nielsen", "world": "B", "ep": "3.1", "twin": "agnes", "code": "C85", "pos": [13, 0], "role": [{"ep": "3.1", "t": "Agnes Nielsen in the other world"}], "bio": [{"ep": "3.1", "t": "Agnes Nielsen as they exist in the other world."}]}, {"id": "ines_b", "name": "Ines Kahnwald", "fam": "kahnwald", "world": "B", "ep": "3.1", "twin": "ines", "code": "C86", "pos": [10.5, 1], "role": [{"ep": "3.1", "t": "Ines Kahnwald in the other world"}], "bio": [{"ep": "3.1", "t": "Ines Kahnwald as they exist in the other world."}]}, {"id": "daniel_b", "name": "Daniel Kahnwald", "fam": "kahnwald", "world": "B", "ep": "3.1", "twin": "daniel", "code": "C87", "pos": [10.5, 0], "role": [{"ep": "3.1", "t": "Daniel Kahnwald in the other world"}], "bio": [{"ep": "3.1", "t": "Daniel Kahnwald as they exist in the other world."}]}, {"id": "sebastian_b", "name": "Sebastian Kruger", "fam": "kahnwald", "world": "B", "ep": "3.1", "twin": "sebastian", "code": "C88", "pos": [11.75, 1], "role": [{"ep": "3.1", "t": "Sebastian Kruger in the other world"}], "bio": [{"ep": "3.1", "t": "Sebastian Kruger as they exist in the other world."}]}, {"id": "tannhaus_b", "name": "H.G. Tannhaus", "fam": "tannhaus", "world": "B", "ep": "3.1", "twin": "tannhaus", "code": "C89", "pos": [3, 0], "role": [{"ep": "3.1", "t": "H.G. Tannhaus in the other world"}], "bio": [{"ep": "3.1", "t": "H.G. Tannhaus as they exist in the other world."}]}, {"id": "doris_b", "name": "Doris Tiedemann", "fam": "tiedemann", "world": "B", "ep": "3.1", "twin": "doris", "code": "C90", "pos": [8.75, 0], "role": [{"ep": "3.1", "t": "Doris Tiedemann in the other world"}], "bio": [{"ep": "3.1", "t": "Doris Tiedemann as they exist in the other world."}]}, {"id": "anatol_b", "name": "Anatol Veliev", "fam": "doppler", "world": "B", "ep": "3.2", "twin": "anatol", "code": "C91", "pos": [6.9, 0], "role": [{"ep": "3.2", "t": "Anatol Veliev in the other world"}], "bio": [{"ep": "3.2", "t": "Anatol Veliev as they exist in the other world."}]}, {"id": "greta_b", "name": "Greta Doppler", "fam": "doppler", "world": "B", "ep": "3.1", "twin": "greta", "code": "C92", "pos": [6, 0], "role": [{"ep": "3.1", "t": "Greta Doppler in the other world"}], "bio": [{"ep": "3.1", "t": "Greta Doppler as they exist in the other world."}]}, {"id": "bernd_b", "name": "Bernd Doppler", "fam": "doppler", "world": "B", "ep": "3.1", "twin": "bernd", "code": "C93", "pos": [5, 0], "role": [{"ep": "3.1", "t": "Bernd Doppler in the other world"}], "bio": [{"ep": "3.1", "t": "Bernd Doppler as they exist in the other world."}]}, {"id": "helene_b", "name": "Helene Albers", "fam": "albers", "world": "B", "ep": "3.2", "twin": "helene", "code": "C94", "pos": [16.5, 1], "role": [{"ep": "3.2", "t": "Helene Albers in the other world"}], "bio": [{"ep": "3.2", "t": "Helene Albers as they exist in the other world."}]}, {"id": "leopold_b", "name": "Leopold Tannhaus", "fam": "tannhaus", "world": "B", "ep": "3.2", "twin": "leopold", "code": "C95", "pos": [3, -1], "role": [{"ep": "3.2", "t": "Leopold Tannhaus in the other world"}], "bio": [{"ep": "3.2", "t": "Leopold Tannhaus as they exist in the other world."}]}, {"id": "gustav_b", "name": "Gustav Tannhaus", "fam": "tannhaus", "world": "B", "ep": "3.2", "twin": "gustav", "code": "C96", "pos": [3, -2], "role": [{"ep": "3.2", "t": "Gustav Tannhaus in the other world"}], "bio": [{"ep": "3.2", "t": "Gustav Tannhaus as they exist in the other world."}]}, {"id": "heinrich_b", "name": "Heinrich Tannhaus", "fam": "tannhaus", "world": "B", "ep": "3.3", "twin": "heinrich", "code": "C97", "pos": [3, -3], "role": [{"ep": "3.3", "t": "Heinrich Tannhaus in the other world"}], "bio": [{"ep": "3.3", "t": "Heinrich Tannhaus as they exist in the other world."}]}, {"id": "silja_b", "name": "Silja", "fam": "unknown", "world": "B", "ep": "3.7", "twin": "silja", "code": "C98", "pos": [1, 2], "posFrom": [{"ep": "3.7", "pos": [9.25, 3]}], "role": [{"ep": "3.7", "t": "Silja in the other world"}], "bio": [{"ep": "3.7", "t": "Silja as they exist in the other world."}]}, {"id": "heinrich_c", "name": "Heinrich Tannhaus", "fam": "tannhaus", "world": "C", "ep": "3.8", "twin": "heinrich", "code": "C99", "pos": [3, -3], "role": [{"ep": "3.8", "t": "Heinrich Tannhaus in the origin world"}], "bio": [{"ep": "3.8", "t": "Heinrich Tannhaus as they exist in the origin world."}]}, {"id": "gustav_c", "name": "Gustav Tannhaus", "fam": "tannhaus", "world": "C", "ep": "3.8", "twin": "gustav", "code": "C100", "pos": [3, -2], "role": [{"ep": "3.8", "t": "Gustav Tannhaus in the origin world"}], "bio": [{"ep": "3.8", "t": "Gustav Tannhaus as they exist in the origin world."}]}, {"id": "leopold_c", "name": "Leopold Tannhaus", "fam": "tannhaus", "world": "C", "ep": "3.8", "twin": "leopold", "code": "C101", "pos": [3, -1], "role": [{"ep": "3.8", "t": "Leopold Tannhaus in the origin world"}], "bio": [{"ep": "3.8", "t": "Leopold Tannhaus as they exist in the origin world."}]}, {"id": "bernd_c", "name": "Bernd Doppler", "fam": "doppler", "world": "C", "ep": "3.8", "twin": "bernd", "code": "C102", "pos": [7.25, 1], "role": [{"ep": "3.8", "t": "Bernd Doppler in the origin world"}], "bio": [{"ep": "3.8", "t": "Bernd Doppler as they exist in the origin world."}]}, {"id": "greta_c", "name": "Greta Doppler", "fam": "doppler", "world": "C", "ep": "3.8", "twin": "greta", "code": "C103", "pos": [6, 0], "role": [{"ep": "3.8", "t": "Greta Doppler in the origin world"}], "bio": [{"ep": "3.8", "t": "Greta Doppler as they exist in the origin world."}]}, {"id": "anatol_c", "name": "Anatol Veliev", "fam": "doppler", "world": "C", "ep": "3.8", "twin": "anatol", "code": "C104", "pos": [6.9, 0], "role": [{"ep": "3.8", "t": "Anatol Veliev in the origin world"}], "bio": [{"ep": "3.8", "t": "Anatol Veliev as they exist in the origin world."}]}, {"id": "helge_c", "name": "Helge Doppler", "fam": "doppler", "world": "C", "ep": "3.8", "twin": "helge", "code": "C105", "pos": [5.5, 1], "role": [{"ep": "3.8", "t": "Helge Doppler in the origin world"}], "bio": [{"ep": "3.8", "t": "Helge Doppler as they exist in the origin world."}]}, {"id": "ulla_s_c", "name": "Ulla Schmidt", "fam": "doppler", "world": "C", "ep": "3.8", "twin": "ulla_s", "code": "C106", "pos": [6.5, 1], "role": [{"ep": "3.8", "t": "Ulla Schmidt in the origin world"}], "bio": [{"ep": "3.8", "t": "Ulla Schmidt as they exist in the origin world."}]}, {"id": "jana_c", "name": "Jana", "fam": "nielsen", "world": "C", "ep": "3.8", "twin": "jana", "code": "C107", "pos": [14, 1], "role": [{"ep": "3.8", "t": "Jana in the origin world"}], "bio": [{"ep": "3.8", "t": "Jana as they exist in the origin world."}]}, {"id": "hermann_c", "name": "Hermann Albers", "fam": "albers", "world": "C", "ep": "3.8", "twin": "hermann", "code": "C108", "pos": [15.5, 1], "role": [{"ep": "3.8", "t": "Hermann Albers in the origin world"}], "bio": [{"ep": "3.8", "t": "Hermann Albers as they exist in the origin world."}]}, {"id": "helene_c", "name": "Helene Albers", "fam": "albers", "world": "C", "ep": "3.8", "twin": "helene", "code": "C109", "pos": [16.5, 1], "role": [{"ep": "3.8", "t": "Helene Albers in the origin world"}], "bio": [{"ep": "3.8", "t": "Helene Albers as they exist in the origin world."}]}, {"id": "daniel_c", "name": "Daniel Kahnwald", "fam": "kahnwald", "world": "C", "ep": "3.8", "twin": "daniel", "code": "C110", "pos": [10.5, 0], "role": [{"ep": "3.8", "t": "Daniel Kahnwald in the origin world"}], "bio": [{"ep": "3.8", "t": "Daniel Kahnwald as they exist in the origin world."}]}, {"id": "ines_c", "name": "Ines Kahnwald", "fam": "kahnwald", "world": "C", "ep": "3.8", "twin": "ines", "code": "C111", "pos": [10.5, 1], "role": [{"ep": "3.8", "t": "Ines Kahnwald in the origin world"}], "bio": [{"ep": "3.8", "t": "Ines Kahnwald as they exist in the origin world."}]}, {"id": "sebastian_c", "name": "Sebastian Kruger", "fam": "kahnwald", "world": "C", "ep": "3.8", "twin": "sebastian", "code": "C113", "pos": [11.75, 1], "role": [{"ep": "3.8", "t": "Sebastian Kruger in the origin world"}], "bio": [{"ep": "3.8", "t": "Sebastian Kruger as they exist in the origin world."}]}, {"id": "aleksander_c", "name": "Aleksander Köhler", "fam": "tiedemann", "world": "C", "ep": "3.8", "twin": "aleksander", "code": "C114", "pos": [8.75, 2], "role": [{"ep": "3.8", "t": "Aleksander Köhler / Boris Niewald in the origin world"}], "bio": [{"ep": "3.8", "t": "Aleksander Köhler / Boris Niewald as they exist in the origin world."}]}, {"id": "claudia_c", "name": "Claudia Doppler", "fam": "tiedemann", "world": "C", "ep": "3.8", "twin": "claudia", "code": "C115", "pos": [8.25, 1], "role": [{"ep": "3.8", "t": "Claudia Doppler in the origin world"}], "bio": [{"ep": "3.8", "t": "Claudia Doppler as they exist in the origin world."}]}, {"id": "egon_c", "name": "Egon Tiedemann", "fam": "tiedemann", "world": "C", "ep": "3.8", "twin": "egon", "code": "C116", "pos": [7.75, 0], "role": [{"ep": "3.8", "t": "Egon Tiedemann in the origin world"}], "bio": [{"ep": "3.8", "t": "Egon Tiedemann as they exist in the origin world."}]}, {"id": "doris_c", "name": "Doris Tiedemann", "fam": "tiedemann", "world": "C", "ep": "3.8", "twin": "doris", "code": "C117", "pos": [8.75, 0], "role": [{"ep": "3.8", "t": "Doris Tiedemann in the origin world"}], "bio": [{"ep": "3.8", "t": "Doris Tiedemann as they exist in the origin world."}]}, {"id": "ulla_s_b", "name": "Ulla Schmidt", "fam": "doppler", "world": "B", "ep": "3.2", "twin": "ulla_s", "code": "C118", "pos": [6.5, 1], "role": [{"ep": "3.2", "t": "Ulla Schmidt in the other world"}], "bio": [{"ep": "3.2", "t": "Ulla Schmidt as they exist in the other world."}]}];
const WORLD_LINKS = [{"a": "bernd_b", "b": "greta_b", "type": "married", "ep": "3.1"}, {"a": "greta_b", "b": "helge_b", "type": "parent", "ep": "3.1"}, {"a": "peter_b", "b": "franziska_b", "type": "parent", "ep": "3.1"}, {"a": "peter_b", "b": "elisabeth_b", "type": "parent", "ep": "3.1"}, {"a": "charlotte_b", "b": "elisabeth_b", "type": "parent", "ep": "3.1"}, {"a": "charlotte_b", "b": "franziska_b", "type": "parent", "ep": "3.1"}, {"a": "regina_b", "b": "bartosz_b", "type": "parent", "ep": "3.1"}, {"a": "aleksander_b", "b": "bartosz_b", "type": "parent", "ep": "3.1"}, {"a": "regina_b", "b": "aleksander_b", "type": "married", "ep": "3.1"}, {"a": "helge_b", "b": "peter_b", "type": "parent", "ep": "3.1"}, {"a": "daniel_b", "b": "ines_b", "type": "parent", "ep": "3.1"}, {"a": "ulrich_b", "b": "hannah_b", "type": "married", "ep": "3.1"}, {"a": "ulrich_b", "b": "martha_alt", "type": "parent", "ep": "3.1"}, {"a": "ulrich_b", "b": "magnus_b", "type": "parent", "ep": "3.1"}, {"a": "ulrich_b", "b": "mikkel_b", "type": "parent", "ep": "3.1"}, {"a": "katharina_b", "b": "martha_alt", "type": "parent", "ep": "3.1"}, {"a": "katharina_b", "b": "magnus_b", "type": "parent", "ep": "3.1"}, {"a": "katharina_b", "b": "mikkel_b", "type": "parent", "ep": "3.1"}, {"a": "ulrich_b", "b": "katharina_b", "type": "married", "ep": "3.1"}, {"a": "tronte_b", "b": "mads_b", "type": "parent", "ep": "3.1"}, {"a": "tronte_b", "b": "ulrich_b", "type": "parent", "ep": "3.1"}, {"a": "jana_b", "b": "ulrich_b", "type": "parent", "ep": "3.1"}, {"a": "jana_b", "b": "mads_b", "type": "parent", "ep": "3.1"}, {"a": "tronte_b", "b": "jana_b", "type": "married", "ep": "3.1"}, {"a": "agnes_b", "b": "tronte_b", "type": "parent", "ep": "3.1"}, {"a": "hermann_b", "b": "katharina_b", "type": "parent", "ep": "3.1"}, {"a": "sebastian_b", "b": "hannah_b", "type": "parent", "ep": "3.1"}, {"a": "leopold_b", "b": "tannhaus_b", "type": "parent", "ep": "3.2"}, {"a": "gustav_b", "b": "leopold_b", "type": "parent", "ep": "3.2"}, {"a": "anatol_b", "b": "helge_b", "type": "parent", "ep": "3.2"}, {"a": "tronte_b", "b": "regina_b", "type": "parent", "ep": "3.2", "until": "3.8", "later": "Claudia tells Tronte he isn't Regina's father"}, {"a": "ulla_s_b", "b": "peter_b", "type": "parent", "ep": "3.2"}, {"a": "helge_b", "b": "ulla_s_b", "type": "partner", "ep": "3.2"}, {"a": "helene_b", "b": "katharina_b", "type": "parent", "ep": "3.2"}, {"a": "hermann_b", "b": "helene_b", "type": "married", "ep": "3.2"}, {"a": "heinrich_b", "b": "gustav_b", "type": "parent", "ep": "3.3"}, {"a": "noah_b", "b": "elisabeth_b", "type": "partner", "ep": "3.4"}, {"a": "claudia_b", "b": "regina_b", "type": "parent", "ep": "3.5"}, {"a": "doris_b", "b": "claudia_b", "type": "parent", "ep": "3.5"}, {"a": "egon_b", "b": "claudia_b", "type": "parent", "ep": "3.6"}, {"a": "egon_b", "b": "doris_b", "type": "married", "ep": "3.6"}, {"a": "bartosz_b", "b": "silja_b", "type": "partner", "ep": "3.7"}, {"a": "bartosz_b", "b": "agnes_b", "type": "parent", "ep": "3.7"}, {"a": "silja_b", "b": "agnes_b", "type": "parent", "ep": "3.7"}, {"a": "egon_b", "b": "silja_b", "type": "parent", "ep": "3.7"}, {"a": "hannah_b", "b": "silja_b", "type": "parent", "ep": "3.7"}, {"a": "egon_c", "b": "claudia_c", "type": "parent", "ep": "3.8"}, {"a": "doris_c", "b": "claudia_c", "type": "parent", "ep": "3.8"}, {"a": "egon_c", "b": "doris_c", "type": "married", "ep": "3.8"}, {"a": "claudia_c", "b": "regina_c", "type": "parent", "ep": "3.8"}, {"a": "bernd_c", "b": "regina_c", "type": "parent", "ep": "3.8"}, {"a": "sebastian_c", "b": "hannah_c", "type": "parent", "ep": "3.8"}, {"a": "hannah_c", "b": "torben_c", "type": "married", "ep": "3.8"}, {"a": "daniel_c", "b": "ines_c", "type": "parent", "ep": "3.8"}, {"a": "heinrich_c", "b": "gustav_c", "type": "parent", "ep": "3.8"}, {"a": "gustav_c", "b": "leopold_c", "type": "parent", "ep": "3.8"}, {"a": "greta_c", "b": "helge_c", "type": "parent", "ep": "3.8"}, {"a": "anatol_c", "b": "helge_c", "type": "parent", "ep": "3.8"}, {"a": "helge_c", "b": "ulla_s_c", "type": "partner", "ep": "3.8"}, {"a": "helge_c", "b": "peter_c", "type": "parent", "ep": "3.8"}, {"a": "ulla_s_c", "b": "peter_c", "type": "parent", "ep": "3.8"}, {"a": "leopold_c", "b": "tannhaus_c", "type": "parent", "ep": "3.8"}, {"a": "tannhaus_c", "b": "marek", "type": "parent", "ep": "3.8"}, {"a": "hermann_c", "b": "katharina_c", "type": "parent", "ep": "3.8"}, {"a": "hermann_c", "b": "helene_c", "type": "married", "ep": "3.8"}, {"a": "helene_c", "b": "katharina_c", "type": "parent", "ep": "3.8"}, {"a": "marek", "b": "sonja", "type": "married", "ep": "3.8"}, {"a": "marek", "b": "charlotte_o", "type": "parent", "ep": "3.8"}, {"a": "sonja", "b": "charlotte_o", "type": "parent", "ep": "3.8"}, {"a": "peter_c", "b": "bernadette_c", "type": "partner", "ep": "3.8"}, {"a": "tannhaus_b", "b": "charlotte_b", "type": "adoptive", "label": "raised her", "ep": "3.1"}, {"a": "elisabeth_b", "b": "charlotte_b", "type": "parent", "ep": "3.1"}, {"a": "noah_b", "b": "charlotte_b", "type": "parent", "ep": "3.4"}, {"a": "bernd_c", "b": "claudia_c", "type": "partner", "ep": "3.8"}, {"a": "torben_c", "b": "bernadette_c", "type": "sibling", "ep": "3.8"}, {"a": "martha_alt", "b": "kilian_b", "type": "partner", "ep": "3.1"}, {"a": "erik_b", "b": "kilian_b", "type": "sibling", "ep": "3.1"}, {"a": "jurgen_b", "b": "kilian_b", "type": "parent", "ep": "3.1"}, {"a": "jurgen_b", "b": "erik_b", "type": "parent", "ep": "3.1"}];
CHARACTERS.push(...WORLD_CHARS);
LINKS.push(...WORLD_LINKS);

module.exports = {EPISODES, FAMILIES, CHARACTERS, LINKS, EVENTS, JOURNEYS, MYSTERIES, GLOSSARY, RECAPS, NOTES};

// Story narration, one chapter per episode, in airing order. Each paragraph is only what that episode shows.
const STORY = {
"1.1":[
 "June 21, 2019: Michael Kahnwald hangs himself in his attic. He leaves a sealed letter with strict instructions: do NOT open before November 4, 10:13 p.m.",
 "Skip to November. Jonas finally goes back to school and, surprise, Martha (the girl he likes) is now dating his best friend Bartosz. Great. Meanwhile Winden is jumpy: teenager Erik Obendorf has been missing for two weeks. Ulrich, a cop whose little brother Mads vanished back in 1986, swears the two cases aren't connected. His mum Jana isn't buying it: she's sure it's all repeating itself. Oh, and Ulrich is secretly sleeping with Jonas's mum, Hannah. Over at the care home, Old Helge keeps muttering that it's going to happen again.",
 "That night the teens go to the caves to dig up Erik's drug stash, dragging Martha's little brother Mikkel along. Something roars inside the cave, the torches go haywire, everyone bolts... and Mikkel is gone. At exactly 10:13 p.m., Ines (Michael's mum) opens the letter and cries.",
 "Next morning a dead boy turns up in the forest. Not Mikkel. His eyes are burned out, his ears are wrecked, and he's dressed like it's the 80s, Walkman and all. Somewhere else, a hooded figure straps Erik into a very creepy chair."
],
"1.2":[
 "Nobody knows who the dead boy is. His eyes are burned and his ears were blown out by pressure, which is not a normal way to die. Ulrich searches the caves and finds a steel door with a radiation sign on it, but plant boss Aleksander Tiedemann blocks the warrant. That night Aleksander tells Jürgen Obendorf to \"get rid of them\". Get rid of what? Good question.",
 "A scarred stranger with a briefcase checks into Regina Tiedemann's hotel and turns room 8 into a conspiracy wall: notes about time, black holes, the works. Jonas finds his dad's cave map hidden behind a loose board in the attic ceiling, and later a note asking \"Where is the crossing?\" Ulrich's dad Tronte gives two different stories about where he was the night Mikkel vanished, which is never a good look. Lights flicker all over town and dead birds keep piling up. The Stranger crosses out \"where\" in a newspaper headline and writes \"when\". Subtle.",
 "Meanwhile Mikkel crawls out of the cave and runs home. A teenage boy he's never seen opens the door and tells him to get lost. Then Mikkel spots a newspaper. It's November 5, 1986."
],
"1.3":[
 "This episode lives in two years at once. In 1986, Mikkel wanders into his grandparents' house, where a younger Jana is grieving her own missing son, Mads. At school he spots the teen girls who will grow up to be his mum Katharina and Hannah, and they laugh him off. Police inspector Egon Tiedemann sees the scratches on him and blames the local troublemaker, teen Ulrich. Nurse Ines Kahnwald takes the boy in, and he tells her, very calmly, that he's from the future.",
 "Egon's daughter Claudia is about to take over the power plant. The retiring boss, Bernd Doppler, shows her some yellow barrels hidden in the caves after a little \"incident\" that summer. Claudia is also having an affair with Tronte, a journalist. Birds drop dead from the sky and 33 sheep die on a farm overnight. Totally normal town.",
 "In 2019, Ulrich hacks at the cave's steel door while 1986 Mikkel tries to find his way back. Father and son can hear each other through the rock, but neither can reach the other. Brutal. And in 1986 an old clockmaker, H.G. Tannhaus, finishes a brass gadget that looks exactly like the Stranger's."
],
"1.4":[
 "Charlotte pulls the memory card from a wildlife camera in the forest. It shows her husband Peter's car near the caves on the night Mikkel vanished, and Peter lied about where he was. Old Helge keeps escaping the care home, muttering that he has to stop \"him\". Jonas sneaks past the police tape into the caves while the Stranger watches.",
 "Magnus finds Franziska's hidden cash and accuses her of dealing. They end up sleeping together instead, as you do. Her deaf little sister Elisabeth walks home alone in the rain and comes back late with a gold pocket watch from a man who said his name was Noah. Charlotte reads the engraving: \"For Charlotte.\" Creepy.",
 "Next morning a hooded man stops Yasin on his way to school. \"Noah sent me.\""
],
"1.5":[
 "Now Yasin is missing too. Elisabeth describes Noah: tall, hat, blue eyes. Charlotte shows Peter the camera photo and he calls her crazy.",
 "In 1986, Ines brings Mikkel presents, and a priest named Noah drops by to debate God and the Big Bang with a nine-year-old. Ines admits she once had a son who died at birth. Teen Hannah, who is obsessed with Ulrich, watches him with Katharina and is crushed. So she tells the police Ulrich raped Katharina, and Egon arrests him. Yikes.",
 "In 2019, Ulrich ends his affair with Hannah. Bartosz gets into Noah's car. Jonas admits to Martha he wasn't in France this summer but in a clinic, and they kiss. At his dad's grave the Stranger tells Jonas life is a labyrinth, then has Regina pass him a package: a lamp, a Geiger counter and Michael's letter. And the letter is a bomb. Michael WAS Mikkel. The boy who fell from 2019 into 1986 grew up to be Jonas's dad. Meanwhile, in 1986, the Stranger knocks on Tannhaus's door."
],
"1.6":[
 "Ulrich digs out the 1986 file on Mads and catches his parents lying. On the night Mads vanished, Tronte was with Claudia Tiedemann. The last person to see Mads alive was Regina, which might be why her dad Egon never pushed the case very hard. Regina gets bad news from a mammogram. Katharina is falling apart: she slaps Martha, calls Winden sick on a radio show, and goes after Regina, who tells the kids to ask their mother what she did in 1986.",
 "Flashback: teen Ulrich and Katharina tie Regina to a tree by the caves and leave her there, and she screams at something in the dark. Martha plays Ariadne in the school play. Hannah tells Jonas how she met Michael.",
 "Jonas follows a red thread deep into the caves to a door carved with \"Sic Mundus Creatus Est\". He goes through and comes out in 1986, where teen Hannah and her dad give him a lift. Back in 2019, Ulrich spots a scar on the dead boy's chin and knows him. It's his little brother, Mads. Not a day older than when he vanished 33 years ago."
],
"1.7":[
 "In 1986, Jonas meets teen Regina, then finds Mikkel in the hospital. The Stranger stops him: Mikkel is your dad, take him home and you erase yourself. Jonas hugs a very confused teen Hannah.",
 "In 2019, the medical examiner tells Ulrich you can't freeze a body for 33 years. Charlotte raids the plant and finds out the caves run under the forest road, right near the Doppler family's cabin. Ulrich goes after Old Helge and gets suspended for it.",
 "Then it all clicks. The hooded kidnapper is Helge himself: 1986 Helge, working with Noah and taking boys through the bunker. He's the one who drags Mads's body into the forest. Ulrich realizes the question isn't how the boys were taken, but when, and he chases Old Helge into the caves. In the bunker, Noah chalks two dates on the wall: 5.11.1953 and 9.11.1953."
],
"1.8":[
 "1953. Two dead boys are found at the building site of the future power plant: burned eyes, coins from 1986 on red cords, and clothes made in China. Young officer Egon Tiedemann works under police chief Daniel Kahnwald. Young Helge Doppler lives with his strict mum Greta and his dad Bernd, who is busy selling the town on the new plant.",
 "Ulrich lands in 1953. He saves Helge from some bullies, meets Agnes Nielsen and her little boy Tronte (his own grandmother and dad, freshly moved to town) and spots a young Jana. The Tiedemanns' dog Gretchen runs off into the caves. Then Ulrich finds Helge with a box of dead birds, tells him he's going to grow up a killer, and beats him with a rock. He leaves him in the bunker. Dark, Ulrich. Very dark.",
 "In 1986, the Stranger keeps visiting Tannhaus to talk wormholes, the triquetra and the 33-year cycle. Finally he admits he came through Winden's wormhole from the future and wants to destroy it. He shows Tannhaus a broken gadget with Tannhaus's own initials on it. Tannhaus throws him out... then starts building. In 1953, young Tannhaus finds Ulrich's forgotten jacket with a smartphone in it."
],
"1.9":[
 "In 1953, Helge is missing. Egon arrests Ulrich at the caves, and Greta confesses to Pastor Noah that she never wanted her son. Young Claudia flirts with Tronte, and Agnes makes friends with Egon's wife Doris.",
 "In 1986, Katharina attacks Regina. A wounded stranger breaks it up, and Regina takes him home. He buries a bag with a gun and two passports, one for \"Boris Niewald\" and one for \"Aleksander Köhler\", and Hannah sees him do it. Claudia hires the new guy to seal the cave door. Bernd admits the summer incident leaked radiation.",
 "In 2019, Hannah digs up that bag and blackmails Aleksander into destroying Ulrich. Jonas breaks things off with Martha. Bartosz says yes to Noah. Regina finds the Stranger's room with its wall of time-travel notes. The Stranger cracks open a yellow barrel. And in 1953 an elderly woman asks young Tannhaus to build her a time machine."
],
"1.10":[
 "Peter's big secret, finally: he was in the bunker when a flash lit up the wall and a boy's body dropped out of nowhere. Mads, with his 1986 school ID. Tronte showed up, and an old woman named Claudia told them to put the body where it must be found.",
 "Jonas burns his dad's letter and confronts Ines, who knew about the boy from the future all along. Bartosz, furious about the kiss, tells Jonas never to come back. In 1953, Egon interrogates Ulrich, and in 2019 Charlotte finds a 1953 newspaper with Ulrich's face on it. Old Helge travels back to stop his younger self; their cars smash into each other in 1986 and Old Helge dies. Noah tells Bartosz that Claudia is their enemy in a war of light against shadow.",
 "In 1986, Jonas goes to bring Mikkel home, but Noah is waiting, and Helge straps Jonas into the chair. The Stranger, meanwhile, loads Cesium-137 into his gadget at Tannhaus's shop to blow up the wormhole... and reveals he's Jonas. Older Jonas. Ines adopts Mikkel and names him Michael Kahnwald.",
 "A huge wormhole tears open over the forest. Young Helge in 1953 and Jonas in 1986 reach for each other and swap places. Jonas wakes up in a bunker full of guns and string, walks out into a ruined, radioactive Winden, and a masked soldier knocks him out: \"Welcome to the future.\""
],
"2.1":[
 "1921. In the caves, a young Noah is digging with an older man who has lost faith in their leader, Adam. Noah kills him with a pickaxe. So that's how this season starts.",
 "June 2020, six months after the kids vanished. Federal investigator Clausen rolls into Winden. Regina has cancer and refuses to go to hospital. Bartosz and Martha drift apart. On the anniversary of Michael's death, Hannah is about to shoot herself when the Stranger walks in, shows her a scar and tells her who he is: her son, all grown up, here to end everything.",
 "In 2052, Young Jonas explores the wasteland, hears Claudia's tapes about a \"God particle\" in the bunker, and finds the survivors run by a deaf commander, Elisabeth Doppler, who hangs trespassers. In 2020, Elisabeth spots Noah in an old photo, and Charlotte sees it's dated 1921. He hasn't aged a day.",
 "A scarred man called Adam tells Noah the apocalypse has to happen, like burning a forest so new trees can grow. The notebook names the day: June 27, 2020. Following his Geiger counter into the dead plant, Jonas finds a floating black ball of... something."
],
"2.2":[
 "In 2053, Jonas keeps the black ball stable with a generator until the diesel runs out. In 1987, Mikkel lives as Ines's son, gets shoved around by teen Katharina, and gets warned off the caves by Noah. Egon, now sick with cancer, visits Helge, who rambles about \"the man with the stone\" and a \"White Devil\".",
 "An old woman shows up at the plant to collect Claudia's dog and tells 1987 Claudia that she is her, older. She shows her a time machine and warns her about Adam. Egon learns the man who attacked Helge in 1953 is still locked up in an asylum: an old inmate everyone calls \"the Inspector\", who loves winding him up.",
 "In 2020, the Stranger shows Hannah his machine and takes her to 1987, where she watches a boy eat dinner with Ines and finally gets what her husband was. In 2053, Jonas is caught stealing diesel and locked up, until a girl named Silja quietly sets him free. He refuels the black ball and steps inside. In 1987, Claudia digs up a time machine her older self buried in her garden back in 1954."
],
"2.3":[
 "In 1987, Noah sends young Helge back through the chair. In 1954, Helge walks home after seven months missing and won't say a word. Agnes and Doris share an intimate moment, and young Claudia confides in Tronte.",
 "In 1987, Claudia visits Helge, who warns her never to trust Noah, then meets Tannhaus, who says he's been waiting for her: his book existed before he wrote it. Egon confronts the Inspector, who very calmly says he is Ulrich Nielsen. Egon reads an old interview where the boy found in 1986 named Ulrich Nielsen as his dad. Egon's head: exploding.",
 "In 1954, the old woman gives Agnes a newspaper clipping and Tannhaus his own book, and tells Egon she's sorry. Agnes hands the clipping to Noah, who tracks the old woman (Old Claudia) to the Doppler cabin and shoots her. On her body are the notebook's missing pages. He reads them, says \"Charlotte\", and looks shaken. In 1987, Claudia uses the machine to visit 2020 and sees Regina losing her hair. In 1921, Noah tells Adam he found nothing. Liar."
],
"2.4":[
 "Jonas lands in 1921, hurt, and collapses in a field. Two men carry him into town, where Erna gives him food and a room, and next day he meets young Noah. He finds the Sic Mundus door in the caves, sealed shut.",
 "In 2020, Clausen grills Aleksander about the name Köhler. 1987 Claudia, visiting the future, learns her dad Egon died on June 26, 1987. The Stranger confirms to Charlotte that the man in the 1921 photo really is Noah. Peter admits he and Tronte have been following Claudia's plan. Katharina refuses to believe Mikkel is alive in the past until she finds him in a 1987 class photo. The teens catch Bartosz carrying a time machine into the caves and take it off him.",
 "Noah leads Jonas down beneath the church to meet Adam, a man covered in scars. Adam opens his collar and shows Jonas the same scar Jonas has. \"I am you.\" Old Jonas. Sure. Why not."
],
"2.5":[
 "Adam explains that Sic Mundus is at war with time itself. He offers Jonas a ride in the black ball: go back to June 20, 2019 and stop your dad's suicide.",
 "In 1987, Old Ulrich breaks out of the asylum and finds Mikkel, who calls him Papa. Ines drugs Ulrich and he gets caught again. Claudia learns from Bernd that the 1986 incident matches the Higgs mechanism. (Translation: the plant made something it really shouldn't have.)",
 "In 2020, the Stranger slips Martha's lost medal onto her bed and confronts Hannah about Ulrich. Katharina goes after Hannah too. Charlotte tells the Stranger that Tannhaus wasn't her real grandad. Then Noah finds her and says he's her father, and that he has to stop Adam to save everyone. The teens use the machine and pop out in 1987. In 1921, Jonas puts on a gas mask and steps into the black ball."
],
"2.6":[
 "June 20, 2019, the day before Michael dies. A younger, scar-free Jonas has breakfast with both his parents. The Nielsens throw an anniversary party. At the lake the teens swim, Jonas finds a St. Christopher medal in the sand, and the Jonas who came from 1921 kisses Martha, tells her they're a perfect match, and leaves.",
 "The Jonas from 1921 tells Michael he knows he's Mikkel, and begs him not to do it. Michael says that on November 4, 2019, an older Jonas led him through the caves and told him to wait. Then Old Claudia appears: Adam lied, she says; she's seen a world without Jonas in it, and he has to fight Adam.",
 "Young Jonas gives Martha the medal and they sleep together. On a swing in the rain, Ulrich and Hannah kiss for the first time. And Michael sits down and writes his letter. So Jonas's visit is what made it happen. Of course it is. In 1921, Adam holds the medal, with an older Magnus at his side."
],
"2.7":[
 "In 1954, Egon examines a dead old woman and recognizes her. Helge calls her the White Devil and says she \"hasn't even started yet\". Hannah shows up calling herself Katharina Nielsen, visits Ulrich in the asylum, and decides to stay in 1954.",
 "In 1987, Egon figures out that time travel is real and reaches for the phone. Claudia stops him; they struggle, he hits his head, and with his last breath he calls her the White Devil. Jonas, a year older now, turns up with a key from her older self, and they leave \"for the future\".",
 "In 2020, Clausen arrests Aleksander: the real Aleksander Köhler was Clausen's brother. Martha finds her medal, dumps Bartosz, and meets adult Jonas (the Stranger), who calls her déjà vu \"a glitch in the matrix\". She knows him. Katharina bursts in: Jonas is her nephew. Then Katharina takes the time machine."
],
"2.8":[
 "June 27, 2020: apocalypse day. Clausen searches the plant. Elisabeth finds polaroids of herself, Noah and a baby named Charlotte. In 1921, Noah throws the missing pages at Adam and pulls a gun, but it jams. Adam tells him Charlotte is Elisabeth's daughter AND her mother. Then Agnes shoots Noah.",
 "The Stranger locks Martha in the bunker, saying her death is his fault. In the caves, the year-older Jonas and 1987 Claudia set off the device to reopen the passage. Claudia finds Regina, says sorry, and takes her away. Katharina finds a photo album of Michael and Ines and follows the glowing lights into the caves. Martha slips out of the bunker.",
 "Young Jonas gets home and finds Martha. Adam walks in and shoots her. While Jonas holds her, another Martha appears, new hairstyle, golden gadget: \"The question isn't when, but what world.\" The shock wave tears through Winden. In the forest, Old Elisabeth in 2053 and Charlotte in 2020 stare at each other through a portal."
],
"3.1":[
 "1987: three men with the same scar, at three different ages, strangle Bernd Doppler for the plant's master key. And on apocalypse day, the other Martha takes Jonas away.",
 "Jonas wakes up in a Winden that's almost his own. It's November 4, 2019 and everything is slightly off. Martha is dating Kilian, Erik's brother. Ulrich is married to Hannah, who is pregnant. Franziska is deaf, Peter is a priest, and there's no Michael Kahnwald in the graveyard. When Jonas calls Hannah \"Mum\", she has no idea who he is.",
 "The same night plays out again: the cave, the flickering lights, Mads's body dropping into the bunker. An old woman with a scar under her eye tells Jonas that in this world Mikkel never went back, so Jonas was never born, and that this world will still fall apart because of him and Martha. In 1888, an older, scarred Martha walks into a workshop with \"Tannhaus\" on the door and finds the Stranger."
],
"3.2":[
 "1888: the Stranger is stuck with Bartosz, Magnus and Franziska. He won't trust this Martha. She tells the others Jonas is Adam.",
 "In 1987, Katharina, hunting for Mikkel, discovers the asylum nurse is her own mother, Helene Albers, and promises Old Ulrich she'll get him out. A scarred man murders Claudia's secretary.",
 "In 2020, after the apocalypse, Claudia looks after a dying Regina, records her tapes and starts the string wall. Peter and Elisabeth search the ruins, and a teenage Noah walks up to Elisabeth. Tronte smothers Regina. In 2053, Charlotte is living with grown-up Elisabeth. In the other world, Jonas meets the old woman again. Her name is Eva, she's an older Martha, and she tells him the ends are fixed: her world's apocalypse comes in three days."
],
"3.3":[
 "In 1888, the Unknown stops blind Gustav Tannhaus's carriage and kills him before he can tell the world about the time travellers. Bartosz fights the Stranger. Martha insists the Stranger once came to her world, which he doesn't remember, then slips away with a second orb.",
 "In the other world, Ulrich identifies the body as Mads and walks off the case. Old Helge confesses to the murder. Eva tells Jonas that he and Martha are \"Adam and Eva\". When he's out of earshot she says Martha has to die so others can live. Jonas takes young Martha through a cave door marked \"Erit Lux\" and out into a future desert, where a middle-aged Martha greets them.",
 "In 2053, the scarred Martha walks into Adam's chamber. Did she give it to Jonas? She nods."
],
"3.4":[
 "In 1954, a scarred man gives young Tronte a bracelet that belonged to his missing mum, Agnes. Hannah, living as \"Katharina\", has an affair with Egon and gets pregnant. At a clinic she gives her St. Christopher medal to a girl named Helene Albers. Doris asks Egon for a divorce. The scarred man signs off the nuclear plant's building permit.",
 "In 2053, Magnus has words with Martha about dumping them in 1888. Adam tells her that her unborn son is \"the Origin\", the bridge between the two worlds. Agnes walks into the God particle, and a young woman, Silja, hugs her goodbye.",
 "In the other world's 2052, the older Martha shows young Martha a wall of crossed-out names and admits she lied about saving both worlds. She draws a family tree that loops back into itself, and Noah talks about an endless circle. In 2019, Jonas and young Martha sleep together."
],
"3.5":[
 "In 2020, Claudia buries Regina, then meets her other-world self, who tries to recruit her to Eva's side. A man kills Peter, and Elisabeth kills him with a fire extinguisher. In 2053, Adam tells Charlotte to wait one more day. Elisabeth and Charlotte suit up and walk toward the God particle.",
 "In 1987, Tannhaus gives teen Charlotte the watch engraved \"For Charlotte\". His son's family died in a car crash, and his granddaughter's body was never found. Charlotte meets Peter, the new kid in town. Katharina plans to break Old Ulrich out, but Helene, not knowing who she is, kills her by the lake. The medal stays on the shore.",
 "In the other world, Martha cuts herself on a fence exactly where the older Martha has a scratch, and Jonas realizes everything repeats: Eva lied. He confronts Eva. The Martha who brought him to her world says sorry and shoots him. Dying, he presses the medal into young Martha's hand."
],
"3.6":[
 "In 1888, the Stranger burns a letter from Martha: sacrifices must be made. In the other world it's November 8, 2019. Aleksander confesses his real name is Boris Niewald, the barrels get opened, and the apocalypse arrives. Martha leaves with an older Magnus and Franziska, and Bartosz gets left behind.",
 "In 2020, Claudia finds teenage Jonas alive at the ruined plant. In this version of things, no other Martha ever came for him. He wants to save Martha and Mikkel.",
 "June 21, 1986: the three scarred men flip switches at both plants and cause the incident. In 2053, Adam explains it'll take both apocalypses to destroy the Origin. He takes Martha's medal, pulls the lever, and the God particle swallows her whole."
],
"3.7":[
 "A young Tannhaus wonders out loud whether two realities could exist at once. Then we see the whole knot from the inside. In 1890, the Stranger is electrocuted climbing a tower that powers the God particle, and that's where the scars come from. Silja arrives from 2053 and meets Bartosz. They have a son, Hanno, who grows up to be Noah. Years later Silja dies giving birth to a daughter, Agnes.",
 "In 2020, a hopeless young Jonas tries to hang himself. Noah cuts him down and hands him a gun. It won't fire. Time won't let him die, Noah says, and takes him to the sealed portal. Elisabeth is pregnant. In 2041 she takes newborn Charlotte back in time and leaves her with Tannhaus.",
 "Everything loops round once more, each piece clicking into place. In 2053, Adam realizes destroying Martha and the child changed absolutely nothing. Then Old Claudia walks in."
],
"3.8":[
 "Claudia tells Adam the truth. There's a third world, the origin. In it, Tannhaus, wrecked by the deaths of his son, daughter-in-law and granddaughter in a car crash, built a machine to undo it and split his world in two. Everything Adam did to destroy the knot only kept it going. Claudia's own goal was much simpler: a world where Regina gets to live.",
 "During each apocalypse there's a loophole, a moment where cause and effect break. Adam gives young Jonas an orb as Martha dies, with new words: not when, but what world. Jonas reaches the other Martha moments before her world ends.",
 "Together they cross into the origin world on the night of the crash and stop the car. Everything that came from the knot fades away: Jonas and Martha, Adam and Eva, Claudia, the Stranger. At a dinner party in the Kahnwald house in the origin world, Hannah says she's pregnant and likes the name Jonas."
]
};
module.exports.STORY = STORY;

// Who is seen in which year (and when each birth year is shown), from the official
// episode-gated timelines on dark.netflix.io. (Kept for reference; the "What year?" tab was removed.)
const _seen = require("./sightings.json");
module.exports.SIGHTINGS = _seen.SIGHTINGS;   // [id, year, world A/B/O, episode that shows it]
module.exports.BIRTHS = _seen.BIRTHS;         // id -> [birth year, episode that shows it]

// ---------- Meanwhile in the real world (shown under the map when a year is picked) ----------
// Historical facts only, written in our own words. "here" notes link a year to things the show has already
// shown on screen (the power plant, the divided Germany of the 20th century), never to plot developments.
module.exports.REALWORLD = {
  // Only real events that tie into Dark's themes: nuclear power and its fears, the physics of time,
  // and how the two world wars shaped the Germany the characters live in.
  "1921": { de: [
      "The First World War had ended less than three years earlier. About two million German soldiers had died, and many who came home were wounded or traumatised.",
      "The Treaty of Versailles blamed Germany for the war, took away land and set a reparations bill of 132 billion gold marks. Anger at it fed the political violence of the next years.",
      "Einstein's tower observatory opened in Potsdam, built to test his theory of relativity, and Albert Einstein won the 1921 Nobel Prize in Physics."],
    here: "Einstein's relativity, the idea that time can stretch and bend, is the science Dark's time travel leans on." },
  "1953": { de: [
      "The Second World War had ended eight years earlier. Towns were still rebuilding, and nearly every adult had lived through the war, many as soldiers.",
      "Millions of Germans had fled or been expelled from the east and had to be housed in towns across the West.",
      "Because of the war, Germany was split in two: the democratic West and the communist East.",
      "Also because of the war, West Germany was still banned by the Allies from nuclear research. The ban was lifted two years later."],
    world: ["In December, US President Eisenhower's \"Atoms for Peace\" speech launched the push for civilian nuclear power."],
    here: "Nuclear power for civilian use was a brand-new idea in 1953, the same year the show says plans for Winden's power plant began." },
  "1954": { de: [
      "The Paris Agreements set out the end of the Allied occupation that had followed the Second World War."],
    world: [
      "The first nuclear power plant to feed an electricity grid opened at Obninsk in the Soviet Union in June."],
    here: "Nuclear power stations like the one planned for Winden were just becoming real." },
  "1986": { de: [
      "The Chernobyl disaster in April sent radioactive fallout over West Germany. Families were warned about milk, vegetables and children's sandpits.",
      "Six weeks later, Germany created its first federal environment ministry in response.",
      "Protests against nuclear power grew, with clashes at the planned reprocessing plant at Wackersdorf in Bavaria.",
      "Germany was still divided by the Berlin Wall, a legacy of the Second World War, and both sides were front lines of the Cold War."],
    here: "Chernobyl made nuclear power the fear of the year in Germany, with power plants like Winden's under new suspicion." },
  "2019": { de: [
      "Germany was in the middle of shutting down nuclear power: a 2011 decision, after Fukushima, set the end of 2022 for its last reactors."],
    world: ["Japan was still cleaning up after the 2011 Fukushima nuclear disaster, the event that turned Germany against nuclear power."],
    here: "With Germany's reactors being switched off, Winden's power plant is shown as due to close in 2020." },
  "2020": { de: [
      "Germany's last nuclear reactors were still scheduled to close by the end of 2022 (the final three actually shut in April 2023)."] }
};

// ---------- Locations ----------
// ep: first episode a place is clearly on screen. about: what it is, using only what's known by then.
// re: words that tie timeline events to the place (events are listed under it in story-time order).
module.exports.PLACES = [
  { id:"forest",   name:"Winden forest",        ep:"1.1", re:"forest|woods",
    about:"Dense woods surround Winden on every side. People cut through them to get almost anywhere, and the caves lie hidden inside." },
  { id:"caves",    name:"The caves",            ep:"1.1", re:"cave",
    about:"A network of caves in the forest close to the power plant. Teenagers go there to party and buy drugs; parents tell their children to stay away." },
  { id:"plant",    name:"Winden power plant",   ep:"1.1", re:"power plant|\\bplant\\b|reactor",
    about:"The nuclear power plant that dominates the town. Its cooling towers rise above the trees, and much of Winden depends on it for work." },
  { id:"crossing", name:"Crossroads & bus stop",ep:"1.1", re:"crossroads|bus stop|intersection",
    about:"The town's main junction by the bus stop, with the cooling towers in view above the trees." },
  { id:"school",   name:"High school",          ep:"1.1", re:"school|classroom",
    about:"Winden's high school, where Jonas, Martha, Bartosz, Magnus and Franziska are students." },
  { id:"police",   name:"Police station",       ep:"1.1", re:"police station|\\bcell\\b|interrogat|arrests?\\b|suspended",
    about:"Winden's police station, where Charlotte Doppler is chief and Ulrich Nielsen is an officer." },
  { id:"hotel",    name:"Waldhotel",            ep:"1.1", re:"hotel|room 8",
    about:"The \"forest hotel\" on the edge of the woods, run by Regina Tiedemann." },
  { id:"kahnwald", name:"Kahnwald house",       ep:"1.1", re:"kahnwald (house|home)|jonas's (house|home)|attic",
    about:"Home of Hannah and Jonas Kahnwald." },
  { id:"nielsen",  name:"Nielsen house",        ep:"1.1", re:"nielsen (house|home)|nielsens' (house|home)",
    about:"Home of Ulrich and Katharina Nielsen and their children Magnus, Martha and Mikkel." },
  { id:"doppler",  name:"Doppler house",        ep:"1.1", re:"doppler (house|home)|dopplers' (house|home)",
    about:"Home of Charlotte and Peter Doppler and their family." },
  { id:"resthome", name:"Care home",            ep:"1.1", re:"care home|rest home|confronting old helge",
    about:"A home for elderly residents, backing onto the forest." },
  { id:"tiedemann",name:"Tiedemann house",      ep:"1.2", re:"tiedemann (house|home)|tiedemanns' (house|home)",
    about:"Home of Regina and Aleksander Tiedemann and their son Bartosz." },
  { id:"hospital", name:"Hospital",             ep:"1.3", re:"hospital|\\bward\\b|nurse",
    about:"Winden's hospital, on the edge of town." },
  { id:"shop",     name:"Clockmaker's shop",    ep:"1.3", re:"clockmaker|watchmaker|tannhaus's shop|the shop",
    about:"H.G. Tannhaus's clock and watch shop." },
  { id:"bridge",   name:"Railway bridge",       ep:"1.4", re:"railway bridge|railroad bridge|\\bbridge\\b",
    about:"An old railway bridge in the woods, a walk from the school." },
  { id:"bunker",   name:"The bunker",           ep:"1.4", re:"bunker",
    about:"A hidden concrete room in the forest, near the Doppler family's cabin." },
  { id:"cabin",    name:"Doppler cabin",        ep:"1.4", re:"doppler cabin",
    about:"The Doppler family's cabin in the forest." },
  { id:"church",   name:"Church",               ep:"1.5", re:"church|sermon|pastor|priest",
    about:"The town church and its graveyard, among the trees." },
  { id:"tower",    name:"Forest watchtower",    ep:"1.7", re:"watchtower",
    about:"A wooden watchtower in the forest." },
  { id:"lake",     name:"The lake",             ep:"2.1", re:"\\blake\\b|beach|shore",
    about:"A lake in the woods outside town." },
  { id:"library",  name:"Library",              ep:"2.4", re:"library",
    about:"Winden's public library." }
];

// ---------- Recap tab: the season retold in time order, plus "explained" once a season is finished ----------
// Each paragraph shows only from its episode on (ep = where the last fact in it is revealed). Our own words.
module.exports.TIMEORDER = [
  { s:1, y:"1953", ep:"1.8", d:"1953-11-10a", t:"November 1953. Winden is getting ready to build its nuclear plant. On the building site, workers find two dead boys with burned-out eyes, wearing clothes nobody in 1953 could have made, with 1986 coins on red cords round their necks. Not ideal." },
  { s:1, y:"1953", ep:"1.8", d:"1953-11-10b", t:"Ulrich comes through the caves from 2019. He meets newcomer Agnes Nielsen and her little boy Tronte (his future dad) and young Jana (his future mum). Convinced young Helge Doppler will grow up to be the child killer, he beats the kid with a rock and leaves him in the bunker. Meanwhile young Tannhaus finds the jacket Ulrich left behind, with a smartphone and a 2019 photo in it." },
  { s:1, y:"1953", ep:"1.9", d:"1953-11-11", t:"An old woman asks young Tannhaus to build her a time machine. Greta Doppler admits to Pastor Noah that she never wanted Helge. Egon Tiedemann arrests Ulrich." },
  { s:1, y:"1953", ep:"1.10", d:"1953-11-12", t:"Egon interrogates and beats Ulrich, who is now prime suspect in a murder case from his own future. Ulrich is stuck in 1953." },

  { s:1, y:"1986", ep:"1.3", d:"1986-08", t:"Summer: an incident at the plant gets quietly covered up. 1986 Claudia becomes plant boss, and Bernd Doppler hands her the key to yellow barrels hidden in the caves." },
  { s:1, y:"1986", ep:"1.6", d:"1986-10", t:"Teen Ulrich and Katharina tie Regina to a tree by the caves and leave her there. She screams at something in the dark." },
  { s:1, y:"1986", ep:"1.7", d:"1986-11-01", t:"Behind the missing kids is 1986 Helge, now a guard at the plant. Working with Noah, he takes boys through the bunker. Ulrich's little brother Mads vanishes in November and is never found." },
  { s:1, y:"1986", ep:"1.3", d:"1986-11-05", t:"November 5: Mikkel walks out of the caves, from 2019. He ends up in hospital, looked after by nurse Ines Kahnwald. Birds drop from the sky and 33 sheep die on a farm. Old Tannhaus finishes a brass gadget identical to the Stranger's." },
  { s:1, y:"1986", ep:"1.5", d:"1986-11-07", t:"Pastor Noah visits Mikkel in hospital. Teen Hannah tells the police Ulrich raped Katharina, and Egon arrests him. The Stranger drops by Tannhaus's shop to talk about time." },
  { s:1, y:"1986", ep:"1.7", d:"1986-11-09", t:"Jonas comes through the caves on November 8 and finds Mikkel in hospital. The Stranger warns him: Mikkel grows up to be Michael, Jonas's dad, so taking him home would erase Jonas himself." },
  { s:1, y:"1986", ep:"1.8", d:"1986-11-10", t:"The Stranger tells Tannhaus he's from the future and wants to blow up the wormhole, then shows him a broken gadget with Tannhaus's own initials on it." },
  { s:1, y:"1986", ep:"1.9", d:"1986-11-11", t:"A wounded man buries a gun and two passports with fake names. Bernd admits to Claudia that the summer incident leaked radiation. She hires the man, who now goes by Aleksander, and he seals the cave door." },
  { s:1, y:"1986", ep:"1.10", d:"1986-11-12", t:"November 12: everything collides. Old Helge, from 2019, tries to stop his younger self and dies when their cars smash into each other. 1986 Helge straps Jonas into the chair, and the Stranger reveals he's Jonas, from the future. Ines adopts Mikkel and names him Michael Kahnwald. A wormhole opens: young Helge from 1953 lands in 1986, and Jonas gets flung forward." },

  { s:1, y:"2019", ep:"1.1", d:"2019-06-21", t:"June: Michael Kahnwald hangs himself in his attic, leaving a sealed letter not to be opened before November 4 at 22:13. October: Erik Obendorf goes missing." },
  { s:1, y:"2019", ep:"1.1", d:"2019-11-04a", t:"November 4: Jana tells Ulrich everything is repeating itself. That night the teens go to the caves, and Mikkel disappears. Next morning a dead boy turns up in the forest: burned eyes, burst eardrums, 80s clothes. Not Mikkel." },
  { s:1, y:"2019", ep:"1.10", d:"2019-11-04b", t:"Same night, in the bunker: Peter Doppler sees a flash and a boy's body drops out of nowhere. Tronte and an old woman named Claudia have him leave it where it must be found." },
  { s:1, y:"2019", ep:"1.2", d:"2019-11-05", t:"A scarred Stranger checks into room 8 of the Waldhotel and covers the walls in notes about time. Ulrich finds a steel door in the caves with a radiation sign on it." },
  { s:1, y:"2019", ep:"1.5", d:"2019-11-07", t:"Yasin Friese goes missing after a hooded man tells him \"Noah sent me.\" Through Regina, the Stranger gets Michael's letter to Jonas. The bombshell: Michael was Mikkel, who fell from 2019 into 1986." },
  { s:1, y:"2019", ep:"1.6", d:"2019-11-08", t:"Jonas follows a red thread to a door marked \"Sic Mundus Creatus Est\" and walks through. Ulrich realizes the dead boy is his brother Mads, missing since 1986 and not a day older." },
  { s:1, y:"2019", ep:"1.7", d:"2019-11-09", t:"Charlotte finds out the caves run under the forest road near the Doppler cabin. Noah chalks two dates from 1953 on the bunker wall. Ulrich chases Old Helge into the caves." },
  { s:1, y:"2019", ep:"1.10", d:"2019-11-12", t:"Charlotte finds a 1953 newspaper with Ulrich's photo in it, as a suspected child killer. Jonas burns his dad's letter. Noah tells Bartosz Claudia is the enemy and signs him up. The Stranger loads radioactive stuff into his gadget at Tannhaus's shop to blow up the wormhole." },

  { s:1, y:"2052", ep:"1.10", d:"2052-a", t:"Jonas wakes up in a ruined, radioactive Winden. A masked soldier knocks him out: \"Welcome to the future.\"" },

  { s:2, y:"1921", ep:"2.1", d:"1921-06-21", t:"June 1921. Sic Mundus members are digging in the caves. Young Noah kills one of them, an older man, with a pickaxe." },
  { s:2, y:"1921", ep:"2.4", d:"1921-06-23", t:"Jonas, flung back from 2053, collapses in a field. Two men carry him into town, where Erna gives him food and a room. Next day he meets young Noah." },
  { s:2, y:"1921", ep:"2.4", d:"1921-06-24", t:"Under the church, the leader of Sic Mundus shows Jonas his scar. Adam is Jonas. Old Jonas." },
  { s:2, y:"1921", ep:"2.5", d:"1921-06-25a", t:"Adam offers Jonas a way to stop his dad's suicide, and sends him to June 2019." },
  { s:2, y:"1921", ep:"2.6", d:"1921-06-25b", t:"Adam holds Martha's St. Christopher medal. An older Magnus stands beside him." },
  { s:2, y:"1921", ep:"2.8", d:"1921-06-27", t:"Noah pulls his gun on Adam, who tells him Charlotte is Elisabeth's daughter and also her mother. Noah's sister Agnes shoots him dead." },

  { s:2, y:"1954", ep:"2.2", d:"1954-06-01", t:"The old woman, Old Claudia, buries a time machine in the forest for her younger self to dig up in 1987." },
  { s:2, y:"1954", ep:"2.3", d:"1954-06-23", t:"Helge, missing for seven months, walks home and won't say a word. Agnes and Doris start an affair. Old Claudia gives Tannhaus a copy of his own book. Noah shoots her at the Doppler cabin; the missing pages from her notebook mention Charlotte, and Noah lies to Adam about them." },
  { s:2, y:"1954", ep:"2.7", d:"1954-06-26", t:"Egon recognizes the dead woman, and Helge calls her \"the White Devil\". Hannah arrives from 2020 calling herself Katharina, visits Ulrich in the asylum, and decides to stay." },

  { s:2, y:"1987", ep:"2.2", d:"1987-06-22", t:"June 1987. An old woman picks up the Tiedemanns' dog and tells 1987 Claudia she's her future self: stop Adam. Claudia digs up the time machine her older self buried. Egon, sick with cancer, visits an asylum inmate called the Inspector, the man who attacked Helge in 1953, now old. Regina is engaged to Aleksander. Hannah and the Stranger, visiting from 2020, watch Mikkel eat dinner with Ines." },
  { s:2, y:"1987", ep:"2.3", d:"1987-06-23", t:"The Inspector tells Egon he's Ulrich. Tannhaus tells Claudia he's been waiting for her: his book existed before he wrote it." },
  { s:2, y:"1987", ep:"2.5", d:"1987-06-25", t:"Old Ulrich breaks out and finds Mikkel, but Ines drugs him and he's caught. Bernd's data shows the 1986 incident fits the Higgs mechanism. Martha, Magnus, Franziska and Bartosz turn up from 2020." },
  { s:2, y:"1987", ep:"2.7", d:"1987-06-26", t:"Egon dies after a struggle with Claudia over a phone: \"You are the White Devil.\" Jonas, a year older, finds Claudia, and off they go to the future." },

  { s:2, y:"2019", ep:"2.6", d:"2019-06-20", t:"June 20, 2019, the day before Michael dies. Jonas, sent from 1921, tells Michael he knows he's Mikkel. Michael says that on November 4 an older Jonas led him through the passage. Old Claudia tells Jonas that Adam lied, and that she's seen a world without him. Michael writes his letter. That night young Jonas and Martha sleep together, and on a swing Ulrich and Hannah's affair begins." },

  { s:2, y:"2020", ep:"2.1", d:"2020-06-20", t:"June 2020, six months on. Elisabeth recognizes Noah in a photo dated January 8, 1921: he hasn't aged a day. Adam tells Noah the apocalypse has to happen." },
  { s:2, y:"2020", ep:"2.1", d:"2020-06-21", t:"A task force led by Clausen rolls into Winden. Regina refuses hospital. The Stranger stops Hannah from shooting herself and shows her he's Jonas." },
  { s:2, y:"2020", ep:"2.3", d:"2020-06-23", t:"1987 Claudia sees her daughter Regina in 2020, losing her hair." },
  { s:2, y:"2020", ep:"2.4", d:"2020-06-24", t:"Clausen grills Aleksander about the name he used to have. 1987 Claudia learns Egon dies on June 26, 1987. Katharina learns Mikkel is alive in another time. Martha, Magnus and Franziska take Bartosz's time machine." },
  { s:2, y:"2020", ep:"2.5", d:"2020-06-25", t:"Charlotte tells the Stranger Tannhaus isn't really her grandad. Then Noah tells her he's her father." },
  { s:2, y:"2020", ep:"2.7", d:"2020-06-26", t:"Clausen arrests Aleksander: the real Aleksander was Clausen's brother. Martha finds out the Stranger is Jonas. Hannah leaves for 1954." },
  { s:2, y:"2020", ep:"2.8", d:"2020-06-27", t:"June 27, 2020. Elisabeth finds polaroids of herself, Noah and baby Charlotte. The Stranger locks Martha in the bunker, and Claudia takes Regina away. Katharina heads into the caves with the time machine. Adam shoots Martha in front of young Jonas. Another Martha appears (\"The question isn't when, but what world\") and takes Jonas. The apocalypse hits, and through a portal Old Elisabeth in 2053 and Charlotte in 2020 stare at each other." },

  { s:2, y:"2052", ep:"2.1", d:"2052-b", t:"In the ruins, Jonas hears Claudia's tapes about the God particle. Elisabeth Doppler runs what's left of the survivors." },
  { s:2, y:"2053", ep:"2.2", d:"2053-06-21", t:"2053: Jonas tries to keep the God particle stable, but the diesel runs out. Elisabeth's people catch him in the forbidden zone. A girl, Silja, lets him go; he refuels the particle and steps in." }
];
module.exports.EXPLAINED = {
  1: { ep:"1.10", parts: [
    { h:"Every 33 years", t:"1953, 1986, 2019 and 2052 are each 33 years apart, and the passage in the caves connects them. That's why the same stuff keeps happening to the same families, one generation apart." },
    { h:"Mikkel is the start of his own story", t:"Mikkel falls from 2019 into 1986, grows up as Michael Kahnwald, becomes Jonas's dad, and kills himself in 2019, months before his younger self even disappears. Neither thing happens \"first\". They hold each other up in a closed loop. Head hurting yet?" },
    { h:"Trying to fix it is what causes it", t:"Ulrich goes back to stop the killer and ends up attacking a kid and becoming the suspect in 1953. The Stranger tells Jonas not to change anything, then sets off the very things he wanted to stop. Old Helge tries to stop his younger self and dies doing it. Every attempt to change the past turns out to be part of it." },
    { h:"Who took the children", t:"1986 Helge, steered by Noah, took boys through the bunker for Noah's experiments with the chair and the gadget. Mads died in one of them, and his body got flung 33 years forward into 2019, which is why he's found not a day older. The two dead boys in 1953 are wearing modern clothes, so they were almost certainly sent back from a later time too." },
    { h:"A machine nobody invented", t:"Tannhaus's gadget matches the broken one the Stranger carries, which has Tannhaus's own initials on it. The machine seems to exist only because it already existed. There may never have been a first moment when anyone actually designed it." },
    { h:"Who the Stranger is", t:"The Stranger is Jonas, older, back from the future to close the wormhole and undo the whole mess. By the end of the season his plan hasn't saved anything. Young Jonas gets flung to 2052 and finds Winden wrecked." },
    { h:"Questions the season leaves open", t:"What destroys Winden before 2052? Who is Noah, and what is he building? Who is the old woman called Claudia, and why is Noah at war with her? Can Ulrich get home from 1953? Can Jonas get back from 2052?" }
  ]},
  2: { ep:"2.8", parts: [
    { h:"Two sides of the same loop", t:"Adam, the leader of Sic Mundus, is Jonas, grown old. He wants the apocalypse to happen and nudges everyone toward it. Old Claudia works against him: she warns her younger self to stop Adam, and tells Jonas that Adam lied." },
    { h:"Jonas causes his dad's suicide", t:"Jonas goes back to June 2019 to stop Michael killing himself. His visit is exactly what makes Michael write the letter and do it. Trying to prevent it is part of how it happens, the same rule Season 1 set up. Brutal." },
    { h:"More things with no origin", t:"Tannhaus's book reaches him from Old Claudia before he's written it. The time machine 1987 Claudia digs up was buried by her older self. Charlotte is Elisabeth's daughter AND her mother. Each one exists only because it already did." },
    { h:"Why the old woman matters", t:"The old woman is Claudia, hopping through time to wreck Adam's plan. Noah kills her in 1954, but she's already set her younger self on the same path. That's why Noah and Adam treat her as the enemy." },
    { h:"The apocalypse", t:"Pretty much everyone spends the season trying to stop the apocalypse of June 27, 2020. It happens anyway. Old Elisabeth in 2053 and Charlotte in 2020 meet through the portal it leaves behind." },
    { h:"Questions the season leaves open", t:"Who is the second Martha, and what did she mean by \"what world\"? Where has she taken Jonas? What is Adam's paradise? Where did Katharina go? What happens to Hannah in 1954, and to Ulrich in the asylum?" }
  ]}
};

// ---------- Theories & concepts: the real science, philosophy and myth Dark draws on ----------
// ep: first episode that raises it. what: the idea in plain words (true in the real world, no plot). dark: how it
// shows up, using only what's on screen by ep. more: optional later lines, each with its own ep.
module.exports.CONCEPTS = [
  { ep:"1.1", h:"Past, present and future at once",
    what:"Einstein's relativity treats time as a dimension, much like space. Many physicists read this as meaning every moment exists equally, past and future alike, and that \"now\" is just where we happen to be standing. Einstein called the difference between past, present and future \"a stubbornly persistent illusion\".",
    dark:"Season 1 opens with that Einstein line. From the start, the show treats the past as not gone and the future as already there." },
  { ep:"1.3", h:"Wormholes (Einstein–Rosen bridges)",
    what:"A wormhole is a shortcut through space-time that Einstein's equations allow on paper: a tunnel joining two distant points, or two different times. None has ever been found, and holding one open would need a kind of matter nobody knows exists.",
    dark:"The Stranger covers the walls of room 8 with notes on black holes and time. The passage in the caves behaves like a wormhole joining moments 33 years apart." },
  { ep:"1.5", h:"Causal loops",
    what:"A causal loop is a chain of events that causes itself: A leads to B, and B leads back to A. Nothing outside the loop starts it, and nothing inside it can be removed without the whole thing falling apart.",
    dark:"Mikkel falls into 1986 and grows up to be Michael, Jonas's father. Jonas exists only because Mikkel disappeared, and Mikkel disappeared in a world that already had Jonas in it. Each half needs the other." },
  { ep:"1.5", h:"Ariadne's thread",
    what:"In Greek myth, Ariadne gives Theseus a ball of thread so he can find his way back out of the Minotaur's labyrinth.",
    dark:"Martha rehearses the part of Ariadne for the school play.",
    more:[{ ep:"1.6", t:"Then Jonas follows a red thread through the caves, like Theseus in the maze." }] },
  { ep:"1.6", h:"The Emerald Tablet and Hermeticism",
    what:"The Emerald Tablet is a short, cryptic text from Hermeticism, a mystical tradition prized by medieval alchemists. It's the source of the phrase \"as above, so below\". One line ends \"thus the world was created\", in Latin \"sic mundus creatus est\".",
    dark:"Those Latin words are carved on the door Jonas finds in the caves." },

  { ep:"1.7", h:"The grandfather paradox",
    what:"The classic objection to time travel: go back and stop your grandparents from meeting, and you are never born, so you could never have gone back to stop them.",
    dark:"The Stranger warns Jonas that bringing Mikkel home from 1986 would erase Jonas himself.",
    more:[{ ep:"1.8", t:"Ulrich faces the same risk in 1953, where his own parents are still children." }] },
  { ep:"1.7", h:"Noah's ark",
    what:"In the Bible, Noah builds an ark to carry a chosen few through a flood that wipes out everyone else.",
    dark:"The man who calls himself Noah calls the chair in the bunker an ark." },
  { ep:"1.8", h:"The bootstrap paradox",
    what:"A causal loop involving an object or an idea. It is carried back in time and copied, so it exists without anyone ever having created it. The name comes from the impossible trick of pulling yourself up by your own bootstraps.",
    dark:"The Stranger shows Tannhaus a broken time machine that bears Tannhaus's own initials." },
  { ep:"1.8", h:"Why 33 years",
    what:"33 years of the sun-based calendar come to almost exactly 34 years of the moon-based one, so after 33 years the two calendars line up again. Some real calendars use a 33-year cycle for this reason.",
    dark:"Tannhaus gives this as the reason the passage joins times exactly 33 years apart." },
  { ep:"1.8", h:"Eternal recurrence",
    what:"Friedrich Nietzsche's thought experiment: suppose you had to live your life again, exactly the same, over and over forever. He asked whether you could welcome that or would despair at it.",
    dark:"Winden looks caught in something close to it: the same kinds of events coming round every 33 years, to the same families." },
  { ep:"1.8", h:"Determinism and free will",
    what:"Determinism says every event follows necessarily from what came before. Free will says our choices are genuinely open. Philosophers have argued for centuries over whether both can be true.",
    dark:"Ulrich goes to 1953 convinced he can stop the killings by acting now. The show keeps asking whether anyone in Winden really chooses anything." },
  { ep:"1.10", h:"Novikov's self-consistency principle",
    what:"Physicist Igor Novikov proposed that if time travel were possible, only consistent histories could happen: you couldn't change the past, because whatever you did there had always been part of it.",
    dark:"By the end of Season 1, every attempt to change the past, Ulrich's, old Helge's and the Stranger's, turns out to be part of what happened." },
  { ep:"1.10", h:"Cesium-137",
    what:"Cesium-137 is a radioactive by-product of nuclear fission, made in reactors and spread by accidents like Chernobyl. Half of any amount decays in about 30 years, so it stays dangerous for a long time.",
    dark:"The Stranger loads it into his device at Tannhaus's shop to destroy the wormhole." },
  { ep:"2.1", h:"The \"God particle\"",
    what:"\"God particle\" is a nickname for the Higgs boson, a real particle confirmed at CERN in 2012. It has nothing to do with time travel: Dark borrows the nickname for something entirely fictional.",
    dark:"At the plant, a black sphere the show calls dark matter can send people through time." },
  { ep:"3.1", h:"Superposition and Schrödinger's cat",
    what:"In quantum physics, a system can be in a mix of possible states until it is measured. Schrödinger's cat is a thought experiment that pushes this to absurdity: a cat in a sealed box that is somehow both alive and dead until someone looks.",
    dark:"Season 3 shows two versions of Winden existing side by side." },
  { ep:"3.1", h:"Quantum entanglement",
    what:"Two entangled particles share a single state: measure one and you instantly know about the other, however far apart they are.",
    dark:"The two Windens behave like an entangled pair: what happens in one is mirrored in the other." }
];

// ---------- Year-by-year summaries for the people sheet ("What you know") ----------
// [year, ep, text]: each line shows from its episode on. Optional 4th item {until, later} replaces the line once
// the show overturns it. Lines are listed in episode order within a year. Our own words.
module.exports.YEARS = {
  stranger: [
    ["1986","1.5","Visits old Tannhaus to talk about time."],
    ["1986","1.7","Warns Jonas that taking Mikkel home would erase Jonas himself."],
    ["1986","1.8","Tells Tannhaus he came from the future to destroy the wormhole, and shows him a broken device with Tannhaus's initials."],
    ["1986","1.10","Reveals to young Jonas that he is Jonas, from the future."],
    ["2019","1.2","Checks into room 8 of the Waldhotel and covers the walls with notes on time. Changes a newspaper headline from \"Where\" to \"When\"."],
    ["2019","1.5","Gets Michael's letter to Jonas through Regina."],
    ["2019","1.9","Opens a yellow barrel."],
    ["2019","1.10","Loads radioactive material into his device at Tannhaus's shop to destroy the wormhole."]
  ],
  oldclaudia: [
    ["2019","1.10","With Tronte, has Peter leave a boy's body in the bunker where it \"must be found\"."]
  ],
  soldier: [
    ["2052","1.10","Knocks Jonas out: \"Welcome to the future.\""]
  ],
  tannhaus: [
    ["1953","1.8","A young clockmaker. Finds the jacket Ulrich left behind, with a smartphone holding a 2019 photo."],
    ["1953","1.9","An elderly woman asks him to build a time machine."],
    ["1986","1.3","An old clockmaker. Finishes a brass device identical to the Stranger's."],
    ["1986","1.5","The Stranger visits him to talk about time."],
    ["1986","1.8","The Stranger shows him a broken device bearing his own initials."]
  ],
  bernd: [
    ["1953","1.8","Planning Winden's nuclear power plant. Helge's father."],
    ["1986","1.3","Hands the plant to its new director, Claudia Tiedemann, with the key to yellow barrels hidden in the caves."],
    ["1986","1.9","Admits to Claudia that the summer incident at the plant leaked radiation."]
  ],
  greta: [
    ["1953","1.8","Helge's mother, cold towards her son."],
    ["1953","1.9","Confesses to Pastor Noah that she never wanted Helge."]
  ],
  helge: [
    ["1953","1.8","A boy. Ulrich beats him with a rock and leaves him in the bunker."],
    ["1953","1.10","Reaches into a wormhole and lands in 1986."],
    ["1986","1.3","A guard at the power plant."],
    ["1986","1.7","Takes boys through the bunker for Noah, and drags Mads's body into the forest."],
    ["1986","1.10","Straps Jonas into the chair. His older self, come from 2019, tries to stop him; their cars collide and the old man dies."],
    ["2019","1.1","Old and confused, living in a care home."],
    ["2019","1.7","Ulrich confronts him and chases him into the caves."]
  ],
  peter: [
    ["2019","1.1","A therapist, married to Charlotte. Jonas is one of his patients."],
    ["2019","1.4","Lied about the night Mikkel vanished: a wildlife camera caught his car near the caves."],
    ["2019","1.10","Sees a flash in the bunker and a boy's body falls through. Leaves it where it must be found."]
  ],
  charlotte: [
    ["2019","1.1","Winden's police chief, married to Peter."],
    ["2019","1.4","Finds a wildlife-camera shot of Peter's car near the caves the night Mikkel vanished."],
    ["2019","1.7","Finds the caves run under the forest road near the Doppler cabin."],
    ["2019","1.10","Finds a 1953 newspaper with Ulrich's photo as a suspected child murderer."]
  ],
  franziska: [
    ["2019","1.1","Charlotte and Peter's elder daughter. Quiet and secretive."],
    ["2019","1.4","Magnus finds her hidden cash; they sleep together."]
  ],
  elisabeth: [
    ["2019","1.4","Charlotte and Peter's younger daughter, who is deaf. A man called Noah gives her a pocket watch engraved \"For Charlotte\"."],
    ["2019","1.5","Her boyfriend Yasin goes missing."]
  ],
  egon: [
    ["1953","1.8","A young police officer. Investigates the two dead boys found at the plant site. The family dog Gretchen runs into the caves."],
    ["1953","1.9","Arrests Ulrich."],
    ["1953","1.10","Interrogates and beats him."],
    ["1986","1.3","An older police officer, the chief investigator. Claudia's father. Suspects teen Ulrich of hurting a boy."],
    ["1986","1.5","Arrests teen Ulrich after Hannah accuses him of raping Katharina."]
  ],
  doris: [
    ["1953","1.8","Egon's wife and Claudia's mother."]
  ],
  claudia: [
    ["1953","1.8","A girl, Egon and Doris's daughter."],
    ["1986","1.3","Becomes director of the power plant; Bernd gives her the key to barrels hidden in the caves. Refuses to carry on her affair with Tronte."],
    ["1986","1.9","Learns the summer incident leaked radiation, and hires Aleksander, who seals the cave door."]
  ],
  regina: [
    ["1986","1.6","A bullied teenager. Ulrich and Katharina tie her to a tree by the caves and leave her."],
    ["1986","1.9","Tends to a wounded man who has buried a gun and passports."],
    ["2019","1.1","Runs the Waldhotel. Married to Aleksander, mother of Bartosz."],
    ["2019","1.5","Passes the Stranger's package to Jonas."],
    ["2019","1.6","Her cancer has spread."]
  ],
  aleksander: [
    ["1986","1.9","Arrives wounded, buries a gun and passports in false names, and is hired by Claudia to seal the cave door."],
    ["2019","1.1","Runs the power plant. Regina's husband, Bartosz's father."],
    ["2019","1.2","Blocks a police search of the plant."],
    ["2019","1.9","Hannah blackmails him into destroying Ulrich."]
  ],
  bartosz: [
    ["2019","1.1","Jonas's best friend, now dating Martha."],
    ["2019","1.5","Gets into Noah's car."],
    ["2019","1.10","Noah tells him Claudia is his enemy and recruits him."]
  ],
  daniel: [
    ["1953","1.8","Winden's police chief, Ines's father."]
  ],
  ines: [
    ["1953","1.8","A girl, daughter of police chief Daniel Kahnwald."],
    ["1986","1.3","A nurse at the hospital, caring for Mikkel."],
    ["1986","1.10","Adopts Mikkel and names him Michael Kahnwald."],
    ["2019","1.1","Michael's mother. Opens his letter at 22:13, and cries."]
  ],
  michael: [
    ["1986","1.10","Adopted by Ines as a boy and given the name Michael Kahnwald."],
    ["2019","1.1","Jonas's father. Hangs himself in his attic in June, leaving a letter not to be opened before 4 November."],
    ["2019","1.5","His letter reveals he was Mikkel, who fell from 2019 into 1986."]
  ],
  hannah: [
    ["1986","1.3","A teenager; meets Mikkel."],
    ["1986","1.5","In love with Ulrich. Tells the police he raped Katharina."],
    ["1986","1.6","She and her father give Jonas a lift."],
    ["2019","1.1","Jonas's mother, Michael's widow. Having an affair with Ulrich."],
    ["2019","1.5","Ulrich ends the affair."],
    ["2019","1.9","Blackmails Aleksander into destroying Ulrich."]
  ],
  jonas: [
    ["1986","1.6","Arrives through the caves; teen Hannah gives him a lift."],
    ["1986","1.7","Finds Mikkel in hospital. The Stranger warns him not to take him home."],
    ["1986","1.10","Strapped into Helge's chair, learns the Stranger is himself, and is thrown forward by a wormhole."],
    ["2019","1.1","Back at school after his father's suicide. Martha is now with Bartosz."],
    ["2019","1.2","Finds his father's cave map in the attic."],
    ["2019","1.5","Learns from his father's letter that Michael was Mikkel. Kisses Martha."],
    ["2019","1.6","Follows a red thread through the caves to a door and goes through."],
    ["2019","1.9","Ends things with Martha."],
    ["2019","1.10","Burns his father's letter."],
    ["2052","1.10","Wakes in a ruined Winden. A masked soldier knocks him out."]
  ],
  agnes: [
    ["1953","1.8","Arrives in Winden with her son Tronte."]
  ],
  tronte: [
    ["1953","1.8","A boy, newly arrived in Winden with his mother Agnes."],
    ["1986","1.3","A journalist, married to Jana. Begs Claudia to keep their affair going."],
    ["1986","1.6","Was with Claudia the night Mads vanished."],
    ["2019","1.2","Ulrich's father. Gives two different stories about where he was the night Mikkel vanished.", {until:"1.10", later:"Ulrich's father. The night Mikkel vanished, he was in the bunker with an old woman named Claudia, leaving a boy's body to be found."}]
  ],
  jana: [
    ["1953","1.8","A girl. Meets Ulrich, not knowing he is her future son."],
    ["1986","1.1","Her son Mads disappears."],
    ["1986","1.3","Mikkel visits her while she grieves."],
    ["2019","1.1","Ulrich's mother. Sees a dark figure in the forest and finds a Raider wrapper: everything is repeating itself."]
  ],
  ulrich: [
    ["1953","1.8","Arrives through the caves. Meets the children who will be his parents, and beats young Helge with a rock."],
    ["1953","1.9","Arrested by Egon."],
    ["1953","1.10","Interrogated and beaten; held as the prime suspect."],
    ["1986","1.1","A teenager. His little brother Mads disappears."],
    ["1986","1.3","Egon suspects him of hurting a boy."],
    ["1986","1.5","Arrested after Hannah accuses him of raping Katharina."],
    ["1986","1.6","He and Katharina tie Regina to a tree by the caves."],
    ["2019","1.1","Police officer, married to Katharina, father of Magnus, Martha and Mikkel. Sleeping with Hannah. His son Mikkel disappears at the caves."],
    ["2019","1.2","Finds a sealed steel door in the caves."],
    ["2019","1.5","Ends the affair with Hannah."],
    ["2019","1.6","Identifies the dead boy as his brother Mads."],
    ["2019","1.7","Suspended after confronting old Helge, then chases him into the caves."]
  ],
  mads: [
    ["1986","1.1","Ulrich's little brother. Vanishes in November and is never found."],
    ["1986","1.7","Taken through the bunker by Helge."],
    ["2019","1.6","Identified as the dead boy found in the forest, not a day older."],
    ["2019","1.10","His body falls through into the bunker, and Peter leaves it to be found."]
  ],
  magnus: [
    ["2019","1.1","Martha's older brother."],
    ["2019","1.4","Finds Franziska's secret cash; they sleep together."]
  ],
  martha: [
    ["2019","1.1","Ulrich's daughter, dating Bartosz. Plays Ariadne in the school play."],
    ["2019","1.5","Kisses Jonas."],
    ["2019","1.9","Jonas ends things with her."]
  ],
  mikkel: [
    ["1986","1.2","Walks out of the caves. Teen Ulrich slams the door on him."],
    ["1986","1.3","In hospital in nurse Ines's care. Visits his grandmother Jana."],
    ["1986","1.5","A priest named Noah visits him."],
    ["1986","1.7","Jonas finds him in hospital."],
    ["1986","1.10","Adopted by Ines and named Michael Kahnwald."],
    ["2019","1.1","Ulrich's youngest son. Vanishes at the caves on 4 November."]
  ],
  katharina: [
    ["1986","1.3","A teenager; meets Mikkel."],
    ["1986","1.5","Hannah tells the police Ulrich raped her."],
    ["1986","1.6","She and Ulrich tie Regina to a tree by the caves."],
    ["2019","1.1","Head of the school. Ulrich's wife, mother of Magnus, Martha and Mikkel."]
  ],
  jurgen: [["2019","1.1","Erik's father."]],
  ulla: [["2019","1.1","Erik's mother."]],
  erik: [["2019","1.1","A teenage dealer, missing since October."]],
  yasin: [
    ["2019","1.4","Elisabeth's boyfriend. A hooded man stops him: \"Noah sent me.\""],
    ["2019","1.5","Reported missing."]
  ],
  torben: [["2019","1.2","A police officer with an eye patch."]],
  hermann: [["1986","1.3","A farmer. 33 of his sheep die overnight."]],
  noah: [
    ["1953","1.9","A pastor. Greta Doppler confesses to him."],
    ["1986","1.5","A priest. Visits Mikkel in hospital."],
    ["1986","1.7","Helge takes boys through the bunker for him."],
    ["2019","1.4","Gives Elisabeth a pocket watch engraved \"For Charlotte\"."],
    ["2019","1.5","Picks up Bartosz in his car."],
    ["2019","1.7","Chalks two dates from 1953 on the bunker wall."],
    ["2019","1.10","Tells Bartosz that Claudia is his enemy and recruits him."]
  ]
};

// ---------- Deaths and killings: shown in each person's card ("Died" / "Killed") from the episode that shows them ----------
// v: who dies (a character id, or {n:"description"} for someone unnamed). by: who caused it (id, list of ids, or null).
// y: year (w: "B" other world, "O" origin world). how: short, plain description of the death.
module.exports.DEATHS = [
  { ep:"1.1",  v:"michael", by:null, y:"2019", how:"hanged himself in his attic" },
  { ep:"1.7",  v:"mads", by:["helge","noah"], y:"1986", how:"after Helge, working with Noah, took him to the bunker" },
  { ep:"1.10", v:"helge", by:null, y:"1986", how:"in a car crash with his younger self, having come back from 2019" },
  { ep:"2.1",  v:{n:"an older Sic Mundus man"}, by:"noah", y:"1921", how:"killed by young Noah with a pickaxe in the caves" },
  { ep:"2.3",  v:"oldclaudia", label:"the older Claudia Tiedemann", by:"noah", y:"1954", how:"shot by Noah at the Doppler cabin" },
  { ep:"2.7",  v:"egon", by:"claudia", y:"1987", how:"after a struggle with Claudia over a phone", involved:true },
  { ep:"2.8",  v:"noah", by:"agnes", y:"1921", how:"shot by his sister Agnes" },
  { ep:"2.8",  v:"martha", by:"adam", y:"2020", how:"shot by Adam in front of Jonas" },
  { ep:"3.1",  v:"bernd", by:"unknown", y:"1987", how:"strangled by the scarred men for the plant's master key" },
  { ep:"3.2",  v:"jasmin", by:"unknown", y:"1987", how:"strangled by the scarred man" },
  { ep:"3.2",  v:"regina", by:"tronte", y:"2020", how:"smothered by Tronte after the apocalypse" },
  { ep:"3.3",  v:"gustav", by:"unknown", y:"1888", how:"killed on the road when the scarred man stops his carriage" },
  { ep:"3.3",  v:"mads", by:"helge", y:"1986", w:"B", how:"old Helge confesses to killing him" },
  { ep:"3.5",  v:"peter", by:null, y:"2020", how:"killed by a survivor, whom Elisabeth then kills" },
  { ep:"3.5",  v:{n:"the man who killed Peter"}, by:"elisabeth", y:"2020", how:"killed by Elisabeth" },
  { ep:"3.5",  v:"katharina", by:"helene", y:"1987", how:"killed by the lake by her own mother, Helene, who doesn't know her" },
  { ep:"3.5",  v:"jonas", own:true, by:"martha_alt", y:"2019", w:"B", how:"shot by the Martha who brought him to her world" },
  { ep:"3.6",  v:"martha_alt", by:"adam", y:"2053", how:"swallowed by the God particle when Adam pulls the lever" },
  { ep:"3.7",  v:"stranger", by:null, y:"1890", how:"electrocuted climbing a tower that powers the God particle" },
  { ep:"3.7",  v:"silja", by:null, y:"1910", how:"giving birth to Agnes" },
  { ep:"3.8",  v:"marek", by:null, y:"1971", w:"O", how:"in a car crash with his wife and baby daughter" },
  { ep:"3.8",  v:"sonja", by:null, y:"1971", w:"O", how:"in a car crash with her husband and baby daughter" },
  { ep:"3.8",  v:"charlotte_o", by:null, y:"1971", w:"O", how:"as a baby, in a car crash with her parents" }
];

// ---------- Mystery figures that turn out to be a known character ----------
// From ep on, the mystery figure's card folds into the real character's: one card, one entry in People and the tree.
module.exports.MERGES = [
  { from:"kidnapper",  into:"helge",     ep:"1.7" },
  { from:"soldier",    into:"elisabeth", ep:"2.1" },
  { from:"oldclaudia", into:"claudia",   ep:"2.2" }
];

// ---------- The loop ----------
// rules: how the loop works, revealed bit by bit. loops: closed causal loops, shown only once
// they close (closeAt); steps are in loop order and each unlocks at its own ep.
// outside: things that feel like they don't fit the loop; `until`/`later` = the episode where
// they turn out to fit, and how. Items with no `until` never get folded in.
module.exports.LOOP = {
  rules: [
    {ep:"1.5", h:"Cause and effect can run in a circle", t:"Michael was Mikkel. The boy vanishes in 2019, grows up in 1986, becomes Jonas's dad, and dies in 2019 before his younger self even disappears. Nothing came first. The loop just... is."},
    {ep:"1.8", h:"Every 33 years", t:"The caves connect years 33 apart: 1953, 1986, 2019, 2052. Same families, same mistakes, one generation apart. Tannhaus and the Stranger talk about this exact cycle."},
    {ep:"1.10", h:"Trying to fix it is how it happens", t:"Ulrich goes back to stop a killer and becomes the suspect. Old Helge tries to stop his younger self and dies. The Stranger tries to end it all and helps set it off. Every attempt to change the past turns out to be part of it."},
    {ep:"2.3", h:"Some things have no beginning", t:"A book that existed before it was written. A time machine dug up because it was buried by the person digging it up. These things aren't made, they just go round and round."},
    {ep:"2.6", h:"Nobody has changed anything. Ever.", t:"Jonas goes back specifically to stop his dad's suicide, and his visit is the reason it happens. So far, every single trip into the past has fed the loop instead of breaking it."},
    {ep:"2.8", h:"The end is right on schedule", t:"The notebook named June 27, 2020 long before it came. Half of Winden spent the season trying to stop it. It happened anyway, on the day."},
    {ep:"3.1", h:"There are two of everything", t:"There's a second Winden, with its own versions of everyone, its own loop, and its own apocalypse. The two worlds are tangled into each other."},
    {ep:"3.8", h:"A knot, and a way out", t:"Both worlds grew out of a third, origin world, split by Tannhaus's grief. The loop can't be broken from inside. It can only be undone from the origin, at the moment it began."},
  ],
  loops: [
    {id:"mikkel", h:"Mikkel ↔ Michael", closeAt:"1.5", why:"Mikkel is Jonas's dad, and Jonas exists only because Mikkel got lost. Neither one comes first.", steps:[
      {ep:"1.1", t:"Nov 4, 2019: Mikkel vanishes in the caves."},
      {ep:"2.6", t:"Michael later says an older Jonas led him through the caves that night and told him to wait."},
      {ep:"1.2", t:"He walks out into 1986."},
      {ep:"1.10", t:"Ines adopts him and names him Michael Kahnwald."},
      {ep:"1.5", t:"He grows up, marries Hannah and has a son: Jonas."},
      {ep:"2.6", t:"June 20, 2019: Jonas, back from 1921, begs him not to do it. That visit is what makes him write the letter."},
      {ep:"1.1", t:"June 21, 2019: Michael hangs himself. Months later his younger self vanishes in the caves..."},
    ]},
    {id:"machine", h:"Tannhaus's time machine", closeAt:"1.8", why:"Tannhaus copies a machine that already has his initials on it. Nobody ever designs it from scratch.", steps:[
      {ep:"1.9", t:"1953: an old woman asks young Tannhaus to build her a time machine."},
      {ep:"1.3", t:"1986: old Tannhaus finishes a brass gadget identical to the Stranger's."},
      {ep:"1.8", t:"The Stranger carries a broken one with Tannhaus's own initials on it, and shows it to him."},
      {ep:"1.8", t:"Tannhaus throws him out... then starts building."},
    ]},
    {id:"helge", h:"Helge, Ulrich and the missing boys", closeAt:"1.10", why:"Ulrich hurts a boy to stop a killer, and that boy is the man helping take the children. Ulrich's hunt is part of what it was hunting.", steps:[
      {ep:"1.7", t:"1986 Helge, working for Noah, takes boys through the bunker. Mads is one of them."},
      {ep:"1.10", t:"Mads's body lands in 2019 and is left where it must be found."},
      {ep:"1.6", t:"Ulrich recognizes his brother and goes after whoever did it."},
      {ep:"1.7", t:"He decides it's Helge and chases Old Helge into the caves."},
      {ep:"1.8", t:"In 1953 he beats young Helge with a rock and leaves him in the bunker, to stop it all before it starts."},
      {ep:"1.10", t:"Young Helge, in that bunker, gets pulled through to 1986."},
      {ep:"2.3", t:"Noah sends him back to 1954. He walks home and won't say a word."},
      {ep:"1.7", t:"He grows up to be the man taking boys for Noah..."},
    ]},
    {id:"claudiamachine", h:"Claudia's buried machine", closeAt:"2.2", why:"The time machine Claudia uses for decades came from Claudia. It was never built by anyone along the way.", steps:[
      {ep:"2.2", t:"1954: Old Claudia buries a time machine in the garden."},
      {ep:"2.2", t:"1987: young Claudia digs it up."},
      {ep:"2.7", t:"She leaves 1987 with Jonas, \"to the future\"."},
      {ep:"2.2", t:"Years of time travel later, she's the old woman with the shovel..."},
    ]},
    {id:"book", h:"Tannhaus's book", closeAt:"2.3", why:"He writes it because he already has it.", steps:[
      {ep:"2.3", t:"1954: Old Claudia gives young Tannhaus a copy of his own book."},
      {ep:"2.3", t:"1987: Tannhaus tells Claudia the book existed before he wrote it."},
      {ep:"2.3", t:"Old Claudia, travelling back, has a copy to hand over..."},
    ]},
    {id:"jonas", h:"Jonas → the Stranger → Adam", closeAt:"2.4", why:"Each older Jonas pushes the younger one down the road to becoming him.", steps:[
      {ep:"1.5", t:"The Stranger gets Michael's letter to Jonas, and Jonas heads into the caves."},
      {ep:"1.10", t:"The Stranger is Jonas, older."},
      {ep:"3.7", t:"In 1890 he's electrocuted climbing a tower that powers the God particle. That's where the scars come from."},
      {ep:"2.4", t:"Adam is Jonas, older still."},
      {ep:"2.5", t:"Adam sends young Jonas off to June 2019..."},
    ]},
    {id:"charlotte", h:"Charlotte ↔ Elisabeth", closeAt:"2.8", why:"Charlotte is Elisabeth's mother and her daughter. Neither one would exist without the other.", steps:[
      {ep:"1.4", t:"Charlotte and Peter have a daughter, Elisabeth."},
      {ep:"2.8", t:"Grown-up Elisabeth and Noah have a baby: Charlotte."},
      {ep:"3.7", t:"In 2041 Elisabeth takes baby Charlotte back in time and leaves her with Tannhaus."},
      {ep:"2.5", t:"Charlotte grows up thinking Tannhaus is her grandad."},
      {ep:"1.4", t:"She marries Peter and has Elisabeth..."},
    ]},
    {id:"incident", h:"The 1986 incident", closeAt:"3.6", why:"Time travellers cause the event that makes their time travel possible.", steps:[
      {ep:"1.3", t:"Summer 1986: an incident at the plant gets quietly covered up."},
      {ep:"2.5", t:"Bernd's data shows it matches the Higgs mechanism."},
      {ep:"3.6", t:"June 21, 1986: three scarred men from the future flip the switches that cause it..."},
    ]},
    {id:"family", h:"The family tree that eats itself", closeAt:"3.8", why:"Jonas and Martha are, through all these generations, their own ancestors.", steps:[
      {ep:"1.1", t:"Hannah has a son, Jonas."},
      {ep:"3.8", t:"Jonas and the other Martha have a son: the Unknown."},
      {ep:"3.8", t:"The Unknown and Agnes have a son: Tronte."},
      {ep:"1.2", t:"Tronte's son is Ulrich. Ulrich's daughter is Martha."},
      {ep:"3.7", t:"Agnes is the daughter of Bartosz and Silja."},
      {ep:"3.7", t:"Silja is the daughter of Hannah and Egon..."},
    ]},
  ],
  outside: [
    {ep:"1.1", h:"Old Helge's warnings", t:"In the care home, Old Helge keeps saying it's going to happen again, like he remembers the future.", until:"1.7", later:"He does, sort of: he was the man taking boys in 1986. He's lived it."},
    {ep:"1.1", h:"The dead boy in the forest", t:"A kid in 80s clothes who isn't Mikkel, with burned-out eyes. Where did he come from?", until:"1.6", later:"It's Mads, missing since 1986 and not a day older."},
    {ep:"1.4", h:"A watch for Charlotte", t:"Noah gives Elisabeth a pocket watch engraved for her mum. Why would he?", until:"2.8", later:"Noah is Charlotte's father, and Elisabeth is her mother as well as her daughter."},
    {ep:"1.8", h:"The two dead boys in 1953", t:"Burned-out eyes, 1986 coins, clothes made in China, in 1953. Nobody back then could have dressed them."},
    {ep:"1.9", h:"An old woman who wants a time machine", t:"In 1953 an elderly woman asks young Tannhaus to build one. Who is she?", until:"2.2", later:"She's Claudia, from the future."},
    {ep:"1.10", h:"The old woman in the bunker", t:"An old woman named Claudia tells Peter and Tronte where Mads's body must be found. But Claudia runs the plant in 1986. Who is this?", until:"2.2", later:"Claudia's older self, travelling through time."},
    {ep:"1.10", h:"The Stranger's bomb", t:"The Stranger tries to blow up the wormhole. If that works, the whole loop is finished.", until:"2.1", later:"It doesn't. It only shuts the passage and strands him."},
    {ep:"2.2", h:"Silja helps a stranger", t:"A girl in 2053 risks her neck to free Jonas, for no clear reason.", until:"3.7", later:"Silja ends up in 1890 with Bartosz and becomes Noah and Agnes's mother."},
    {ep:"2.5", h:"Adam's offer", t:"Adam says Jonas can go back and stop Michael's suicide. That would break the loop.", until:"2.6", later:"It can't. Jonas's visit is the reason Michael does it."},
    {ep:"2.6", h:"A world without Jonas", t:"Old Claudia says she's seen a world without Jonas in it. If everything loops, how can that world exist?", until:"3.1", later:"It's real: a second Winden where Jonas was never born."},
    {ep:"2.6", h:"Martha's medal", t:"Jonas finds a St. Christopher medal in the lake sand and gives it to Martha. Where did it come from?", until:"3.5", later:"Hannah gives it to young Helene in 1954, and it's left on the lake shore the day Katharina dies. No beginning, just a circle."},
    {ep:"2.7", h:"Hannah stays in 1954", t:"Hannah picks 1954 and just... stays. Feels like a random detour.", until:"3.7", later:"Not random: her daughter Silja becomes Noah and Agnes's mother."},
    {ep:"2.8", h:"The other Martha", t:"A Martha with different hair and a golden gadget, who asks \"what world\" instead of \"when\". She doesn't fit anything you've seen.", until:"3.1", later:"She's from the other world."},
    {ep:"3.1", h:"A second Winden", t:"A whole other Winden, with its own loop. Which one came first?", until:"3.8", later:"Neither. Both split off from a third, origin world."},
    {ep:"3.8", h:"The origin world", t:"Tannhaus's family dies in a car crash, in a world with no time travel at all. The one thing truly outside the knot."},
  ],
};

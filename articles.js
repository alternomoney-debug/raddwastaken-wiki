/*
  EVERY ARTICLE ON RADDWIKI. One line per article.
    t: the title   u: the file name without .html   d: a short description for search
    show: the file of the page's Show info version, if it has one
    cat: which list it shows under on the main page   also: other names search should find
  To add an article: make NewName.html (copy any article), then add a line here.
*/
window.ARTICLES = [
  { t: "The Long Shot Initiative", u: "The_Long_Shot_Initiative", show: "The_Long_Shot_Initiative_show", d: "Argon's mission to stop the Phengoclept", cat: "tlsi", also: ["TLSI", "LSI"] },
  { t: "List of people in the Long Shot Initiative", u: "List_of_characters", show: "List_of_characters_show", d: "Everyone involved in the mission", cat: "tlsi", also: ["Lev Karpov", "Sari Wijaya", "Freja Lund", "Han Wei", "Marcus Teague"] },
  { t: "Ethyn Vasek", u: "Ethyn_Vasek", show: "Ethyn_Vasek_show", d: "Secondary scientist, Vanguard MK1; wrote the account of the mission", cat: "people" },
  { t: "Jinzhou Kenzo", u: "Jinzhou_Kenzo", show: "Jinzhou_Kenzo_show", d: "Software engineer, Vanguard MK1", cat: "people" },
  { t: "Priya Emili Y'shari", u: "Yshari", show: "Yshari_show", d: "The researcher the line is named after", cat: "people", also: ["Yshari", "Y'shari"] },
  { t: "Bejors", u: "Bejors", show: "Bejors_show", d: "Lead scientist, Vanguard MK1", cat: "people" },
  { t: "ARACCSIM", u: "ARACCSIM", show: "ARACCSIM_show", d: "The Vanguard's computer", cat: "people", also: ["LSI-ASM&C"] },
  { t: "Vanguard class", u: "Vanguard_class", show: "Vanguard_class_show", d: "The ships: Vanguard MK1 and MK2", cat: "ships", also: ["Vanguard", "Vanguard MK1", "Vanguard MK2", "MK1", "MK2", "SRV", "Blip-D"] },
  { t: "Phengoclept", u: "Phengoclept", show: "Phengoclept_show", d: "The organism eating the sun", cat: "science" },
  { t: "Asicell", u: "Asicell", show: "Asicell_show", d: "The Phengoclept's predator", cat: "science" },
  { t: "Phengomotor", u: "Phengomotor", show: "Phengomotor_show", d: "The engine that runs on Phengoclept", cat: "science" },
  { t: "Y'shari line", u: "Yshari_line", show: "Yshari_line_show", d: "The arc of light the Phengoclept leave", cat: "science", also: ["Y'shari frequency"] },
  { t: "Wask-ki", u: "Wask-ki", d: "The home planet", cat: "world", also: ["Kanada", "Kanadia", "Kanadian Commonwealth", "Arktos"] },
  { t: "Nakuet", u: "Nakuet", show: "Nakuet_show", d: "The sun of Wask-ki", cat: "world" },
  { t: "Aluk'", u: "Aluk", show: "Aluk_show", d: "Where the Phengoclept breed", cat: "places", also: ["Aluk"] },
  { t: "Asimov system", u: "Asimov_system", show: "Asimov_system_show", d: "ASI-06A, where the Vanguard went", cat: "places", also: ["ASI-06A", "Asimov-09D", "Bejors (planet)", "Stephfren line"] },
  { t: "Port Jiji", u: "Port_Jiji", d: "Harbor city in the Jiji province", cat: "world" },
  { t: "Argon Industries", u: "Argon_Industries", d: "The company that feeds, powers and builds Wask-ki", cat: "world", also: ["LSI Division", "T.A.S.C.", "Argon Transport Division"] },
  { t: "Was It Really Worth It? (RL)", u: "Was_It_Really_Worth_It", d: "The animated series by Rad", cat: "wirwi", also: ["WIRWI", "Diabolus Ex Machina", "I Don't See You Getting Far Here"] },
  { t: "List of Was It Really Worth It? characters (NILA)", u: "List_of_WIRWI_characters", d: "Everyone in the series", cat: "wirwi", also: [] },
  { t: "Antle Emili Bernard (NILA)", u: "Antle_Emili_Bernard", d: "Narrator, porter in Port Jiji", cat: "wpeople", also: ["Antle"] },
  { t: "El'kian", u: "Elkian", d: "Pilot, Vanguard MK1", cat: "people", also: ["Elkian"] },
  { t: "Aria", u: "Aria", d: "Medical officer, Vanguard MK1", cat: "people" },
  { t: "Nelson", u: "Nelson", d: "Mechanical engineer, Vanguard MK1", cat: "people" },
  { t: "Maslin Corwin", u: "Maslin_Corwin", d: "Quartermaster, Vanguard MK2", cat: "people" },
  { t: "Marsh Okonjo", u: "Marsh_Okonjo", d: "Pilot, Vanguard MK2", cat: "people" },
  { t: "Petryn Draven", u: "Petryn_Draven", d: "Engineer, Vanguard MK2", cat: "people" },
  { t: "Wyaine", u: "Wyaine", d: "Driver at the Port Jiji launch site", cat: "people" },
  { t: "Kalen", u: "Kalen", d: "Phengomotor drive team", cat: "people" },
  { t: "Stephfren Asimov", u: "Stephfren_Asimov", d: "Discovered the Asimov system", cat: "people" },
  { t: "Port Jiji research building explosion", u: "Research_building_explosion", d: "The explosion that killed the original flight team", cat: "tlsi", also: ["Original flight team", "Lev Karpov", "Sari Wijaya", "Freja Lund", "Han Wei", "Marcus Teague"] },
  { t: "Mattio Emili Bernard", u: "Mattio_Emili_Bernard", show: "Mattio_Emili_Bernard_show", d: "Designer of the Harbor Reclamation dam", cat: "people", also: ["Mattio"] },
  { t: "Kyru-Li Benzads", u: "Kyru-Li_Benzads", show: "Kyru-Li_Benzads_show", d: "Head of Argon Industries", cat: "people", also: ["Kyru"] },
  { t: "Lewis", u: "Lewis", show: "Lewis_show", d: "Mayor of Awti-Kmtn", cat: "people" },
  { t: "So'sep (NILA)", u: "Sosep", d: "Antle's older brother", cat: "wpeople", also: ["Sosep"] },
  { t: "Antle's mother (NILA)", u: "Antles_mother", d: "Antle's mother", cat: "wpeople" },
  { t: "Nana (NILA)", u: "Nana", d: "The woman who raised Antle", cat: "wpeople" },
  { t: "Kyru-Lo", u: "Kyru-Lo", show: "Kyru-Lo_show", d: "Kyru-Li's son, a Dreamer", cat: "people" },
  { t: "Jakeb Pitu", u: "Jakeb_Pitu", show: "Jakeb_Pitu_show", d: "Mayor of Port Jiji", cat: "people", also: ["Pitu"] },
  { t: "Kenji Purnomo", u: "Kenji_Purnomo", show: "Kenji_Purnomo_show", d: "Argon food board", cat: "people" },
  { t: "Warren Sawchuk", u: "Warren_Sawchuk", show: "Warren_Sawchuk_show", d: "Commander of LP Defense Solutions", cat: "people" },
  { t: "Lu'i", u: "Lui", show: "Lui_show", d: "A Dreamer who can teleport and time travel", cat: "people", also: ["Lui"] },
  { t: "Niko", u: "Niko", show: "Niko_show", d: "A Dreamer with a railgun", cat: "people" },
  { t: "Sala Lopelt (NILA)", u: "Sala_Lopelt", d: "A young man in Port Jiji", cat: "wpeople", also: ["Sala"] },
  { t: "Kyru-Lu", u: "Kyru-Lu", d: "Founder of Argon Industries", cat: "people" },
  { t: "Simon Paul", u: "Simon_Paul", d: "Head of the Argon Transport Division", cat: "people", also: ["Marble"] },
  { t: "Chester Kelius", u: "Chester_Kelius", d: "Founder of Linyx Technologies", cat: "people", also: ["Linyx Technologies"] },
  { t: "Harbor Reclamation dam", u: "Harbor_Reclamation_dam", d: "The dam that broke in 2011", cat: "world", also: ["TL-21", "W.A.M. TL-21", "Vetirous Fisheries"] },
  { t: "Ferin", u: "Ferin", d: "The people of Wask-ki and their species", cat: "world", also: ["Vaskir", "Canis Vulpes", "Canis Lupus", "Feline", "Thylacine", "Species", "Rumham", "Luzoir", "Anoir", "Qurai"] },
  { t: "Air-Arc", u: "Air-Arc", d: "Argon's anti-gravity security vehicles", cat: "world", also: ["Air Arc"] },
  { t: "LP Defense Solutions", u: "LP_Defense_Solutions", d: "Argon's security and intelligence branch", cat: "world", also: ["LP Defense", "Argon Militia", "Dodgeball rule"] },
  { t: "Mark (currency)", u: "Mark", d: "Kanadian money: marks, kopecks and rubles", cat: "world", also: ["Kopeck", "Ruble", "Money", "KAD", "Nickel"] },
  { t: "Voidwalk", u: "Voidwalk", d: "A name and logo from Wask-ki", cat: "world" },
  { t: "CenturyStar", u: "CenturyStar", d: "Faraday's ground-based sibling", cat: "world" },
  { t: "Linyx Technologies", u: "Linyx", d: "Argon's software partner, absorbed in 2012", cat: "world", also: ["Linyx", "Linyx Industrys", "Linyx x Argon"] },
  { t: "The Wanderer", u: "The_Wanderer", d: "The blue star people used to blame for the cold", cat: "world", also: ["E'nusit Ala'suinu"] },
  { t: "DR3MR", u: "DR3MR", d: "Argon's ability chip program", cat: "world", also: ["Dreamer", "ATAW", "Anytime, Anywhere"] },
  { t: "Faraday", u: "Faraday", d: "Argon's orbital solar mirrors", cat: "world", also: ["Day Star", "Day-Star", "Orbital shift"] },
  { t: "The Long Shot Initiative (RL)", u: "TLSI_real_world", d: "The real book by Rad and Reza", cat: "rad", also: ["Rad and Reza", "Audiobook", "Project Hail Mary"] },
  { t: "Rad (RL)", u: "Rad", d: "Artist, animator, musician and modeler; makes all of this", cat: "rad", also: ["Radd", "Radd_Was_Taken"] },
  { t: "Caio (RL)", u: "Caio", d: "Coder and writer from Brazil, Rad's friend", cat: "rad", also: ["iamflakey", "Kaio", "Jarvis", "Kit Bodega", "Figura"] },
  { t: "simuggog23 (RL)", u: "simuggog23", d: "Friend of Rad, also known as Cash", cat: "rad", also: ["Cash", "simuggog", "Sigmund_von_goon", "Sigma_good81", "Sigma_goon81", "Leo", "Benedict McPumpernickel II", "sigmagog23"] },
  { t: "Train_Boi (RL)", u: "Train_Boi", d: "Rad's best friend; co-director of Was It Really Worth It?", cat: "rad", also: ["TrainB0I", "Ldon", "Train Boi"] },
  { t: "Exoworo (RL)", u: "Exoworo", d: "Licensing and copyright agent for House on the Bluff", cat: "rad", also: ["Exo"] },
  { t: "Labirhin (RL)", u: "Labirhin", d: "Indonesian artist and animator who created Mau Makan Apa", cat: "rad", also: [] },
  { t: "Mau Makan Apa¿ (RL)", u: "Mau_Makan_Apa", d: "Webcomic and animated series by Labirhin", cat: "rad", also: ["Mau Makan Apa", "MMA", "Gix Busok"] },
  { t: "Raddorbik Records (RL)", u: "Raddorbik_Records", d: "Record label for Rad and House on the Bluff", cat: "rad", also: ["Raddorbik"] },
  { t: "Madman Literature (RL)", u: "Madman_Literature", d: "Book imprint of Raddorbik Records, formerly Raddorbik Stories", cat: "rad", also: ["Raddorbik Stories", "Madman"] },
  { t: "House on the Bluff (RL)", u: "House_on_the_Bluff", d: "Rad's band", cat: "rad" },
  { t: "Fleet War (RL)", u: "Fleet_War", d: "Online naval game for up to 8 players", cat: "rad" },
  { t: "Battleship (RL)", u: "Battleship", d: "Classic Battleship, against a bot or a friend", cat: "rad" },
  { t: "raddwastaken.art (RL)", u: "raddwastaken_art", d: "Rad's website", cat: "rad" }
];

/*
  HOW THE WIKI IS GROUPED. Each group is a menu in the bar under the logo and a section on the main page.
    key: used in links (./#g-tlsi)   name: what it shows   cats: which cat values belong to it, with their headings
*/
window.GROUPS = [
  { key: "all", name: "All articles", cats: [["tlsi", "The Long Shot Initiative"], ["people", "People"], ["ships", "Spacecraft"], ["science", "Science"], ["places", "Places in space"], ["world", "Wask-ki"], ["wirwi", "Was It Really Worth It?"], ["wpeople", "Was It Really Worth It? characters (NILA)"], ["rad", "Real life (RL)"]] }
];

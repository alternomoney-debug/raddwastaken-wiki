/*
  EVERY ARTICLE ON RADDWIKI. One line per article.
    t: the title   u: the file name without .html   d: a short description for search
    cat: which list it shows under on the main page   also: other names search should find
  To add an article: make NewName.html (copy any article), then add a line here.
*/
window.ARTICLES = [
  { t: "The Long Shot Initiative", u: "The_Long_Shot_Initiative", d: "The book by Rad and Reza", cat: "tlsi", also: ["TLSI"] },
  { t: "List of The Long Shot Initiative characters", u: "List_of_characters", d: "Everyone in the book", cat: "tlsi", also: ["El'kian", "Aria", "Nelson", "Maslin Corwin", "Marsh Okonjo", "Petryn Draven", "Wyaine", "Kalen", "Lev Karpov", "Sari Wijaya", "Freja Lund", "Han Wei", "Marcus Teague", "Stephfren Asimov"] },
  { t: "Ethyn Vasek", u: "Ethyn_Vasek", d: "Narrator, secondary scientist", cat: "people" },
  { t: "Jinzhou Kenzo", u: "Jinzhou_Kenzo", d: "Software engineer, Vanguard MK1", cat: "people" },
  { t: "Priya Emili Y'shari", u: "Yshari", d: "The researcher the line is named after", cat: "people", also: ["Yshari", "Y'shari"] },
  { t: "Bejors", u: "Bejors", d: "Lead scientist, Vanguard MK1", cat: "people" },
  { t: "ARACCSIM", u: "ARACCSIM", d: "The Vanguard's computer", cat: "people", also: ["LSI-ASM&C"] },
  { t: "Vanguard MK1", u: "Vanguard_MK1", d: "The ship", cat: "ships", also: ["SRV", "Vanguard"] },
  { t: "Vanguard MK2", u: "Vanguard_MK2", d: "The supply ship", cat: "ships", also: ["Blip-D"] },
  { t: "Phengoclept", u: "Phengoclept", d: "The organism eating the sun", cat: "science" },
  { t: "Asicell", u: "Asicell", d: "The Phengoclept's predator", cat: "science" },
  { t: "Phengomotor", u: "Phengomotor", d: "The engine that runs on Phengoclept", cat: "science" },
  { t: "Y'shari line", u: "Yshari_line", d: "The arc of light the Phengoclept leave", cat: "science", also: ["Y'shari frequency"] },
  { t: "Wask-ki", u: "Wask-ki", d: "The home planet", cat: "world", also: ["Kanada", "Kanadia", "Kanadian Commonwealth", "Arktos", "Ferin", "Vaskir"] },
  { t: "Nakuet", u: "Nakuet", d: "The sun of Wask-ki", cat: "world" },
  { t: "Aluk'", u: "Aluk", d: "Where the Phengoclept breed", cat: "places", also: ["Aluk"] },
  { t: "Asimov system", u: "Asimov_system", d: "ASI-06A, where the Vanguard goes", cat: "places", also: ["ASI-06A", "Asimov-09D", "Bejors (planet)", "Stephfren line"] },
  { t: "Port Jiji", u: "Port_Jiji", d: "The harbor city in both stories", cat: "world" },
  { t: "Argon Industries", u: "Argon_Industries", d: "The company that feeds, powers and builds Wask-ki", cat: "world", also: ["LSI Division", "LP Defense Solutions", "Argon Militia", "Air-Arc", "T.A.S.C.", "Argon Transport Division"] },
  { t: "Was It Really Worth It?", u: "Was_It_Really_Worth_It", d: "The animated series by Rad", cat: "wirwi", also: ["WIRWI", "Diabolus Ex Machina", "I Don't See You Getting Far Here"] },
  { t: "List of Was It Really Worth It? characters", u: "List_of_WIRWI_characters", d: "Everyone in the series", cat: "wirwi", also: ["Lewis", "Kyru-Lu", "Kyru-Lo", "Jakeb Pitu", "Kenji Purnomo", "Warren Sawchuk", "Simon Paul", "Lu'i", "Niko", "Sala Lopelt", "Chester Kelius"] },
  { t: "Antle Emili Bernard", u: "Antle_Emili_Bernard", d: "Narrator, porter in Port Jiji", cat: "wpeople", also: ["Antle"] },
  { t: "Mattio Emili Bernard", u: "Mattio_Emili_Bernard", d: "Antle's father, designer of the dam", cat: "wpeople", also: ["Mattio"] },
  { t: "Kyru-Li Benzads", u: "Kyru-Li_Benzads", d: "Head of Argon Industries", cat: "wpeople", also: ["Kyru"] },
  { t: "Harbor Reclamation dam", u: "Harbor_Reclamation_dam", d: "The dam that broke in 2011", cat: "wirwi", also: ["TL-21", "W.A.M. TL-21", "Vetirous Fisheries"] },
  { t: "The Wanderer", u: "The_Wanderer", d: "The blue star most people blame for the cold", cat: "world", also: ["E'nusit Ala'suinu"] },
  { t: "DR3MR", u: "DR3MR", d: "Argon's ability chip program", cat: "world", also: ["Dreamer", "ATAW", "Anytime, Anywhere"] },
  { t: "Faraday", u: "Faraday", d: "Argon's orbital solar mirrors", cat: "world", also: ["Day Star", "Day-Star", "CenturyStar", "Orbital shift"] },
  { t: "House on the Bluff", u: "House_on_the_Bluff", d: "Rad's band", cat: "rad" },
  { t: "Fleet War", u: "Fleet_War", d: "Online naval game for up to 8 players", cat: "rad" },
  { t: "Battleship (raddwastaken.art)", u: "Battleship", d: "Classic Battleship, against a bot or a friend", cat: "rad" },
  { t: "raddwastaken.art", u: "raddwastaken_art", d: "Rad's website", cat: "rad" }
];

/*
  HOW THE WIKI IS GROUPED. Each group is a menu in the bar under the logo and a section on the main page.
    key: used in links (./#g-tlsi)   name: what it shows   cats: which cat values belong to it, with their headings
*/
window.GROUPS = [
  { key: "tlsi", name: "The Long Shot Initiative", cats: [["tlsi", "The book"], ["people", "Characters"], ["ships", "Ships"], ["science", "Science"], ["places", "Places"]] },
  { key: "wirwi", name: "Was It Really Worth It?", cats: [["wirwi", "The series"], ["wpeople", "Characters"]] },
  { key: "world", name: "Wask-ki", cats: [["world", "The world both stories share"]] },
  { key: "rad", name: "Rad’s projects", cats: [["rad", "Projects"]] }
];

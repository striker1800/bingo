// The 10 bingo cards from "Christmas Bar Crawl Bingo.pdf" (Canva), one page per card.
// Each card is 5 rows of 5 squares, read left to right, top to bottom. "*" = FREE SPACE.
window.SQUARES = {
  A: "someone orders a festive cocktail",
  B: "introduce a new friend to the group",
  C: "bar has a themed menu",
  D: "\u201ci love you guys\u201d moment",
  E: "someone spills their drink",
  F: "you start the group in Caroling",
  G: "holiday song playing",
  H: "group toast",
  I: "ugly sweater spotted",
  J: "bar has a fireplace",
  K: "bar has christmas trees",
  L: "mistletoe sighting",
  M: "santa hat or reindeer antlers spotted in the wild",
  N: "take a group selfie",
  O: "cheers with a stranger",
  P: "drink served in a mason jar",
  Q: "someone sings along to the Christmas music",
  R: "bar has outdoor heaters",
  S: "take a mirror pic",
  T: "\u201cwe should do this every year\u201d",
  U: "someone disappears",
  V: "someone dances to the music",
  W: "bar plays \u201cAll I Want for Christmas\u201d - Mariah Carey",
  X: "bar has christmas lights",
  "*": "FREE SPACE"
};
window.CARDS = [
  "ABCDE FGHIJ KL*MN OPQRS TUVWX",
  "ACRIB OGJTU PD*HX FKVQN WSMEL",
  "JAKNR PLGDO IQ*WE HBTVM USFCX",
  "XOBUC QSILD MK*NH RAJTP FGEWV",
  "CPORM SVQBH FD*WG NULXJ ATKEI",
  "FMOKX DHTEN VW*UR GCAQB IPJSL",
  "DCFAL BSWXR EU*KT PGONJ QMIHV",
  "JSGOE TNVUQ AI*CW MPDXB HRLFK",
  "AFRMK JIHNL US*WQ PBCED OTGVX",
  "IREGS UADTQ FL*JB XHVPN MCWKO"
].map(function (s) { return s.replace(/ /g, "").split(""); });

import ParamountLanding from "../../landing/ParamountLanding.jsx";

/* How Project Paramount presents itself. Content lives in ./data. */
export default {
  id: "paramount",
  pages: { landing: ParamountLanding },
  name: "Project Paramount",
  basePath: "/paramount",
  kicker: "Penang · oral history",
  summary:
    "Project Paramount records the places, working knowledge and memories of a small fishing community on George Town's north shore.",

  glossary: {
    blurb: "The words fishermen use for tide, luck, work and community.",
    groupNoun: "kinds of knowing",
    header: {
      lead: "Words from our conversations with Paramount's fishermen, grouped by what they describe: time and tide, luck, the sea, fishing work, community and feeling.",
    },
  },

  map: {
    blurb: "Where the fishermen work, and how the shore has changed.",
    groupNoun: "Stretches of coast",
    header: {
      lead: "The shore at Paramount, seen through the people who fish from it: where they work, what has been built around them, and what the seafront used to be.",
    },
  },

  stories: {
    blurb: "Recorded accounts, kept close to the telling.",
    recorded: "2025–2026",
    header: {
      lead: "Accounts kept close to the way they were told. Each recording notes who spoke, when it was made, and which places and terms it touches.",
    },
  },
};

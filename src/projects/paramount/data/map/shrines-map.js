import { SOURCES } from "../sources.js";

const shrines = {
  id: "shrines",
  type: "pin",
  period: "present",
  name: "The shrines",
  lat: 5.4264377,
  lng: 100.326478,
  shortDescription:
    "A few small shrines stand inside the fishing unit. Fishermen here pray " +
    "to Mazu, the Chinese sea goddess, to Datuk Gong, a local guardian " +
    "spirit, and to Hindu deities. They ask for safety at sea rather than a " +
    "bigger catch. In the seventh lunar month, around the Hungry Ghost " +
    "Festival (中元節), some also burn joss paper on the beach.",
  sources: [SOURCES.mazu, SOURCES.datukGong, SOURCES.hungryGhostFestival],
};

export default shrines;

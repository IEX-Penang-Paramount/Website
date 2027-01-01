import { SOURCES } from "../sources.js";
import reclaimedAreaStp2 from "./reclaimed-area-stp2-map.js";
import reclaimedAreaStp1 from "./reclaimed-area-stp1-map.js";
import reclaimedAreaGurneyPark from "./reclaimed-area-gurney-park-map.js";
import sandDriller from "./sand-driller-map.js";
import futureSandDrillingPoint from "./future-sand-drilling-point-map.js";

const landReclamationEfforts = {
  id: "land-reclamation-efforts",
  type: "pin",
  period: "",
  name: "Land reclamation",
  // The centre of the reclamation works. The future sand-drilling point sits
  // some way south of the rest, so it is left out of this centre.
  lat: 5.4459359,
  lng: 100.3209743,
  shortDescription:
    "Land off this stretch of coast has been reclaimed in stages since the " +
    "1990s, adding homes and a seafront park. Fishermen here say the works " +
    "have also muddied the water and slowed the currents they depend on. " +
    "Many still see development as unavoidable, as the city grows and people " +
    "need homes. Explore the sites to see how the coastline has changed.",
  sources: [SOURCES.stpHistory, SOURCES.stpFaq],
  // Areas first, largest to smallest: later areas are drawn on top, so
  // smaller overlapping areas stay clickable.
  children: [
    reclaimedAreaStp2,
    reclaimedAreaStp1,
    reclaimedAreaGurneyPark,
    sandDriller,
    futureSandDrillingPoint,
  ],
};

export default landReclamationEfforts;

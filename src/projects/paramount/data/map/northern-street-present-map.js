import { SOURCES } from "../sources.js";

const northernStreetPresent = {
  id: "northern-street-present",
  type: "pin",
  period: "present",
  name: "Jalan Sultan Ahmad Shah (Northam Road today)",
  lat: 5.4251223,
  lng: 100.3252506,
  shortDescription:
    "The road was renamed in the 1980s after Sultan Ahmad Shah, then " +
    "Malaysia's king, but many people still say Northam Road. Most of the " +
    "old families have left and the area has become more commercial. Some " +
    "mansions survive in new uses, such as Homestead, now part of Wawasan " +
    "Open University. Others made way for offices, hotels and condominiums.",
  sources: [SOURCES.northamRoad, SOURCES.homestead, SOURCES.mayfair],
};

export default northernStreetPresent;

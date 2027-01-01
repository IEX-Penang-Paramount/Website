import { SOURCES } from "../sources.js";
import fishingUnitPerimeterPresent from "./fishing-unit-perimeter-present-map.js";
import fishingUnitPresent from "./fishing-unit-present-map.js";
import fishingUnitPast from "./fishing-unit-past-map.js";
import shrines from "./shrines-map.js";
import oceanGreenRestaurantPresent from "./ocean-green-restaurant-present-map.js";
import oceanGreenRestaurantPast from "./ocean-green-restaurant-past-map.js";
import beachPast from "./beach-past-map.js";
const theCommunity = {
  id: "the-community",
  type: "pin",
  period: "",
  name: "The Paramount fishing community",
  lat: 5.4266401,
  lng: 100.3263571,
  shortDescription:
    "Paramount is a small fishing base on George Town's north shore. A 2024 " +
    "Bernama report dates it to 1946. One fisherman who came around 1970 " +
    "remembers only boats, trees and open beach. Just over 20 licensed " +
    "fishermen work from here today, from Chinese, Indian and Malay " +
    "families. Some learned from their fathers, while others took it up as a " +
    "hobby and went full-time after retiring.",
  sources: [SOURCES.boatConvoy],
  // The perimeter first: it is drawn under the pins that stand inside it.
  children: [
    fishingUnitPerimeterPresent,
    fishingUnitPresent,
    fishingUnitPast,
    shrines,
    oceanGreenRestaurantPresent,
    oceanGreenRestaurantPast,
    beachPast,
  ],
};

export default theCommunity;

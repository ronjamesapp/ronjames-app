import list from "./cards.json";
import { TOPICS, type Card } from "./rules";

/** Every card that may be on the site. Cards of a topic that is off aren't built at all. */
export const CARDS = (list as Card[]).filter((c) => TOPICS.some((t) => t.key === c.topic && t.on));
export const findCard = (key: string) => CARDS.find((c) => c.key === key);

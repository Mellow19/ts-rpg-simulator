// Strict data categories for items
export type PotionType = "HEALTH" | "MANA";

// A Discriminated Union for tracking combat actions safely
export type CombatAction = 
    | { type: "ATTACK" }
    | { type: "CAST_SPELL" }
    | { type: "USE_POTION"; potion: PotionType };

// Structure for logging the combat history
export interface LogEntry {
    id: string;
    message: string;
    type: "player-action" | "enemy-action" | "system" | "death";
}
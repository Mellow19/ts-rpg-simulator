import type { CombatAction, PotionType } from './types';

// The abstract foundation for any fighter
export abstract class Entity {
    // 1. Explicitly declare the properties first
    public name: string;
    public maxHp: number;
    public hp: number;
    public attackPower: number;

    // 2. Assign them normally inside the constructor
    constructor(name: string, maxHp: number, hp: number, attackPower: number) {
        this.name = name;
        this.maxHp = maxHp;
        this.hp = hp;
        this.attackPower = attackPower;
    }

    takeDamage(amount: number): void {
        this.hp = Math.max(0, this.hp - amount);
    }

    get isAlive(): boolean {
        return this.hp > 0;
    }
}

// The Player character class
export class Player extends Entity {
    public maxMana: number = 50;
    public mana: number = 50;
    public potions: Record<PotionType, number> = { HEALTH: 2, MANA: 1 };

   executeAction(action: CombatAction, target: Entity): string {
        switch (action.type) {
            case "ATTACK": {
                // Introduce a minor swing variance (0.85 to 1.15) for basic attacks
                const physicalVariance = 0.85 + Math.random() * 0.3;
                const damage = Math.floor(this.attackPower * physicalVariance);
                
                target.takeDamage(damage);
                return `${this.name} slashes ${target.name} for ${damage} physical damage!`;
            }

            case "CAST_SPELL":
                if (this.mana >= 20) {
                    this.mana -= 20;
                    // Fireball deals massive, steady magical damage
                    const spellDamage = this.attackPower * 2;
                    target.takeDamage(spellDamage);
                    return `${this.name} casts Fireball! 🔥 It hits ${target.name} for ${spellDamage} magic damage!`;
                } else {
                    return `${this.name} tried to cast Fireball but didn't have enough Mana!`;
                }

            case "USE_POTION":
                if (action.potion === "HEALTH") {
                    if (this.potions.HEALTH > 0) {
                        this.potions.HEALTH--;
                        this.hp = Math.min(this.maxHp, this.hp + 40);
                        return `${this.name} drank a Health Potion and recovered 40 HP!`;
                    }
                    return `No Health Potions left in your inventory!`;
                } else {
                    if (this.potions.MANA > 0) {
                        this.potions.MANA--;
                        this.mana = Math.min(this.maxMana, this.mana + 30);
                        return `${this.name} drank a Mana Potion and recovered 30 MP!`;
                    }
                    return `No Mana Potions left in your inventory!`;
                }
        }
    }
}

// The Enemy Monster class
export class Monster extends Entity {
    public takeTurn(target: Entity): string {
        if (!this.isAlive) return "";

        // Calculate a random variance multiplier between 0.6 and 1.4
        // This adds classic RPG dice-roll fluctuation to the base damage
        const variance = 0.6 + Math.random() * 0.8;
        let finalDamage = Math.floor(this.attackPower * variance);

        // Check for a lucky Critical Hit (15% chance)
        const isCritical = Math.random() < 0.15;
        if (isCritical) {
            finalDamage = Math.floor(finalDamage * 1.5);
        }

        // Deal the calculated damage to the player
        target.takeDamage(finalDamage);

        // Return a custom string based on the severity of the strike
        if (isCritical) {
            return `💥 CRITICAL HIT! ${this.name} smash attacks you furiously for ${finalDamage} damage!`;
        } else if (variance < 0.9) {
            return `🛡️ You deflect the worst of it! ${this.name} grazes you for ${finalDamage} damage.`;
        } else {
            return `👹 ${this.name} claws at you ruthlessly for ${finalDamage} damage!`;
        }
    }
}
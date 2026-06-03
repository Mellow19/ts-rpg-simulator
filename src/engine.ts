import { Player, Monster } from './characters';
import type { CombatAction, LogEntry } from './types';

export class GameManager {
    public player: Player;
    public enemy: Monster;
    public logs: LogEntry[] = [];
    public isGameOver: boolean = false;

    constructor() {
        // Create our combatants (Name, MaxHP, CurrentHP, AttackPower)
        this.player = new Player("Hero", 100, 100, 15);
        this.enemy = new Monster("Goblin King", 120, 120, 18);
        
        this.addLog("A wild Goblin King appears!", "system");
    }

    // This runs every time you click a skill button
   public handlePlayerTurn(action: CombatAction): void {
        if (this.isGameOver) return;

        // 1. Execute Player Action
        const playerResultMessage = this.player.executeAction(action, this.enemy);
        this.addLog(playerResultMessage, "player-action");

        // 2. Check if Enemy Died from your attack
        if (!this.enemy.isAlive) {
            this.isGameOver = true;
            this.addLog(`💀 GOBLIN KING HAS BEEN DEFEATED! YOU WIN! 🎉`, "death");
            return;
        }

        // 3. Enemy Counter-Attack Turn
        const enemyResultMessage = this.enemy.takeTurn(this.player);
        this.addLog(enemyResultMessage, "enemy-action");

        // 4. CRITICAL FIX: Check if the Enemy just killed the Player!
        if (!this.player.isAlive) {
            this.isGameOver = true;
            this.addLog(`☠️ YOU HAVE BEEN SLAIN... GAME OVER! ☠️`, "death");
        }
    }

   

// Helper to generate chronological combat timeline entries
    private addLog(message: string, type: LogEntry["type"]): void {
        this.logs.push({
            id: Math.random().toString(36).substring(2, 9),
            message,
            type
        });
    }
}


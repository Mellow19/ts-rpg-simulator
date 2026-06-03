import { GameManager } from './engine';

const game = new GameManager();

// Text Layout Labels
const txtHp = document.getElementById('txt-hp')!;
const txtMana = document.getElementById('txt-mana')!;
const txtEhp = document.getElementById('txt-ehp')!;
const potHEl = document.getElementById('pot-h')!;
const potMEl = document.getElementById('pot-m')!;
const logContainer = document.getElementById('log-container')!;

// Visual Fill Gauges
const barHp = document.getElementById('bar-hp')!;
const barMana = document.getElementById('bar-mana')!;
const barEhp = document.getElementById('bar-ehp')!;

// Control Buttons
const btnAttack = document.getElementById('btn-attack') as HTMLButtonElement;
const btnSpell = document.getElementById('btn-spell') as HTMLButtonElement;
const btnPotH = document.getElementById('btn-pot-h') as HTMLButtonElement;
const btnPotM = document.getElementById('btn-pot-m') as HTMLButtonElement;

// Inspector Elements
const inspectExplanation = document.getElementById('inspect-explanation')!;
const inspectCode = document.getElementById('inspect-code')!;


 function updateUI() {
    // 1. Compute Percentages for Graphic Gauges
    const playerHpPct = Math.max(0, (game.player.hp / game.player.maxHp) * 100);
    const playerManaPct = Math.max(0, (game.player.mana / game.player.maxMana) * 100);
    const enemyHpPct = Math.max(0, (game.enemy.hp / game.enemy.maxHp) * 100);

    // 2. Animate Bar Width Adjustments
    barHp.style.width = `${playerHpPct}%`;
    barMana.style.width = `${playerManaPct}%`;
    barEhp.style.width = `${enemyHpPct}%`;

    // 3. Sync Numeric Outputs
    txtHp.innerText = `${game.player.hp}/${game.player.maxHp}`;
    txtMana.innerText = `${game.player.mana}/${game.player.maxMana}`;
    txtEhp.innerText = `${game.enemy.hp}/${game.enemy.maxHp}`;
    
    potHEl.innerText = game.player.potions.HEALTH.toString();
    potMEl.innerText = game.player.potions.MANA.toString();

    // 4. Render Log Streams in correct chronological order
    logContainer.innerHTML = game.logs
        .map(log => `<div class="log-item ${log.type}">${log.message}</div>`)
        .join('');

    // AUTO-SCROLL FIX: Forces the scrollbar to stay glued to the newest move at the bottom
    logContainer.scrollTop = logContainer.scrollHeight;

    // 5. Check Termination State Boundaries
   // 5. Check Termination State Boundaries
    if (game.isGameOver) {
        btnAttack.disabled = true;
        btnSpell.disabled = true;
        btnPotH.disabled = true;
        btnPotM.disabled = true;
        
        // Determine who won by checking player vitals
        if (game.player.hp <= 0) {
            // Player Died Setup
            inspectExplanation.parentElement!.parentElement!.style.borderColor = "#f75a68";
            inspectExplanation.innerHTML = `<span style="color:#f75a68; font-size:18px; font-weight:bold;">☠️ REGRESSION DEFECT DETECTED</span><br><br>The player entity's health hit <code>0</code>. The engine safety loops intercepted this state exception, triggered <code>isGameOver = true</code>, and safely isolated user interactive elements to handle the failure state gracefully.`;
            inspectCode.innerText = `// Structural Runtime Halt Condition\nif (this.player.hp <= 0) {\n  this.isGameOver = true;\n  this.ui.freezeAllInputs();\n}`;
        } else {
            // Victory Setup
            inspectExplanation.parentElement!.parentElement!.style.borderColor = "#ffb800";
            inspectExplanation.innerHTML = `<span style="color:#ffb800; font-size:18px; font-weight:bold;">👑 SUCCESS EVALUATION</span><br><br>The target monster entity dropped to <code>0 HP</code>. TypeScript safely terminates the application session lifecycle cleanly without unhandled runtime mutations repeating.`;
            inspectCode.innerText = `// Victory constraint satisfied\nif (!this.enemy.isAlive) {\n  this.isGameOver = true;\n}`;
        }
    }
}

function updateInspector(title: string, explanation: string, code: string) {
    inspectExplanation.innerHTML = `<strong>Paradigm: ${title}</strong><br><br>${explanation}`;
    inspectCode.innerText = code;
}

// Event Actions
btnAttack.addEventListener('click', () => {
    game.handlePlayerTurn({ type: "ATTACK" });
    updateUI();
    updateInspector(
        "Discriminated Unions",
        "Executing an attack passes a strict <code>CombatAction</code> object. By defining your layout actions as a explicit text literal matching union, the application compiler visually tracks your event types through the software architecture lifecycle.",
        `interface ActionPayload {\n  type: "ATTACK";\n}\n\n// Handled inside switch-case state engine:\ncase "ATTACK":\n  target.takeDamage(this.attackPower);`
    );
});

btnSpell.addEventListener('click', () => {
    const previousMana = game.player.mana;
    game.handlePlayerTurn({ type: "CAST_SPELL" });
    updateUI();
    
    if (previousMana >= 20) {
        updateInspector(
            "Encapsulated Domain Logic",
            "The player module processes custom resource checks independently. TypeScript enforces data boundary privacy controls, meaning outside scripts cannot unsafely mutate your mana integers without validation checks passing.",
            `// Local variable validation checking\nif (this.mana >= 20) {\n  this.mana -= 20;\n  target.takeDamage(this.attackPower * 2);\n}`
        );
    } else {
        updateInspector(
            "State Rejection Verification",
            "The application rejected an operation because condition validations failed. TypeScript guarantees execution safety without breaking the operational pipeline.",
            `// Fallback conditional return handling\nelse {\n  return "Insufficient mana energy resources!";\n}`
        );
    }
});

btnPotH.addEventListener('click', () => {
    game.handlePlayerTurn({ type: "USE_POTION", potion: "HEALTH" });
    updateUI();
    updateInspector(
        "Mapped Type Key Access",
        "Inventories utilize strong key maps. Passing an explicit literal key string (like <code>'HEALTH'</code>) down into a dictionary index prevents index-out-of-bounds errors common in standard JavaScript arrays.",
        `type PotionType = "HEALTH" | "MANA";\npublic potions: Record<PotionType, number>;\n\n// Executed decrement sequence safely:\nthis.potions[action.potion]--;`
    );
});

btnPotM.addEventListener('click', () => {
    game.handlePlayerTurn({ type: "USE_POTION", potion: "MANA" });
    updateUI();
    updateInspector(
        "Mapped Type Key Access",
        "Inventories utilize strong key maps. Passing an explicit literal key string (like <code>'MANA'</code>) down into a dictionary index prevents index-out-of-bounds errors common in standard JavaScript arrays.",
        `type PotionType = "HEALTH" | "MANA";\npublic potions: Record<PotionType, number>;\n\n// Executed decrement sequence safely:\nthis.potions[action.potion]--;`
    );
});

// Boot Initial State
updateUI();
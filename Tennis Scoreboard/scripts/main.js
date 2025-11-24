// -----------------------Tennis Service------------------------------
class TennisGameService {
    constructor() {
        this.p1 = 0;
        this.p2 = 0;
    }
    scorePoint(player) {
        if (player === 1) this.p1++;
        else this.p2++;
    }
    reset() {
        this.p1 = 0;
        this.p2 = 0;
    }
    scoreLabel(points) {
        const map = ["Love", "15", "30", "40"];
        return map[Math.min(points, 3)];
    }
    isGameFinished() {
        return (
            (this.p1 >= 4 || this.p2 >= 4) &&
            Math.abs(this.p1 - this.p2) >= 2
        );
    }
    getWinner() {
        if (!this.isGameFinished()) return null;
        return this.p1 > this.p2 ? "Player 1" : "Player 2";
    }
    getDisplayScore(side) {
        if (this.isGameFinished()) return "Game";

        if (this.p1 >= 3 && this.p2 >= 3) {
            if (this.p1 === this.p2) return "Deuce";

            const diff = this.p1 - this.p2;
            if (diff === 1) return side === 1 ? "40 (Ad)" : this.scoreLabel(this.p2);
            if (diff === -1) return side === 2 ? "40 (Ad)" : this.scoreLabel(this.p1);
        }
        return this.scoreLabel(side === 1 ? this.p1 : this.p2);
    }
}
    

// -----------------------Dispay Service------------------------------


class ScoreboardAnimationService {
    constructor(game) {
        this.game = game;
        this.p1El = document.getElementById("p1Score");
        this.p2El = document.getElementById("p2Score");
        this.winnerText = document.getElementById("winner-text");
        this.banner = document.getElementById('winner-banner');
    }
    getWinner() {
        if (!this.isGameFinished()) return null;
        return this.p1 > this.p2 ? "Player 1" : "Player 2";
    }
    update() {
        const winner = this.game.getWinner();
        
        this.p1El.textContent = this.game.getDisplayScore(1);
        this.p2El.textContent = this.game.getDisplayScore(2);

        if (winner) {
            this.winnerText.textContent = `${winner} Wins!`;
            this.banner.classList.add('show');
            return;
        }
    }
    animate(element) {
        element.classList.remove("score");
        void element.offsetWidth;
        element.classList.add("score");
    }
    resetUI() {
        this.p1El.textContent = "Love";
        this.p2El.textContent = "Love";
    }
}

// -------------------------Logic-----------------------------


const game = new TennisGameService();
const ui = new ScoreboardAnimationService(game);

document.getElementById("p1Btn").addEventListener("click", () => {
    game.scorePoint(1);
    ui.update();
    ui.animate(document.getElementById("p1Score"));
});

document.getElementById("p2Btn").addEventListener("click", () => {
    game.scorePoint(2);
    ui.update();
    ui.animate(document.getElementById("p2Score"));
});

document.getElementById("resetBtn").addEventListener("click", () => {
    const banner = document.getElementById('winner-banner');
    game.reset();
    banner.classList.remove('show');
    ui.update();
    ui.resetUI()
});

ui.update();
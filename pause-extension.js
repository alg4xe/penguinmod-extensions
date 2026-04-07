(async function(Scratch) {
    'use strict';

    if (!Scratch.extensions.unsandboxed) {
        alert("⚠️ Active 'unsandboxed' pour utiliser cette extension !");
        return;
    }

    let paused = false;

    const vm = Scratch.vm;

    // 🔁 Toggle avec espace
    document.addEventListener("keydown", (e) => {
        if (e.code === "Space") {
            paused = !paused;
        }
    });

    // 💥 Hook du moteur (LE TRUC IMPORTANT)
    const originalStep = vm.runtime._step;

    vm.runtime._step = function(...args) {
        if (paused) return; // ⛔ stop tout
        return originalStep.apply(this, args);
    };

    class PauseExtension {
        getInfo() {
            return {
                id: 'pauseext',
                name: 'Real Pause',
                blocks: [
                    {
                        opcode: 'isPaused',
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: 'jeu en pause ?'
                    },
                    {
                        opcode: 'togglePause',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'toggle pause'
                    }
                ]
            };
        }

        isPaused() {
            return paused;
        }

        togglePause() {
            paused = !paused;
        }
    }

    Scratch.extensions.register(new PauseExtension());
})(Scratch);
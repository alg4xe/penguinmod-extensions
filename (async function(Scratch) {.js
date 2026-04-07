(async function(Scratch) {
    'use strict';

    if (!Scratch.extensions.unsandboxed) {
        alert("⚠️ Active 'unsandboxed' pour utiliser cette extension !");
        return;
    }

    let paused = false;

    const vm = Scratch.vm;
    const runtime = vm.runtime;

    // 🔁 Toggle avec espace
    document.addEventListener("keydown", (e) => {
        if (e.code === "Space") {
            paused = !paused;
            if (paused) stopAllSounds();
        }
    });

    // 🔊 Stop tous les sons
    function stopAllSounds() {
        try {
            runtime.audioEngine.stopAllSounds();
        } catch (e) {}
    }

    // 💥 Hook sécurisé (évite double hook)
    if (!runtime._stepThreads.__pauseHooked) {
        const originalStepThreads = runtime._stepThreads;

        runtime._stepThreads = function(...args) {
            if (paused) return;
            return originalStepThreads.apply(this, args);
        };

        runtime._stepThreads.__pauseHooked = true;
    }

    class PauseExtension {
        getInfo() {
            return {
                id: 'pauseext',
                name: 'Real Pause+',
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
                    },
                    {
                        opcode: 'setPause',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'mettre pause à [STATE]',
                        arguments: {
                            STATE: {
                                type: Scratch.ArgumentType.BOOLEAN,
                                defaultValue: true
                            }
                        }
                    }
                ]
            };
        }

        isPaused() {
            return paused;
        }

        togglePause() {
            paused = !paused;
            if (paused) stopAllSounds();
        }

        setPause(args) {
            paused = args.STATE;
            if (paused) stopAllSounds();
        }
    }

    Scratch.extensions.register(new PauseExtension());
})(Scratch);
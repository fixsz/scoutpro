
// ========================================
// HASH FUNCTION - MODULO METHOD
// ========================================

function hashFunction(key, tableSize) {

    return key % tableSize;

}


// ========================================
// LINKED LIST NODE
// ========================================

class HashNode {

    constructor(player) {

        this.player = player;
        this.next = null;

    }

}


// ========================================
// HASH TABLE
// ========================================

class PlayerHashTable {

    constructor(size = 17, method = "linear") {

        this.size = size;
        this.method = method;
        this.table = new Array(size).fill(null);

        this.count = 0;
        this.collisions = 0;

    }


    hash(key) {

        return hashFunction(key, this.size);

    }


    getLoadFactor() {

        return this.count / this.size;

    }


    // ====================================
    // CALCULATE PROBING INDEX
    // ====================================

    getProbeIndex(index, i) {

        if (this.method === "quadratic") {

            return (index + i * i) % this.size;

        }

        return (index + i) % this.size;

    }


    // ====================================
    // INSERT PLAYER
    // ====================================

    insert(player) {

        const steps = [];

        if (this.search(player.id).player) {

            return {
                success: false,
                steps: steps,
                message: "Player already exists."
            };

        }


        // Automatic resizing

        const limit =
            this.method === "quadratic"
                ? 0.5
                : 0.75;

        if (
            this.method !== "chaining" &&
            (this.count + 1) / this.size > limit
        ) {

            this.resize();

            steps.push({

                index: -1,
                type: "resize",

                message:
                    "Rehashing: table expanded to " +
                    this.size + " slots."

            });

        }


        const index = this.hash(player.id);

        steps.push({

            index: index,
            type: "calculate",

            message:
                player.id + " % " +
                this.size + " = " + index

        });


        // =================================
        // LINEAR AND QUADRATIC PROBING
        // =================================

        if (
            this.method === "linear" ||
            this.method === "quadratic"
        ) {

            for (let i = 0; i < this.size; i++) {

                const current =
                    this.getProbeIndex(index, i);

                let formula;

                if (this.method === "quadratic") {

                    formula =
                        "(" + index + " + " +
                        i + "^2) % " +
                        this.size + " = " + current;

                } else {

                    formula =
                        "(" + index + " + " +
                        i + ") % " +
                        this.size + " = " + current;

                }

                steps.push({

                    index: current,
                    type: "check",
                    message: formula

                });


                // Empty slot found

                if (this.table[current] === null) {

                    this.table[current] = player;

                    this.count++;

                    steps.push({

                        index: current,
                        type: "success",

                        message:
                            player.name +
                            " inserted at slot " +
                            current

                    });

                    return {

                        success: true,
                        index: current,
                        steps: steps

                    };

                }


                // Collision detected

                this.collisions++;

                steps.push({

                    index: current,
                    type: "collision",

                    message:
                        "Collision at slot " +
                        current +
                        ". Calculating next probe."

                });

            }

        }


        // =================================
        // SEPARATE CHAINING
        // =================================

        else {

            const newNode = new HashNode(player);

            if (this.table[index] === null) {

                this.table[index] = newNode;

            } else {

                this.collisions++;

                steps.push({

                    index: index,
                    type: "collision",

                    message:
                        "Collision detected at slot " +
                        index +
                        ". Adding to linked list."

                });

                let current = this.table[index];

                while (current.next !== null) {

                    current = current.next;

                }

                current.next = newNode;

            }

            this.count++;

            steps.push({

                index: index,
                type: "success",

                message:
                    player.name +
                    " inserted into chain at slot " +
                    index

            });

            return {

                success: true,
                index: index,
                steps: steps

            };

        }


        return {

            success: false,
            steps: steps,
            message: "No available slot found."

        };

    }


    // ====================================
    // SEARCH PLAYER
    // ====================================

    search(key) {

        const index = this.hash(key);

        const steps = [];

        let probes = 0;

        steps.push({

            index: index,
            type: "calculate",

            message:
                key + " % " +
                this.size + " = " + index

        });


        // LINEAR AND QUADRATIC SEARCH

        if (
            this.method === "linear" ||
            this.method === "quadratic"
        ) {

            for (let i = 0; i < this.size; i++) {

                const current =
                    this.getProbeIndex(index, i);

                probes++;

                steps.push({

                    index: current,
                    type: "check",

                    message:
                        "Probe " + probes +
                        ": checking slot " + current

                });

                if (this.table[current] === null) {

                    break;

                }

                if (this.table[current].id === key) {

                    steps.push({

                        index: current,
                        type: "success",

                        message:
                            "Player found at slot " +
                            current

                    });

                    return {

                        player: this.table[current],
                        index: current,
                        probes: probes,
                        steps: steps

                    };

                }

            }

        }


        // SEPARATE CHAINING SEARCH

        else {

            let current = this.table[index];

            while (current !== null) {

                probes++;

                steps.push({

                    index: index,
                    type: "check",

                    message:
                        "Checking " +
                        current.player.name

                });

                if (current.player.id === key) {

                    steps.push({

                        index: index,
                        type: "success",

                        message:
                            "Player found in linked list."

                    });

                    return {

                        player: current.player,
                        index: index,
                        probes: probes,
                        steps: steps

                    };

                }

                current = current.next;

            }

        }

        steps.push({

            index: -1,
            type: "error",
            message: "Player not found."

        });

        return {

            player: null,
            index: -1,
            probes: probes,
            steps: steps

        };

    }


    // ====================================
    // GET ALL STORED PLAYERS
    // ====================================

    getAllPlayers() {

        const result = [];

        for (let i = 0; i < this.size; i++) {

            if (this.method !== "chaining") {

                if (this.table[i] !== null) {

                    result.push(this.table[i]);

                }

            } else {

                let current = this.table[i];

                while (current !== null) {

                    result.push(current.player);

                    current = current.next;

                }

            }

        }

        return result;

    }


    // ====================================
    // CHECK PRIME NUMBER
    // ====================================

    isPrime(number) {

        if (number < 2) return false;

        for (
            let i = 2;
            i * i <= number;
            i++
        ) {

            if (number % i === 0) {

                return false;

            }

        }

        return true;

    }


    // ====================================
    // RESIZE AND REHASH
    // ====================================

    resize() {

        const oldPlayers = this.getAllPlayers();

        let newSize = this.size * 2 + 1;

        while (!this.isPrime(newSize)) {

            newSize++;

        }

        this.size = newSize;

        this.table =
            new Array(this.size).fill(null);

        this.count = 0;

        for (const player of oldPlayers) {

            this.insert(player);

        }

    }

}


// ========================================
// LINEAR SEARCH
// ========================================

function linearSearchPlayer(data, key) {

    let comparisons = 0;

    for (let i = 0; i < data.length; i++) {

        comparisons++;

        if (data[i].id === key) {

            return {

                player: data[i],
                comparisons: comparisons

            };

        }

    }

    return {

        player: null,
        comparisons: comparisons

    };

}

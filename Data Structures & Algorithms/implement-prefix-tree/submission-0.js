class PrefixTreeNode {
    constructor(char="", completesWord=false) {
        this.char = char;
        this.completesWord = completesWord;
        this.children = {};
    }

    isWord() {
        return this.completesWord;
    }
}

class PrefixTree {
    constructor() {
        // root is a dummy node
        this.root = new PrefixTreeNode();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word) {
        let node = this.root;
        for (let char of word) {
            // check if char is a child of node - create if not exists
            if (node.children[char] === undefined) {
                node.children[char] = new PrefixTreeNode(char);
            }

            // traverse onto the char's node
            node = node.children[char];
        }

        // final node, set the char as a word
        node.completesWord = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        let node = this.root;
        let i = 0;

        while (node && i < word.length) {
            node = node.children[word[i]];
            i++;
        }

        return node !== undefined && node.isWord();
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix) {
        let node = this.root;
        let i = 0;

        while (node && i < prefix.length) {
            node = node.children[prefix[i]];
            i++;
        }

        return node !== undefined;
    }
}

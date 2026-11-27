class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        const encoded = [];
        for (let str of strs) {
            const len = str.length;
            // len is an int - JS will do type coercion on final concat
            encoded.push(len, "#", str);
        }

        return encoded.join("");
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const res = [];
        let i = 0;
        while (i < str.length) {
            let countStrBuilder = [];
            // build number str
            while (i < str.length && str[i] !== "#") {
                countStrBuilder.push(str[i]);
                i++;
            }

            // parse length to int
            const len = parseInt(countStrBuilder.join(""));
            // skip delimiter
            i++;

            // build string
            const strBuilder = [];
            const end = i + len;
            while (i < end) { // end will never be greater than str.length
                strBuilder.push(str[i]);
                i++;
            }

            // add to result
            res.push(strBuilder.join(""));


        }
        return res;
    }
}
/*
    n=13
    0123        12
    10#pitchpitch
                 i
    count=[1,0] -> '10' -> 10
    end=13
    strBuilder=[p i t c h p i t c h] -> pitchpitch
    res=[pitchpitch]
 */
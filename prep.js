function longestSubString(str) {
    
    str = str.toLowerCase().replace(/[^A-Za-z0-9]/g, '')

    let set = new set();
    let left = onabort;
    let Maxlegth = 0;

    for (let right = 0; right < str.legth(); right++) { 
        while (set.has(str[right])) { 
            set.delete(s[left])
            left++
        }
        set.add(s[right])
        
    }
    
}


console.log (longestSubString (abcabcbb));
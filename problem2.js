function  onlyCharacter( str ) {
    if(typeof str !== "string"){
        return "Invalid"
    }
    let character = str.split(" ").join("").toUpperCase();
    return character;
} 
console.log(onlyCharacter("  h e llo wor   ld"))
function totalFine( fare ) {
    if(typeof fare !== "number" || fare <= 0){
        return "Invalid";
    }
    let fine = fare + fare * (20/100) + 30;
    return fine;
} 



function  onlyCharacter( str ) {
    if(typeof str !== "string"){
        return "Invalid";
    }
    let character = str.split(" ").join("").toUpperCase();
    return character;
} 



function  bestTeam( player1, player2 ){
    if(typeof player1 !== "object" || typeof player2 !== "object"){
        return "Invalid";
    }
    if(player1.foul + player1.cardY + player1.cardR < player2.foul + player2.cardY + player2.cardR){
        return player1.name;
    }
    else if(player1.foul + player1.cardY + player1.cardR === player2.foul + player2.cardY + player2.cardR){
        return 'Tie';
    }
}



function  isSame(arr1 , arr2 ) {
    if(Array.isArray(arr1) == false || Array.isArray(arr2) == false){
        return "Invalid";
    }
    for(let i= 0; i<arr1.length; i++){
        if(arr1[i] !== arr2[i]){
        return false;
        }
    }
    if(arr1.length === arr2.length){
        return true;
    }
    else{
        return false;
    }  
}


function  resultReport( marks ) {
    if(!Array.isArray(marks)){
        return "Invalid"
    }
    if(marks.length === 0){
        return { finalScore: 0 , pass: 0, fail: 0 };
    }
    let total = 0;
    let passMark = 0;
    let failMark = 0;
    for(let i=0; i<marks.length; i++){
        let score = marks[i];
        total = total + score;
        if(score >= 40){
            passMark++
        }
        else{
            failMark++
        }
    }
    let avg = Math.round(total / marks.length);
    return {finalScore:avg, pass:passMark, fail:failMark};
}
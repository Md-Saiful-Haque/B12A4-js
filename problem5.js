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
console.log(resultReport({ name: "Brazil", foul: 5, cardY: 1, cardR: 0 }))
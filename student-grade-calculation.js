// Find the grade by putting the student's marks in the object

const marks ={
    //all subject marks
    ban:88,
    eng:80,
    math:85,
    phy:86,
    che:93,
    bio:55,
    ss:45
    
}

//variable declear
let  total =0;
let grade =0;
let count=0;
//all subject marks average
for(let key in marks){
    total = total +marks[key];
    count ++;
}

//
grade = (total/count);
 console.log(`
Your Total Mark: ${total}
Total Subject; ${count}
Your Average Marks: ${grade.toFixed(2)}`
);
//Grade pint 

if(grade>=80){
    console.log("Your Grade:A+");
}
else if(grade>=70){
    console.log("Your Grade:A");
}
else if(grade>=60){
    console.log("Your Grade:A-");
}
else if(grade>=50){
    console.log('Your Grade:B');
}
else if(grade>=40){
    console.log("Your Grade:C");
}
else if(grade>=33){
    console.log("Your Grade:D");
}
else{
    console.log("Your Grade:Fail");
}
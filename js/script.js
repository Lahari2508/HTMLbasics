let name = "Lahari";
const age = "18";
document.getElementById("studentName").textContent =
"Name:"+name;
document.getElementById("studentAge").textContent =
"Age:" + age;
document.getElementById("result").innerHTML =
"Name:"+name +"<br>Age:"+age;
document.write("Name:"+name+"<br>");
document.write("Age:"+age+"<br>");

function greet(){
    alert("Hi guys");
}

//greet();

 let s_name="Hari";
 let c1="94";
 let c2="97";
 let c3="99";
//function declaration
 function Total(a,b,c){
    return a+b+c;
 }
 //function calling
  let sum = Total(c1,c2,c3);
  document.write("Total value is:"+sum+"<br>");
 

function Average(a,b,c){
    return a+b+c/3;
}

let avg = Average(c1,c2,c3);
document.write("Total value is:"+avg+"<br>");
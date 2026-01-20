//let reg=document.querySelector('#reg');
//reg.addEventListener(click,show);
function show(){
      let name=document.querySelector('#name').value;
let email=document.querySelector('#email').value;
let mobile=document.querySelector('#mobile').value;
let pass=document.querySelector('#pass').value;
let cpass=document.querySelector('#cpass').value;
//console.log(name,mobile,pass,cpass)
//console.log(email)
if(name===""){
    document.querySelector('#error_name').innerHTML="please enter your name";
    document.querySelector('#error_name').Style.color="red";
    document.querySelector('#error_name').style.fontweight="700";
    document.getElementById('name').style.border="2px solid red";
    document.getElementById('name').style.outline="red";

    return false;
}

else if(email===""){
document.querySelector('#error_email').innerHTML="please enter your email";
    document.querySelector('#error_email').Style.color="red";
    document.querySelector('#error_email').style.fontweight="700";
    document.getElementById('email').style.border="2px solid red";
    document.getElementById('email').style.outline="red";

    return false;
}
else if (!email.includes('@gmail.com')||email.includes('@yahoo.com')||email.includes('@outlook.com')){
    document.querySelector('#error_email').innerHTML="please enter your email";
    document.querySelector('#error_email').Style.color="red";
    document.querySelector('#error_email').style.fontweight="700";
    document.getElementById('email').style.border="2px solid red";
    document.getElementById('email').style.outline="red";
    return false;
}
}
function hidevalidation(arg){
    if(arg==="nm"){
        document.querySelector('#name').style.border="2px solid black";
        document.querySelector('#name').style.outline=" black";
        document.querySelector('#error_name').innerHTML="";
        document.querySelector('#error_name').style.color="black";
        return false;
    }
}

if(arg==="em"){
    document.querySelector('#email').style.border="2px solid black";
    document.querySelector('#email').style.outline=" black";
    document.querySelector('#error_email').innerHTML="";
    document.querySelector('#error_email').style.color="black";
    return false;
}






var v1=89;
var str=" this is java script class";
document.write(typeof(v1))
document.write(v1)
document.write("<hr>")
document.write(typeof(str))
document.write(str)
console.log("external javascript")
document.write("<br><h1>i am a document use as a model</h1>")

//DIFFERENCE BETWEEN (VAR,LET,CONST);
//var a=90;
//var a="represent";
//console.log(a)
//let as=93;
//as="represent";
//console.log(as)
//const as=90;
//as="represent";
//console.log(as)

 let v=window.confirm();
if(v){
    window.alert(typeof(v));//browser object modal
}
else{
    window.alert("you cannot click");//browser object modal
}

//DATA TYPE (PRIMITIVE DATATYPE) 
//{NUMBER, BIGINT, STRING, BOOLEAN, NULL, UNDEFINED, SYMBOL};
//(OBJECT)
//{ARRAY, CLASS, FUNCTION};
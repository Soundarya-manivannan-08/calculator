let input=document.querySelector("input")

function val(num){
  if (input.value==="0") {
    input.value=num
  } else {
    input.value+=num
  }
 
}
function clr(){
    input.value='0'
}
function del(){
    input.value=input.value.slice(0,input.value.length-1)
}
function equal(){
    input.value=eval(input.value)
}
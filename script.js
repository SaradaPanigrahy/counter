let count=0;
const countspan=document.getElementById("count");
const errorMsg=document.getElementById("error");
const clearbtn=document.getElementById("clear");
document.getElementById("increment").addEventListener("click",()=>{
    count++;
    updateUI();
});
document.getElementById("decrement").addEventListener("click",()=>{
    if(count>0) {
        count--;
        updateUI();
    }else errorMsg.style.display="block";
});
document.getElementById("clear").addEventListener("click",()=>{
    count=0;
    updateUI();
});
function updateUI(){
    countspan.innerHTML=count;
    errorMsg.style.display="none";
    clearbtn.style.display=count>1?"inline-block":"none";
}

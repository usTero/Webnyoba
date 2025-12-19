
const textbox = document.getElementById("textbox");
const tofar = document.getElementById("tofarenheit");
const tocel = document.getElementById("tocelcius");
const res = document.getElementById("hasil");
let temp;

function konversi(){
    if(tofar.checked){
        temp = Number(textbox.value);
        temp = (temp*(5/9)) + 32;
        res.textContent = temp.toFixed(1) + "°F";
    }
    else if(tocel.checked){
        temp = Number(textbox.value);
        temp = (temp - 32) * (9/5);
        res.textContent = temp.toFixed(1) + "°C";
    }
    else{
        res.textContent = "Pilih Jenis Konversi";
    }
}

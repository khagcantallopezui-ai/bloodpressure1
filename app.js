function checkBP(){
    let patient=document.getElementById("patient").value;
    let doctor=document.getElementById("doctor").value;
    let value=document.getElementById("value").value;
    
    if(value>5) {
    document.getElementById("result").innerHTML="Patient: " + patient + "<br>Doctor: " + doctor + "<br>Stage: High Blood Pressure";
}else{
    document.getElementById("result").innerHTML="Patient: " + patient + "<br>Doctor: " + doctor + "<br>Stage: Normal Blood Pressure";
}
}
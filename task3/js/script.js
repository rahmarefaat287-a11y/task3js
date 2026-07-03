function vaildate(){
    
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var Confirm = document.getElementById("Confirm").value;
    var result = document.getElementById("result");

    result.setAttribute("class","alert alert-danger text-center p-1");

    if(user==" " && email==" " && pass==" " && Confirm==" "){
        result.innerHTML = "Enter data n form";
        return false;
    }else if(user.length <5 || user.length>15){
        result.innerHTML = "Enter 5-15 caracter in username";
        return false;
    }else if(email.indexOf("@",3)==-1 ||email.indexOf(".com")==-1){
        result.innerHTML ="Enter vailed Email";
        return false;
    }else if(pass.length<8){
        result.innerHTML ="Enter 8 caracter in password";
        return false;
    }else if(pass!=Confirm){
        result.innerHTML ="Matched password";
        return false;
    }
}



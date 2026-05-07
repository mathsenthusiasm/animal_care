function showMessage(){

    alert(
        "Thank you for supporting animal care awareness ❤️"
    );
}

function submitHelp(){

    let animal =
    document.getElementById("animalType").value;

    let location =
    document.getElementById("location").value;

    let problem =
    document.getElementById("problem").value;

    if(
        animal === "" ||
        location === "" ||
        problem === ""
    ){
        alert("Please fill all details");
        return;
    }

    document.getElementById("output").innerHTML =

    "✅ Help request submitted successfully for "
    + animal +
    " at " +
    location;
}
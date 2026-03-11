function validateForm(){
    let costumer = document.forms["checkout-form"]["user"].value;
    document.forms["checkout-form"]["user"].value = costumer.trim();
    if (costumer.trim() === "") {
        alert("Name is required");
        return false;
    }

    return true;
}
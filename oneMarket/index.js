function calculateTotal() {
    // Get values from input fields
    const endNum = parseFloat(document.getElementById("end").value);
    const startNum = parseFloat(document.getElementById("star").value);
    const tarif = parseFloat(document.getElementById("tarif").value);
    
    // Validate inputs
    if (isNaN(endNum) || isNaN(startNum) || isNaN(tarif)) {
        document.getElementById("calculated").innerHTML = "Please enter valid numbers";
        return;
    }
    
    // Calculate total
    const numTickets = endNum - startNum;
    const total = numTickets * tarif;
    
    // Display result
    document.getElementById("calculated").innerHTML = `Total: ${total.toFixed(2)} Birr`;
    document.getElementById("people").innerHTML=`Namoota ${numTickets} feeteta`
    
    console.log(`Tickets: ${numTickets}, Tarif: ${tarif}, Total: ${total}`);
}
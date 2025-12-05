function showMessage() {
    const msg = document.getElementById("message");
    const text = "Hope you like my skills!";
    msg.textContent = "";

    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            msg.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 60); 
        }
    }

    typeWriter();
}
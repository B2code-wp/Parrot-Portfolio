document.getElementById("submitButton").addEventListener("click", function() {
          // Get form values
    const name = document.getElementById("name").value.trim();    // .vaule store user input 
    const surname = document.getElementById("surname").value.trim();   //trim removes the white space 
    const email = document.getElementById("email").value.trim();

       console.log(name, surname, email);

               // confirmation of the user information if not written correctly
               // ! logical not operator
    if (!name || !surname || !email) {
        alert("Please fill in all fields of the");
        return;
    } // this OR || operator checks if the to true
    // the !-name checks if the surname variable is filled in , if no the value is storte the code will be null/undefined displaying the alert
    // the return function stops the form from being send if their user information missing

                 //Store user Portfolio inside of the localStorage
    localStorage.setItem("userDetails", JSON.stringify({ name, surname, email }));

            // After submitting the form , your will be taken to the main Webpage
    //alert(`Welcome to the Jungle, ${name}!`);  // concartenation will give a alert alert ,with the name using the one the user had entered 
         
    //console.log(name)

   window.location.href = "Portfolio.html";        
    // It's to load "main.html" with the main Web page URL after submitting

});


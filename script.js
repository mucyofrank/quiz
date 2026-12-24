console.log("connected");
const history = document.getElementById("terminal-history")
function activatePrompt(currentInput){
currentInput.addEventListener ("keydown",function(event){
    if (event.key == "Enter"){
        event.preventDefault();
        const command = currentInput.value.trim();
        const output = document.createElement("div")
         if (command == "start"){
            output.textContent = "the real work can now start";
         }
         else{
            output.textContent = "you have to type start";
         }
        history.append(output)
        currentInput.disabled = true;
        const newEntry = document.createElement("form")
       newEntry.classList.add("terminal-form")
       newEntry.innerHTML = `
       <label for="real-input">user@web:~$</label>
       <input class="real-input" type="text">
       `;
       history.append(newEntry);
       
      

        const nextInput = newEntry.querySelector(".real-input");
        nextInput.focus()
        const textArea = document.querySelector(".text-area")
        textArea.scrollTop = textArea.scrollHeight;
        activatePrompt(nextInput);


    }
})};
 activatePrompt(document.querySelector(".real-input"));
 
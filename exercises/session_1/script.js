/* 
    Session 1
    Example and exercises

    WDCC JavaScript Workshop | Created by Tyne Crow
*/

/* Get required element references */
const exampleButton = document.getElementById("run-example");
const exerciseButton = document.getElementById("run-exercise");

/* Add required click event listeners */
exampleButton.addEventListener("click", runExample);
exerciseButton.addEventListener("click", runExercise);

/* runExample function: all code inside of the curly braces will run when 'Run example' button is clicked*/
function runExample() {
    console.log("Running example...");

    /* Get required element references */
    const firstNameInput = document.getElementById("first-name");
    const lastNameInput = document.getElementById("last-name");
    const titleInput = document.getElementById("title");
    const ageInput = document.getElementById("age");

    const displayExample = document.getElementById("display-example");

    /* Get values of inputs */
    const firstName = firstNameInput.value;
    const lastName = lastNameInput.value;
    const title = titleInput.value;
    const age = ageInput.value;

    /* Calculate age in dog years */
    const dogYears = parseFloat(age) * 7;

    /* Generate welcome message */
    const welcomeMessage = `Welcome ${title} ${firstName} ${lastName}; you are ${dogYears} years old in dog years.`;

    displayExample.innerText = welcomeMessage;

}

/* runExample function: all code inside of the curly braces will run when 'Run exercise' button is clicked*/
function runExercise() {
    console.log("Running exercise...");
    /* WRITE YOUR CODE FOR THE EXERCISE HERE: */
    const favoriteColor = document.getElementById("favourite-colour");
    const favoriteAnimal = document.getElementById("favourite-animal");
    const favoriteAdjective = document.getElementById("favourite-adjective");

    const displayExcercise = document.getElementById("display-exercise");

    const message = `The ${favoriteAdjective.value} ${favoriteColor.value} ${favoriteAnimal.value}`;

    displayExcercise.innerText = message;


}
/* Do NOT write code for the exercise outside of the curly braces */
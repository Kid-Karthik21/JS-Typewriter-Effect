const containerE1 = document.querySelector(".container");
const careers = ["JAVA DEVELOPER", "CRICKETER", "FRONTEND"];
let careerIndex = 0;
let characterIndex = 0;
let isDeleting = false;

updateText();

function updateText() {
    const currentCareer = careers[careerIndex];
    
    // Adjust text depending on typing or deleting
    let text = currentCareer.slice(0, characterIndex);
    containerE1.innerHTML = `<h1>I am ${currentCareer[0] === "I" ? "an" : "a"} ${text}</h1>`;

    if (!isDeleting) {
        characterIndex++;
        if (characterIndex === currentCareer.length) {
            // Pause at full word before deleting
            isDeleting = true;
            setTimeout(updateText, 1000);
            return;
        }
    } else {
        characterIndex--;
        if (characterIndex === 0) {
            // Move to next career
            isDeleting = false;
            careerIndex++;
            if (careerIndex === careers.length) {
                careerIndex = 0;
            }
        }
    }

    // Speed control
    const speed = isDeleting ? 100 : 200;
    setTimeout(updateText, speed);
}
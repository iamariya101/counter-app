let count = 0;

const countDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decereaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

increaseBtn.addEventListener("click", function ( ) {
    count += 2;
    updateCount( );
});
decereaseBtn.addEventListener("click", function ( ) {
    if (count > 0)
    count -= 2;
    updateCount( );
});
resetBtn.addEventListener("click", function ( ) {
    count = 0;
    updateCount( );
});
function updateCount( ) {
    countDisplay.style.transform = "scale(1.1)";

    setTimeout(() => {
        countDisplay.style.transform = "scale(1)";
    }, 100);
    countDisplay.textContent = count;

    if (count === 0) {
        decereaseBtn.disabled = true;
    }   else {
        decereaseBtn.disabled = false;
}
    
    if (count > 0) {
        countDisplay.style.color = "#22c55e";
    }   else if (count < 0)    {
        countDisplay.style.color = "#ef4444";
    }   else    {
        countDisplay.style.color = "#111827";
    }
}

document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowUp") {
        count += 2;
        updateCount( );
    }
if (event.key === "ArrowDown") {
    if (count > 0) {
        count -= 2;
        updateCount( );
    }
}
})

const darkModeBtn = document.getElementById("dark-mode-Btn");

darkModeBtn.addEventListener("click", function ( ) {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        darkModeBtn.textContent = "Light Mode";
    }   else {
        darkModeBtn.textContent = "Dark Mode";
    }
});
updateCount( );
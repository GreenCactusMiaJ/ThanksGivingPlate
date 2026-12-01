// =====================================================
//  Thanksgiving Plate Builder — STARTER
//  Fill in every TODO. Open index.html in your browser
//  and check the Console (F12) for errors as you go!
// =====================================================

// ----- PART 3: VARIABLES -----
// TODO 3a: Create a variable named fullness that starts at 0.
//          Use let, because it will change.
let fullness = 0;

// TODO 3b: Create a variable named itemsEaten that starts at 0.
let itemsEaten = 0;

// TODO 3c: Create a variable named maxFullness set to 100.
//          Should this be let or const? Why?
const maxFullness = 100;

// These grab HTML elements so we can change them (done for you)
const plate = document.getElementById("plate");
const meterFill = document.getElementById("meter-fill");
const fullnessText = document.getElementById("fullness-text");
const message = document.getElementById("message");


// ----- Helper: add a food to the plate (done for you) -----
function addFood(emoji, points) {
  fullness = fullness + points;
  itemsEaten = itemsEaten + 1;
  plate.textContent = plate.textContent + emoji;
  updateStatus();
}


// ----- PART 4: CONDITIONS -----
function updateStatus() {
  // Keep the meter bar from going past 100%
  let barWidth = fullness;
  // TODO 4a: If barWidth is greater than maxFullness,
  //          set barWidth equal to maxFullness.
  if (barWidth > maxFullness) {
    barWidth = maxFullness;
  }

  meterFill.style.width = barWidth + "%";
  fullnessText.textContent = fullness + " / " + maxFullness;

  // TODO 4b: Write an if / else if / else chain:

  if (fullness === 0) {
    message.textContent = "Your plate is empty. Grab some food!";
  } else if (fullness < 40) {
    message.textContent = "😋 Still hungry! Keep going.";
    meterFill.style.backgroundColor = "#6a994e";
  } else if (fullness < 80) {
    message.textContent = "😌 That's a perfect plate.";
    meterFill.style.backgroundColor = "#f2b04a";
  } else if (fullness <= 100) {
    message.textContent = "😮‍💨 Time to loosen the belt...";
    meterFill.style.backgroundColor = "#d1495b";
  } else {
    message.textContent = "💤 FOOD COMA! Wash your plate to recover."
    document.body.classList.add("food-coma");
  }
  //
  //   fullness is 0          -> "Your plate is empty. Grab some food!"
  //   fullness less than 40  -> "😋 Still hungry! Keep going."      (bar color "#6a994e")
  //   fullness less than 80  -> "😌 That's a perfect plate."        (bar color "#f2b04a")
  //   fullness up to 100     -> "😮‍💨 Time to loosen the belt..."   (bar color "#d1495b")
  //   otherwise              -> "💤 FOOD COMA! Wash your plate to recover."
  //                             AND add the class "food-coma" to document.body
  //
  // Hints:
  //   message.textContent = "...";
  //   meterFill.style.backgroundColor = "...";
  //   document.body.classList.add("food-coma");

}


// ----- PART 5: EVENT LISTENERS -----
// Here is one done for you. Study it!
document.getElementById("turkey-btn").addEventListener("click", function () {
  addFood("🍗", 25);
});
document.getElementById("potato-btn").addEventListener("click", function () {
  addFood("Mashed Potatos!", 15);
});

document.getElementById("stuffing-btn").addEventListener("click", function () {
  addFood("Stuffing!", 20);
});

document.getElementById("cranberry-btn").addEventListener("click", function () {
  addFood("Cranberry Sauce!", 5);
});

document.getElementById("beans-btn").addEventListener("click", function () {
  addFood("Beans!", 5);
});

document.getElementById("pie-btn").addEventListener("click", function () {
  addFood("Pumpkin Pie!!", 30);
});

// TODO 5a: Add click listeners for potato-btn (🥔, 15),
//          stuffing-btn (🍞, 20), cranberry-btn (🍒, 5)
//          and beans-btn (🥦, 5).


// TODO 5b: Add a click listener for pie-btn (🥧, 30).
//          Twist: if itemsEaten is 0 BEFORE the pie is added,
//          show the message "🥧 Dessert first? Bold move. Respect."
//          (Careful: addFood() changes the message too. Which should run first?)


// TODO 5c: Add a click listener for reset-btn that:
//          - sets fullness and itemsEaten back to 0
//          - empties the plate (plate.textContent = "")
//          - removes the "food-coma" class from document.body
//          - calls updateStatus()

document.getElementById("reset-btn").addEventListener("click", function () {
  fullness = 0;
  itemsEaten = 0;
  plate.textContent = "";
  document.body.classList.remove("food-coma");
  updateStatus();
});

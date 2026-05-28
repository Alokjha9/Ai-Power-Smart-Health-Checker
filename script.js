function generatePlan() {

  let age = document.getElementById("age").value;
  let gender = document.getElementById("gender").value;
  let height = document.getElementById("height").value;
  let weight = document.getElementById("weight").value;
  let goal = document.getElementById("goal").value;

  if(age === "" || gender === "" || height === "" || weight === "" || goal === "") {
    alert("Please fill all fields");
    return;
  }

  let heightInMeter = height / 100;

  let bmi = (weight / (heightInMeter * heightInMeter)).toFixed(1);

  let bmiStatus = "";

  if(bmi < 18.5) {
    bmiStatus = "Underweight";
  }
  else if(bmi >= 18.5 && bmi <= 24.9) {
    bmiStatus = "Normal";
  }
  else if(bmi >= 25 && bmi <= 29.9) {
    bmiStatus = "Overweight";
  }
  else {
    bmiStatus = "Obese";
  }

  document.getElementById("bmi").innerHTML =
    `${bmi} (${bmiStatus})`;

  let calories;

  if(gender === "male") {
    calories = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    calories = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  calories = Math.round(calories);

  if(goal === "weightloss") {
    calories -= 300;
  }
  else if(goal === "musclegain") {
    calories += 300;
  }

  document.getElementById("calories").innerHTML =
    `${calories} kcal/day`;

  let water = (weight * 0.033).toFixed(1);

  document.getElementById("water").innerHTML =
    `${water} Liters/day`;

  let workout = "";
  let diet = "";

  if(goal === "weightloss") {

    workout = `
    • 30 min Running<br>
    • HIIT Workout<br>
    • Cycling<br>
    • Fat Burning Exercises
    `;

    diet = `
    • High Protein Diet<br>
    • Green Vegetables<br>
    • Oats & Fruits<br>
    • Avoid Sugar & Junk Food
    `;
  }

  else if(goal === "musclegain") {

    workout = `
    • Strength Training<br>
    • Push Pull Legs Split<br>
    • Compound Exercises<br>
    • Progressive Overload
    `;

    diet = `
    • High Protein Meals<br>
    • Eggs & Chicken<br>
    • Peanut Butter<br>
    • Healthy Carbs
    `;
  }

  else {

    workout = `
    • Yoga<br>
    • Walking<br>
    • Cardio Exercises<br>
    • Stretching
    `;

    diet = `
    • Balanced Diet<br>
    • Fruits & Vegetables<br>
    • Hydration<br>
    • Healthy Lifestyle
    `;
  }

  document.getElementById("workout").innerHTML = workout;

  document.getElementById("diet").innerHTML = diet;
}

const form = document.getElementById("workout-form");
const list = document.getElementById("workouts");

form.addEventListener("submit", e => {
  e.preventDefault();

  const workout = {
    exercise: exercise.value,
    sets: sets.value,
    reps: reps.value,
    weight: weight.value,
    date: new Date().toLocaleDateString()
  };

  addWorkout(workout);
  form.reset();
  setTimeout(loadWorkouts, 100);
});

function loadWorkouts() {
  getAllWorkouts(workouts => {
    list.innerHTML = "";
    workouts.reverse().forEach(w => {
      const div = document.createElement("div");
      div.className = "workout";
      div.innerHTML = `
        <strong>${w.exercise}</strong><br/>
        ${w.sets} sets × ${w.reps} reps @ ${w.weight || 0}kg<br/>
        <small>${w.date}</small>
        <button onclick="remove(${w.id})">Delete</button>
      `;
      list.appendChild(div);
    });
  });
}

function remove(id) {
  deleteWorkout(id);
  setTimeout(loadWorkouts, 100);
}

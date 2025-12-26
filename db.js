let db;

const request = indexedDB.open("WorkoutDB", 1);

request.onupgradeneeded = e => {
  db = e.target.result;
  db.createObjectStore("workouts", { keyPath: "id", autoIncrement: true });
};

request.onsuccess = e => {
  db = e.target.result;
  loadWorkouts();
};

function addWorkout(workout) {
  const tx = db.transaction("workouts", "readwrite");
  tx.objectStore("workouts").add(workout);
}

function getAllWorkouts(callback) {
  const tx = db.transaction("workouts", "readonly");
  const req = tx.objectStore("workouts").getAll();
  req.onsuccess = () => callback(req.result);
}

function deleteWorkout(id) {
  const tx = db.transaction("workouts", "readwrite");
  tx.objectStore("workouts").delete(id);
}

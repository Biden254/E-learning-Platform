// Sample course data
const courses = [
  {
    id: 1,
    title: "Introduction to Python",
    description: "Learn the basics of Python programming.",
    lessons: ["Variables", "Loops", "Functions"],
    completed: false
  },
  {
    id: 2,
    title: "Web Development with HTML & CSS",
    description: "Build responsive websites using HTML and CSS.",
    lessons: ["HTML Basics", "Styling with CSS", "Flexbox & Grid"],
    completed: false
  },
  {
    id: 3,
    title: "JavaScript for Beginners",
    description: "Get started with JavaScript and DOM manipulation.",
    lessons: ["Syntax", "DOM", "Events"],
    completed: false
  }
];

// --- HOME PAGE LOGIC ---
if (document.title === "Mini E-Learning Platform") {
  const courseList = document.getElementById("course-list");
  
  courses.forEach(course => {
    const card = document.createElement("div");
    card.className = "course-card";
    card.innerHTML = `
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <button onclick="viewCourse(${course.id})">View Course</button>
    `;
    courseList.appendChild(card);
  });
}

function viewCourse(id) {
  localStorage.setItem("selectedCourse", id);
  window.location.href = "course.html";
}

// --- COURSE DETAIL PAGE LOGIC ---
if (document.title === "Course Details") {
  const courseDetail = document.getElementById("course-detail");
  const courseId = localStorage.getItem("selectedCourse");
  const course = courses.find(c => c.id == courseId);

  if (course) {
    courseDetail.innerHTML = `
      <div class="course-card">
        <h2>${course.title}</h2>
        <p>${course.description}</p>
        <h4>Lessons:</h4>
        <ul>${course.lessons.map(l => `<li>${l}</li>`).join("")}</ul>
        <button onclick="markCompleted(${course.id})">
          ${course.completed ? "Completed ✅" : "Mark as Completed"}
        </button>
        <br><br>
        <button onclick="goHome()">Back to Courses</button>
      </div>
    `;
  }
}

function markCompleted(id) {
  const course = courses.find(c => c.id === id);
  if (course) {
    course.completed = true;
    alert(`${course.title} marked as completed!`);
    window.location.reload();
  }
}

function goHome() {
  window.location.href = "index.html";
}

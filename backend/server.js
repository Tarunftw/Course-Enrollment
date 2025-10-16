const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data storage (for demo without MongoDB)
const courses = [
  {
    id: "course01",
    title: "Cyber Security",
    instructor: "Virat Kohli",
    duration: "6 weeks",
  },
  {
    id: "course02",
    title: "Web Development",
    instructor: "Rohit Sharma",
    duration: "8 weeks",
  },
  {
    id: "course03",
    title: "Data Science",
    instructor: "MS Dhoni",
    duration: "10 weeks",
  },
  {
    id: "course04",
    title: "Mobile App Development",
    instructor: "Jasprit Bumrah",
    duration: "7 weeks",
  },
];

const enrollments = [];

// API Routes

// GET /api/courses - Get all available courses
app.get("/api/courses", (req, res) => {
  try {
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch courses" });
  }
});

// POST /api/enroll - Enroll a user in a course
app.post("/api/enroll", (req, res) => {
  try {
    const { userId, courseId } = req.body;

    if (!userId || !courseId) {
      return res
        .status(400)
        .json({ error: "userId and courseId are required" });
    }

    // Check if already enrolled
    const existingEnrollment = enrollments.find(
      (e) => e.userId === userId && e.courseId === courseId
    );
    if (existingEnrollment) {
      return res.status(400).json({ error: "Already enrolled in this course" });
    }

    // Check if course exists
    const course = courses.find((c) => c.id === courseId);
    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    const enrollment = {
      userId,
      courseId,
      enrolledAt: new Date(),
    };
    enrollments.push(enrollment);

    res.status(201).json({ message: "Successfully enrolled", enrollment });
  } catch (error) {
    res.status(500).json({ error: "Failed to enroll in course" });
  }
});

// GET /api/my-courses - Fetch enrolled courses by user
app.get("/api/my-courses", (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    const userEnrollments = enrollments.filter((e) => e.userId === userId);
    const courseIds = userEnrollments.map((enrollment) => enrollment.courseId);
    const userCourses = courses.filter((course) =>
      courseIds.includes(course.id)
    );

    // Combine course data with enrollment data
    const enrolledCourses = userCourses.map((course) => {
      const enrollment = userEnrollments.find((e) => e.courseId === course.id);
      return {
        ...course,
        enrolledAt: enrollment.enrolledAt,
      };
    });

    res.json({
      courses: enrolledCourses,
      totalEnrolled: enrolledCourses.length,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch enrolled courses" });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "Server is running" });
});

// Serve frontend build if it exists (production mode)
const path = require("path");
const fs = require("fs");
const buildPath = path.join(__dirname, "..", "frontend", "build");
if (fs.existsSync(buildPath)) {
  app.use(express.static(buildPath));

  // All other non-API routes should serve the SPA index.html
  app.get("*", (req, res) => {
    if (req.path.startsWith("/api"))
      return res.status(404).json({ error: "API route not found" });
    res.sendFile(path.join(buildPath, "index.html"));
  });
}

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log("Sample courses loaded into memory");
});

module.exports = app;

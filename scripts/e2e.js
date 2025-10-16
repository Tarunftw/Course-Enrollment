const http = require("http");

function httpRequest(options, body = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => resolve({ statusCode: res.statusCode, body: data }));
    });
    req.on("error", (err) => reject(err));
    if (body) {
      req.write(body);
    }
    req.end();
  });
}

(async () => {
  try {
    console.log(
      "Checking frontend at http://127.0.0.1:3000 and http://[::1]:3000 ..."
    );
    try {
      const frontend = await httpRequest({
        host: "127.0.0.1",
        port: 3000,
        path: "/",
        method: "GET",
      });
      console.log("Frontend (127.0.0.1) status:", frontend.statusCode);
    } catch (err) {
      console.log("Frontend (127.0.0.1) error:", err.message || err);
    }
    try {
      const frontend6 = await httpRequest({
        host: "::1",
        port: 3000,
        path: "/",
        method: "GET",
      });
      console.log("Frontend (::1) status:", frontend6.statusCode);
    } catch (err) {
      console.log("Frontend (::1) error:", err.message || err);
    }

    console.log(
      "\nChecking backend health at http://localhost:5000/api/health ..."
    );
    const health = await httpRequest({
      host: "localhost",
      port: 5000,
      path: "/api/health",
      method: "GET",
    });
    console.log("Health status:", health.statusCode, "body:", health.body);

    console.log(
      "\nFetching courses from http://localhost:5000/api/courses ..."
    );
    const courses = await httpRequest({
      host: "localhost",
      port: 5000,
      path: "/api/courses",
      method: "GET",
    });
    console.log("Courses status:", courses.statusCode, "body:", courses.body);

    console.log("\nPosting enrollment to http://localhost:5000/api/enroll ...");
    const enrollBody = JSON.stringify({
      userId: "user123",
      courseId: "course01",
    });
    const enroll = await httpRequest(
      {
        host: "localhost",
        port: 5000,
        path: "/api/enroll",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(enrollBody),
        },
      },
      enrollBody
    );
    console.log("Enroll status:", enroll.statusCode, "body:", enroll.body);

    console.log(
      "\nFetching my courses from http://localhost:5000/api/my-courses?userId=user123 ..."
    );
    const mycourses = await httpRequest({
      host: "localhost",
      port: 5000,
      path: "/api/my-courses?userId=user123",
      method: "GET",
    });
    console.log(
      "My courses status:",
      mycourses.statusCode,
      "body:",
      mycourses.body
    );

    console.log("\nE2E script finished.");
  } catch (err) {
    console.error("E2E script error:", err.message || err);
    process.exit(2);
  }
})();

import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StudentDashboard = ({ userId }) => {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [totalEnrolled, setTotalEnrolled] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEnrolledCourses();
  }, [userId]);

  const fetchEnrolledCourses = async () => {
    try {
      const response = await axios.get(`/api/my-courses?userId=${userId}`);
      setEnrolledCourses(response.data.courses);
      setTotalEnrolled(response.data.totalEnrolled);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching enrolled courses:', error);
      setError('Failed to load your courses');
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return <div className="loading">Loading your courses...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="student-dashboard">
      <div className="dashboard-header">
        <h2>My Learning Dashboard</h2>
        <div className="stats">
          <div className="stat-card">
            <h3>{totalEnrolled}</h3>
            <p>Total Courses Enrolled</p>
          </div>
        </div>
      </div>

      {enrolledCourses.length === 0 ? (
        <div className="empty-state">
          <h3>No courses enrolled yet</h3>
          <p>Visit the course catalog to enroll in your first course!</p>
        </div>
      ) : (
        <div className="enrolled-courses">
          <h3>Your Enrolled Courses</h3>
          <div className="courses-list">
            {enrolledCourses.map((course) => (
              <div key={course.id} className="enrolled-course-card">
                <div className="course-info">
                  <h4>{course.title}</h4>
                  <p><strong>Instructor:</strong> {course.instructor}</p>
                  <p><strong>Duration:</strong> {course.duration}</p>
                  <p><strong>Enrolled on:</strong> {formatDate(course.enrolledAt)}</p>
                </div>
                <div className="course-actions">
                  <button className="continue-btn">Continue Learning</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
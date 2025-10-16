import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CourseCatalog = ({ userId }) => {
  const [courses, setCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchCourses();
    fetchEnrolledCourses();
  }, [userId]);

  const fetchCourses = async () => {
    try {
      const response = await axios.get('/api/courses');
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
      setMessage('Failed to load courses');
    }
  };

  const fetchEnrolledCourses = async () => {
    try {
      const response = await axios.get(`/api/my-courses?userId=${userId}`);
      setEnrolledCourses(response.data.courses.map(course => course.id));
      setLoading(false);
    } catch (error) {
      console.error('Error fetching enrolled courses:', error);
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId) => {
    setEnrolling(courseId);
    setMessage('');
    
    try {
      await axios.post('/api/enroll', {
        userId: userId,
        courseId: courseId
      });
      
      setMessage('Successfully enrolled in course!');
      setEnrolledCourses([...enrolledCourses, courseId]);
      
      // Clear message after 3 seconds
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to enroll in course';
      setMessage(errorMessage);
      setTimeout(() => setMessage(''), 3000);
    } finally {
      setEnrolling(null);
    }
  };

  const isEnrolled = (courseId) => {
    return enrolledCourses.includes(courseId);
  };

  if (loading) {
    return <div className="loading">Loading courses...</div>;
  }

  return (
    <div className="course-catalog">
      <h2>Available Courses</h2>
      
      {message && (
        <div className={`message ${message.includes('Failed') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <div className="courses-grid">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <h3>{course.title}</h3>
            <p><strong>Instructor:</strong> {course.instructor}</p>
            <p><strong>Duration:</strong> {course.duration}</p>
            
            <button
              onClick={() => handleEnroll(course.id)}
              disabled={isEnrolled(course.id) || enrolling === course.id}
              className={`enroll-btn ${isEnrolled(course.id) ? 'enrolled' : ''}`}
            >
              {enrolling === course.id 
                ? 'Enrolling...' 
                : isEnrolled(course.id) 
                ? 'Enrolled' 
                : 'Enroll'
              }
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseCatalog;
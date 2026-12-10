import React, { useState } from 'react';
import StudentCard from './StudentCard.jsx';
import './App.css';

export default function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Rahul', age: 22, course: 'Java' },
    { id: 2, name: 'Priya', age: 21, course: 'React' }
  ]);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState('Java');

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim() || !Number.isInteger(Number(age)) || Number(age) <= 0) return;
    setStudents(previous => [...previous, {
      id: previous.length + 1, name: name.trim(), age: Number(age), course
    }]);
    setName('');
    setAge('');
    setCourse('Java');
  }

  return (
    <main className="container">
      <h1>Student Management System</h1>
      <p className="muted">Illustrative working example of the expected functionality.</p>
      <h2>Add New Student</h2>
      <form onSubmit={handleSubmit}>
        <input aria-label="Student name" type="text" placeholder="Enter student name" value={name} onChange={e => setName(e.target.value)} required />
        <input aria-label="Age" type="number" min="1" step="1" placeholder="Enter age" value={age} onChange={e => setAge(e.target.value)} required />
        <select aria-label="Course" value={course} onChange={e => setCourse(e.target.value)}>
          <option>Java</option><option>React</option><option>Python</option>
        </select>
        <button type="submit" disabled={!name.trim() || Number(age) <= 0 || !Number.isInteger(Number(age))}>Add Student</button>
      </form>
      <section className="student-list">
        <h2>Student List ({students.length})</h2>
        {students.map(student => <StudentCard key={student.id} name={student.name} age={student.age} course={student.course} />)}
      </section>
      <p className="muted">Try adding a student to see how the list updates dynamically.</p>
    </main>
  );
}

import { useState } from 'react';
import StudentCard from './StudentCard';

function StudentFilter({ students }) {
  const [filter, setFilter] = useState('all');

  const filteredStudents = filter === 'all'
    ? students
    : students.filter(student => student.group === filter);

  const groups = ['all', ...new Set(students.map(s => s.group))];

  return (
    <div style={{ margin: '10px 0', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
      <h3>Student Filter</h3>
      <div style={{ marginBottom: '10px' }}>
        {groups.map(group => (
          <button
            key={group}
            onClick={() => setFilter(group)}
            style={{
              marginRight: '5px',
              backgroundColor: filter === group ? '#007bff' : '#f0f0f0',
              color: filter === group ? 'white' : 'black',
              border: 'none',
              padding: '5px 10px',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {group.toUpperCase()}
          </button>
        ))}
      </div>

      <div>
        {filteredStudents.map(student => (
          <StudentCard
            key={student.id}
            name={student.name}
            group={student.group}
            track={student.track || 'General'}
          />
        ))}
      </div>
    </div>
  );
}

export default StudentFilter;

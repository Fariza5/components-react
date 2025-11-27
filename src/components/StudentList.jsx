import StudentCard from './StudentCard';

function StudentList({ students }) {
  return (
    <div>
      <h3>Student List</h3>
      {students.map((student) => (
        <StudentCard
          key={student.id}
          name={student.name}
          group={student.group}
          track={student.track || 'General'} // Added track prop as StudentCard expects it
        />
      ))}
    </div>
  );
}

export default StudentList;

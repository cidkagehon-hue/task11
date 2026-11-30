import StudentProfileCard from './StudentProfileCard';

function App() {
  return (
    <div className="app">
      <h1>Student Directory</h1>
      <StudentProfileCard
        name="Bat-Erdene Ankh-Orgil"
        studentId="202637470"
        major="Computer Science"
        year={1}
        gpa="N/A (first semester)"
      />
    </div>
  );
}

export default App;

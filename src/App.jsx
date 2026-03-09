import { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import Loading from "./components/Loading";
import studentsData from "./data/students.json";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";



function App() {

  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    setTimeout(() => {
      setStudents(studentsData);
      setLoading(false);
    }, 1000);

  }, []);

  const addStudent = (student) => {
    student.id = Date.now();
    setStudents([...students, student]);
  };

  const updateStudent = (updatedStudent) => {
    setStudents(
      students.map((s) =>
        s.id === updatedStudent.id ? updatedStudent : s
      )
    );
    setEditStudent(null);
  };

  const deleteStudent = (id) => {

    const confirmDelete = window.confirm("Delete this student?");

    if (confirmDelete) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  const downloadExcel = () => {

  const worksheet = XLSX.utils.json_to_sheet(students);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const data = new Blob([excelBuffer], {
    type: "application/octet-stream",
  });

  saveAs(data, "students.xlsx");

};

  if (loading) return <Loading />;

  return (
    <div className="container">

      <h1>Student Management</h1>

      <StudentForm
        addStudent={addStudent}
        editStudent={editStudent}
        updateStudent={updateStudent}
      />
      
      <div className="excelContainer">
        <button className="excelBtn" onClick={downloadExcel}>
          Download Excel
        </button>
      </div>

      <StudentTable
        students={students}
        setEditStudent={setEditStudent}
        deleteStudent={deleteStudent}
      />

    </div>
  );
}

export default App;
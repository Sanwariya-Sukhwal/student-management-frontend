function StudentTable({ students, setEditStudent, deleteStudent }) {

  return (

    <table>

      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>

        {students.map((student) => (

          <tr key={student.id}>

            <td>{student.name}</td>
            <td>{student.email}</td>
            <td>{student.age}</td>

            <td>

              <div className="actions">

                <button
                  className="editBtn"
                  onClick={() => setEditStudent(student)}
                >
                  Edit
                </button>

                <button
                  className="deleteBtn"
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>

              </div>

            </td>

          </tr>

        ))}

      </tbody>

    </table>

  );
}

export default StudentTable;
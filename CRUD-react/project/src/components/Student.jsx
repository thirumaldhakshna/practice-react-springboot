import { useState, useEffect } from 'react';
import axios from 'axios';

function Student() {
    const [student, setStudent] = useState([]);
    const [id, setId] = useState("");
    const [name, setName] = useState("");
    const [course, setCourse] = useState("");

    useEffect(() => {
        getStudents();
    }, []);

    function getStudents() {
        axios.get("http://localhost:3000/students")
            .then((res) => {
                setStudent(res.data);
            }).catch((err) => {
                console.log("data not found", err);
            });
    }

    function addStudent() {
        axios.post("http://localhost:3000/students", {
            name: name,
            course: course
        }).then(() => {
            getStudents();
            setId("");
            setName("");
            setCourse("");
        }).catch((err) => {
            console.log("data not added", err);
        });
    }

    function editStudent(student) {
        setId(student.id);
        setName(student.name);
        setCourse(student.course);
    }

    function updateStudent() {
        // Passes the payload for updating an existing record
        axios.put(`http://localhost:3000/students/${id}`, {
            id: id,
            name: name,
            course: course
        }).then(() => {
            getStudents();
            setId("");
            setName("");
            setCourse("");
        }).catch((err) => {
            console.log("data not updated", err);
        });
    }

    function deleteStudent(id) {
        axios.delete(`http://localhost:3000/students/${id}`)
            .then(() => {
                getStudents();
            }).catch((err) => {
                console.log("data not deleted", err);
            });
    }

    return (
        <div>
            <h2>Students List</h2>
            <br />
            <input type="text" placeholder='Enter Name' value={name} onChange={(e) => setName(e.target.value)} />
            <br /><br />
            <input type="text" placeholder='Enter Course' value={course} onChange={(e) => setCourse(e.target.value)} />
            <br /><br />
            <button onClick={addStudent}>Add data</button>
            <button onClick={updateStudent}>Update data</button>
            <br /><br />
            <table border={1} align='center' cellPadding={10} cellSpacing={0}>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Course</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {student.map((s) => (
                        <tr key={s.id}>
                            <td>{s.id}</td>
                            <td>{s.name}</td>
                            <td>{s.course}</td>
                            <td><button onClick={() => editStudent(s)}>Edit</button></td>
                            <td><button onClick={() => deleteStudent(s.id)}>Delete</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Student;

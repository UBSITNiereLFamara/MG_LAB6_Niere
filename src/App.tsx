import { useState, useRef, ChangeEvent,  FormEvent,} from "react";
import './App.css';

interface Request {
  studentName: string;
  student_ID: string;
  bookTitle: string;
  author: string;
  reasonRequest: string;
}

function App() {
  const [studentName, setStudentName] = useState<string>("");
  const [student_ID, setStudent_ID] = useState<string>("");
  const [bookTitle, setBookTitle] = useState<string>("");
  const [author, setAuthor] = useState<string>("");
  const [reasonRequest, setReasonRequest] = useState<string>("");
  const [submittedData, setSubmittedData] = useState<Request | null>(null);
  
  const studentNameRef = useRef<HTMLInputElement>(null);
  const student_IDRef = useRef<HTMLInputElement>(null);
  const bookTitleRef = useRef<HTMLInputElement>(null);
  const authorRef = useRef<HTMLInputElement>(null);
  const reasonRequestRef = useRef<HTMLInputElement>(null);

  const handleControlledSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data: Request = {
      studentName,
      student_ID,
      bookTitle,
      author,
      reasonRequest
    };
    setSubmittedData(data);
    setStudentName("");
    setStudent_ID("");
    setBookTitle("");
    setAuthor("");
    setReasonRequest("");
  };
  const handleUncontrolledSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (studentName.current && student_ID.current && bookTitle.current && author.curret && reasonRequest.current) {
      const data: Request = {
        studentName: studentNameRef.current.value,
        student_ID: student_IDRef.current.value,
        bookTitle: bookTitleRef.current.value,
        author: authorRef.current.value,
        reasonRequest: reasonRequestRef.current.value
      };
      console.log("Uncontrolled Request Data:", data);
      alert("Check the console for submitted data.");
    }
  };
  return (
    <>
      <div style={{padding: "40px", fontFamily: "Arial"}}>
        <h1>Student Book Request</h1>
        <h2>Controlled Form</h2>
        <form onSubmit={handleControlledSubmit}>
        <div>
          <label>Student Name: </label><br/>
          <input type="text" value={studentName} onChange={(e: ChangeEvent<HTMLInputElement>) => setStudentName(e.target.value)}/>
        </div>
        <br/>
        <div>
          <label>Student ID:</label><br/>
          <input type="text" value={student_ID} onChange={(e: ChangeEvent<HTMLInputElement>) => setStudent_ID(e.target.value)}/>
        </div>
        <br/>
        <div>
          <label>Book Title:</label><br/>
          <input type="text" value={bookTitle} onChange={(e: ChangeEvent<HTMLInputElement>) => setBookTitle(e.target.value)}/>
        </div>
        <br/>
        <div>
          <label>Author:</label><br/>
          <input type="text" value={author} onChange={(e: ChangeEvent<HTMLInputElement>) => setAuthor (e.target.value)}/>
        </div>
        <br/>
        <div>
          <label>Reason for Request:</label><br/>
          <input type="text" value={reasonRequest} onChange={(e: ChangeEvent<HTMLInputElement>) => setReasonRequest(e.target.value)}/>
        </div>
        <br/>
        <button type="submit"> Submit Controlled Form</button>
        </form>
        {submittedData && (
        <div style={{ marginTop: "20px"}}>
          <h3>Submitted Request</h3>
          <p><strong>Student Name:</strong>{submittedData.studentName}</p>
          <p><strong>Student ID:</strong>{submittedData.studentName}</p>
          <p><strong>Book Title:</strong>{submittedData.studentName}</p>
          <p><strong>Author:</strong>{submittedData.studentName}</p>
          <p><strong>Reason for Request:</strong>{submittedData.studentName}</p>
        </div>
        )}
        <hr style={{ margin: "40px 0"}}/>
        {/* Uncontrolled Form */}
        <h2>Uncontrolled Form</h2>
        <form onSubmit={handleUncontrolledSubmit}>
        <div>
          <label>Student Name:</label><br/>
          <input type="text" ref={studentNameRef}/>
        </div>
        <br/>
        <div>
          <label>Student ID:</label><br/>
          <input type="text" ref={student_IDRef}/>
        </div>
        <br/>
        <div>
          <label>Book Title:</label><br/>
          <input type="text" ref={bookTitleRef}/>
        </div>
        <br/>
        <div>
          <label>Author:</label><br/>
          <input type="text" ref={authorRef}/>
        </div>
        <br/>
        <div>
          <label>Reason for Request:</label><br/>
          <input type="text" ref={reasonRequestRef}/>
        </div>
        <br/>
        <button type="submit">Submit Uncontrolled Form</button>
        </form>
      </div>
    </>
  )
}

export default App

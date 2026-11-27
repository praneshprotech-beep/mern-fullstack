function StudentDetails({ name, age, email, course }) {
  return (
    <div>
      <h3>"Name": {name}</h3>
      <p>"Email": {email}</p>
      <p>"Age": {age}</p>
      <p>"Course": {course}</p>
    </div>
  );
}

export default StudentDetails;

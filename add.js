

document.getElementById('calculateBtn').addEventListener('click', calculateGrade);
document.getElementById('resetBtn').addEventListener('click', resetForm);

function calculateGrade() {
 
  let student = {
    name: document.getElementById('studentName').value,
    marks: [
      parseFloat(document.getElementById('english').value) || 0,
      parseFloat(document.getElementById('math').value) || 0,
      parseFloat(document.getElementById('science').value) || 0,
      parseFloat(document.getElementById('urdu').value) || 0,
      parseFloat(document.getElementById('islamiat').value) || 0
    ]
  };
  
  
  if (!student.name) {
    alert("Please enter student name");
    return;
  }
  
 
  let invalidMarks = student.marks.filter(mark => mark < 0 || mark > 100);
  if (invalidMarks.length > 0) {
    alert("Marks should be between 0-100");
    return;
  }
  
  
  let total = 0;
  student.marks.forEach(mark => {
    total += mark;
  });
  
 
  let average = total / student.marks.length;
  let percentage = average;
  
  
  let gradeInfo = getGrade(percentage);
  student.grade = gradeInfo.grade;
  student.status = gradeInfo.status;
  
  
  displayResult(student, total, average, percentage);
}


function getGrade(percentage) {
  if (percentage >= 90) return { grade: "A+ Grade - Excellent!", status: "pass" };
  if (percentage >= 80) return { grade: "A Grade - Very Good!", status: "pass" };
  if (percentage >= 70) return { grade: "B Grade - Good", status: "pass" };
  if (percentage >= 60) return { grade: "C Grade - Average", status: "pass" };
  if (percentage >= 50) return { grade: "D Grade - Pass", status: "pass" };
  return { grade: "F Grade - Fail", status: "fail" };
}

function displayResult(student, total, average, percentage) {
  document.getElementById('nameResult').innerText =`Name: ${student.name}`;
  document.getElementById('totalResult').innerText = `Total Marks: ${total} / 500`;
  document.getElementById('averageResult').innerText = `Average: ${average.toFixed(2)}`;
  document.getElementById('percentageResult').innerText = `Percentage: ${percentage.toFixed(2)}%`;
  
  let gradeDiv = document.getElementById('gradeResult');
  gradeDiv.innerText = student.grade;
  gradeDiv.className = `grade ${student.status}`;
  
  document.getElementById('result').classList.add('show');
}

function resetForm() {
  document.getElementById('studentName').value = '';
  document.getElementById('english').value = '';
  document.getElementById('math').value = '';
  document.getElementById('science').value = '';
  document.getElementById('urdu').value = '';
  document.getElementById('islamiat').value = '';
  document.getElementById('result').classList.remove('show');
}

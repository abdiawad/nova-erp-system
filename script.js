





const firebaseConfig = {
  apiKey: "AIzaSyB-cZAL1j1kdxlZECyBhYDT0BnoLwRFWQw",
  authDomain: "nova-fd914.firebaseapp.com",
  projectId: "nova-fd914",
  storageBucket: "nova-fd914.firebasestorage.app",
  messagingSenderId: "796625547678",
  appId: "1:796625547678:web:3effdb338c5d9cb005a68f"
};


firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();


const studentsCol   = db.collection("students");
const teachersCol   = db.collection("teachers");
const attendanceCol = db.collection("attendance");
const resultsCol    = db.collection("results");
const feesCol       = db.collection("fees");
   






const ADMIN_ACCOUNTS = {
  "admin@nova.so": {
    password: "1234",
    role: "admin"
  }
};


const TEACHER_ACCOUNTS = {
  "mahad@nova.so": {
    password: "1234",
    role: "teacher",
    teacherId: "TCH001",
    name: "Ustaz Mahad Omar",
    department: "Science"
  },
  "amina@nova.so": {
    password: "1234",
    role: "teacher",
    teacherId: "TCH002",
    name: "Ustaza Amina Said",
    department: "Arts"
  },
  "khalid@nova.so": {
    password: "1234",
    role: "teacher",
    teacherId: "TCH003",
    name: "Ustaz Khalid Farah",
    department: "Commerce"
  }
};


const STUDENT_ACCOUNTS = {
  "STU001@nova.so": {
    password: "1234",
    role: "student",
    studentId: "STU001"
  },
  "STU002@nova.so": {
    password: "1234",
    role: "student",
    studentId: "STU002"
  },
  "STU003@nova.so": {
    password: "1234",
    role: "student",
    studentId: "STU003"
  },
  "STU004@nova.so": {
    password: "1234",
    role: "student",
    studentId: "STU004"
  },
  "STU005@nova.so": {
    password: "1234",
    role: "student",
    studentId: "STU005"
  }
};


const ALL_ACCOUNTS = {
  ...ADMIN_ACCOUNTS,
  ...TEACHER_ACCOUNTS,
  ...STUDENT_ACCOUNTS
};

const students = [
  { id: "STU001", name: "spong",   department: "Science",  year: "Grade 9",  phone: "0634567890" },
  { id: "STU002", name: "Amiira abdi yusuf",    department: "Arts",     year: "Grade 8",  phone: "0634567891" },
  { id: "STU003", name: "Aamir ",  department: "Science",  year: "Grade 10", phone: "0634567892" },
  { id: "STU004", name: "Abiir",  department: "Commerce", year: "Grade 9",  phone: "0634567893" },
  { id: "STU005", name: "Abdi Warsame",   department: "Science",  year: "Grade 10", phone: "0634567894" }
];

const teachers = [
  { id: "TCH001", name: "Ustaz Mahad Omar",   department: "Science"  },
  { id: "TCH002", name: "Ustaza Amina Said",  department: "Arts"     },
  { id: "TCH003", name: "Ustaz Khalid Farah", department: "Commerce" }
];

const attendanceRecords = [
  { date: "2026-06-25", studentId: "STU001", studentName: "sponge",  department: "Science",  teacher: "Ustaz Mahad Omar",   status: "Present" },
  { date: "2026-06-25", studentId: "STU002", studentName: "amiira abdi yusuf",   department: "Arts",     teacher: "Ustaza Amina Said",  status: "Absent"  },
  { date: "2026-06-25", studentId: "STU003", studentName: "Aamir", department: "Science",  teacher: "Ustaz Mahad Omar",   status: "Present" },
  { date: "2026-06-25", studentId: "STU004", studentName: "Abiir", department: "Commerce", teacher: "Ustaz Khalid Farah", status: "Present" },
  { date: "2026-06-25", studentId: "STU005", studentName: "Abdi Warsame",  department: "Science",  teacher: "Ustaz Mahad Omar",   status: "Absent"  }
];

const results = [
  { studentId: "STU001", studentName: "sponge",  subject: "Mathematics", marks: 88, total: 100, percentage: 88, grade: "A"  },
  { studentId: "STU002", studentName: "amiira",   subject: "English",     marks: 76, total: 100, percentage: 76, grade: "B"  },
  { studentId: "STU003", studentName: "Aamir", subject: "Physics",     marks: 92, total: 100, percentage: 92, grade: "A+" },
  { studentId: "STU004", studentName: "Abiir", subject: "Accounting",  marks: 65, total: 100, percentage: 65, grade: "C"  },
  { studentId: "STU005", studentName: "OMAR",  subject: "Chemistry",   marks: 45, total: 100, percentage: 45, grade: "F"  }
];

const fees = [
  { studentId: "STU001", studentName: "Ahmed Hassan",  department: "Science",  totalFees: 500, amountPaid: 500, remaining: 0,   status: "Cleared", date: "2026-06-25" },
  { studentId: "STU002", studentName: "Faadumo Ali",   department: "Arts",     totalFees: 500, amountPaid: 250, remaining: 250, status: "Pending", date: "2026-06-25" },
  { studentId: "STU003", studentName: "Mohamed Yusuf", department: "Science",  totalFees: 500, amountPaid: 0,   remaining: 500, status: "Overdue", date: "2026-06-25" },
  { studentId: "STU004", studentName: "Hodan Ibrahim", department: "Commerce", totalFees: 500, amountPaid: 500, remaining: 0,   status: "Cleared", date: "2026-06-25" },
  { studentId: "STU005", studentName: "Abdi Warsame",  department: "Science",  totalFees: 500, amountPaid: 100, remaining: 400, status: "Pending", date: "2026-06-25" }
];




function login() {
  const email    = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const user     = ALL_ACCOUNTS[email];

  if (user && user.password === password) {
    currentUser = user;

    document.getElementById("loginView").style.display = "none";
    document.getElementById("appView").style.display   = "flex";

    if (user.role === "student") {
      document.getElementById("adminSidebar").style.display   = "none";
      document.getElementById("studentSidebar").style.display = "flex";

      const student = students.find(s => s.id === user.studentId);
      document.getElementById("chipAvatar").textContent = student ? initials(student.name) : "ST";
      document.getElementById("chipAvatar").style.background = "#0891b2";
      document.getElementById("chipName").textContent = student ? student.name : user.studentId;

      showStudentDashboard();
    } else {
      document.getElementById("studentSidebar").style.display = "none";
      document.getElementById("adminSidebar").style.display   = "flex";

      document.getElementById("chipAvatar").textContent = "AD";
      document.getElementById("chipAvatar").style.background = "#4f46e5";
      document.getElementById("chipName").textContent = "Admin";

      showDashboard();
    }
  } else {
    document.getElementById("message").innerText = "Incorrect email or password.";
  }
}

function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map(p => p[0].toUpperCase()).join("");
}

function logout() {
  currentUser = null;
  document.getElementById("loginView").style.display = "flex";
  document.getElementById("appView").style.display   = "none";
  document.getElementById("email").value             = "";
  document.getElementById("password").value          = "";
  document.getElementById("message").innerText       = "";
}




function setActive(navId) {
  document.querySelectorAll(".nav-item")
    .forEach(el => el.classList.remove("active"));
  const target = document.getElementById(navId);
  if (target) target.classList.add("active");
}

function updateBadges() {
  document.getElementById("sb-count").textContent = students.length;
  document.getElementById("tb-count").textContent = teachers.length;
}

function getTodayDate() {
  return new Date().toISOString().split("T")[0];
}




function showDashboard() {
  setActive("nav-dashboard");
  document.getElementById("topbar-title").textContent = "Dashboard";

  const deptSet = new Set([
    ...students.map(s => s.department),
    ...teachers.map(t => t.department)
  ].filter(Boolean));

  const presentToday = attendanceRecords.filter(
    r => r.date === getTodayDate() && r.status === "Present"
  ).length;

  const clearedFees = fees.filter(f => f.status === "Cleared").length;

  document.getElementById("content-area").innerHTML = `
    <div class="page-title">Welcome back, Admin 👋</div>
    <div class="page-sub">Here's what's happening at your school today.</div>

    <div class="stat-grid">
      <div class="stat-card purple">
        <div class="stat-icon">🎓</div>
        <div class="stat-label">Total Students</div>
        <div class="stat-value">${students.length}</div>
      </div>
      <div class="stat-card teal">
        <div class="stat-icon">👨‍🏫</div>
        <div class="stat-label">Total Teachers</div>
        <div class="stat-value">${teachers.length}</div>
      </div>
      <div class="stat-card amber">
        <div class="stat-icon">📋</div>
        <div class="stat-label">Departments</div>
        <div class="stat-value">${deptSet.size}</div>
      </div>
      <div class="stat-card coral">
        <div class="stat-icon">✅</div>
        <div class="stat-label">Present Today</div>
        <div class="stat-value">${presentToday}</div>
      </div>
      <div class="stat-card teal">
        <div class="stat-icon">💰</div>
        <div class="stat-label">Fees Cleared</div>
        <div class="stat-value">${clearedFees}</div>
      </div>
      <div class="stat-card amber">
        <div class="stat-icon">📊</div>
        <div class="stat-label">Results Added</div>
        <div class="stat-value">${results.length}</div>
      </div>
    </div>
  `;
}




function showStudents() {
  setActive("nav-students");
  document.getElementById("topbar-title").textContent = "Students";

  document.getElementById("content-area").innerHTML = `
    <div class="page-title">Students</div>
    <div class="page-sub">Manage enrolled students across all departments.</div>

    <div class="form-card">
      <h3>Add new student</h3>
      <div class="form-row">
        <div class="form-field"><label>Student ID</label><input id="studentId" placeholder="e.g. STU006"></div>
        <div class="form-field"><label>Full name</label><input id="studentName" placeholder="e.g. Nasra Ahmed"></div>
        <div class="form-field"><label>Department</label><input id="department" placeholder="e.g. Science"></div>
        <div class="form-field"><label>Year</label><input id="year" placeholder="e.g. Grade 9"></div>
        <div class="form-field"><label>Phone</label><input id="phone" placeholder="e.g. 0634567895"></div>
        <button class="btn-add" onclick="addStudent()">+ Add student</button>
      </div>
    </div>

    <div class="section-header">
      <h2>All students <span style="font-weight:400;color:#9ca3af;font-size:13px">(${students.length})</span></h2>
    </div>

    <div class="table-card">
      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Department</th><th>Year</th><th>Phone</th><th></th></tr>
        </thead>
        <tbody id="studentTableBody"></tbody>
      </table>
    </div>
  `;
  renderStudentTable();
}

function addStudent() {
  const id         = document.getElementById("studentId").value.trim();
  const name       = document.getElementById("studentName").value.trim();
  const department = document.getElementById("department").value.trim();
  const year       = document.getElementById("year").value.trim();
  const phone      = document.getElementById("phone").value.trim();

  if (!id || !name || !department || !year || !phone) { alert("Please fill in all fields."); return; }

  students.push({ id, name, department, year, phone });
  updateBadges();
  showStudents();
}

function deleteStudent(index) {
  students.splice(index, 1);
  updateBadges();
  showStudents();
}

function renderStudentTable() {
  const tbody = document.getElementById("studentTableBody");
  if (!tbody) return;

  if (students.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="6">No students added yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = students.map((s, i) => `
    <tr>
      <td><span class="badge badge-purple">${s.id}</span></td>
      <td style="font-weight:500">${s.name}</td>
      <td>${s.department}</td>
      <td>${s.year}</td>
      <td>${s.phone}</td>
      <td><button class="btn-delete" onclick="deleteStudent(${i})">Remove</button></td>
    </tr>
  `).join("");
}



function showTeachers() {
  setActive("nav-teachers");
  document.getElementById("topbar-title").textContent = "Teachers";

  document.getElementById("content-area").innerHTML = `
    <div class="page-title">Teachers</div>
    <div class="page-sub">Manage faculty members and their department assignments.</div>

    <div class="form-card">
      <h3>Add new teacher</h3>
      <div class="form-row">
        <div class="form-field"><label>Teacher ID</label><input id="teacherId" placeholder="e.g. TCH004"></div>
        <div class="form-field"><label>Full name</label><input id="teacherName" placeholder="e.g. Ustaz Ali Mohamed"></div>
        <div class="form-field"><label>Department</label><input id="teacherDepartment" placeholder="e.g. Mathematics"></div>
        <button class="btn-add" onclick="addTeacher()">+ Add teacher</button>
      </div>
    </div>

    <div class="section-header">
      <h2>All teachers <span style="font-weight:400;color:#9ca3af;font-size:13px">(${teachers.length})</span></h2>
    </div>

    <div class="table-card">
      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Department</th><th></th></tr>
        </thead>
        <tbody id="teacherTableBody"></tbody>
      </table>
    </div>
  `;
  renderTeacherTable();
}

function addTeacher() {
  const id         = document.getElementById("teacherId").value.trim();
  const name       = document.getElementById("teacherName").value.trim();
  const department = document.getElementById("teacherDepartment").value.trim();

  if (!id || !name || !department) { alert("Please fill in all fields."); return; }

  teachers.push({ id, name, department });
  updateBadges();
  showTeachers();
}

function deleteTeacher(index) {
  teachers.splice(index, 1);
  updateBadges();
  showTeachers();
}

function renderTeacherTable() {
  const tbody = document.getElementById("teacherTableBody");
  if (!tbody) return;

  if (teachers.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="4">No teachers added yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = teachers.map((t, i) => `
    <tr>
      <td><span class="badge badge-teal">${t.id}</span></td>
      <td style="font-weight:500">${t.name}</td>
      <td>${t.department}</td>
      <td><button class="btn-delete" onclick="deleteTeacher(${i})">Remove</button></td>
    </tr>
  `).join("");
}



function showAttendance() {
  setActive("nav-attendance");
  document.getElementById("topbar-title").textContent = "Attendance";

  const today = getTodayDate();
  const presentToday = attendanceRecords.filter(r => r.date === today && r.status === "Present").length;
  const absentToday  = attendanceRecords.filter(r => r.date === today && r.status === "Absent").length;
  const total        = attendanceRecords.filter(r => r.date === today).length;
  const percent      = total > 0 ? Math.round((presentToday / total) * 100) : 0;

  document.getElementById("content-area").innerHTML = `
    <div class="page-title">Attendance</div>
    <div class="page-sub">Mark and track daily student attendance.</div>

    <!-- Summary cards -->
    <div class="att-summary-grid" style="margin-bottom:24px">
      <div class="att-card green"><div class="att-icon">✅</div><div class="att-label">Present Today</div><div class="att-value">${presentToday}</div></div>
      <div class="att-card red"><div class="att-icon">❌</div><div class="att-label">Absent Today</div><div class="att-value">${absentToday}</div></div>
      <div class="att-card blue"><div class="att-icon">📋</div><div class="att-label">Total Marked</div><div class="att-value">${total}</div></div>
      <div class="att-card purple"><div class="att-icon">📊</div><div class="att-label">Attendance Rate</div><div class="att-value">${percent}%</div></div>
    </div>

    <!-- Quick mark form -->
    <div class="form-card">
      <h3>Mark attendance</h3>
      <div class="form-row">
        <div class="form-field">
          <label>Date</label>
          <input type="date" id="attendanceDate" value="${today}">
        </div>
        <div class="form-field">
          <label>Select student</label>
          <select id="attendanceStudent">
            <option value="">-- Select student --</option>
            ${students.map(s => `<option value="${s.id}">${s.name} (${s.id})</option>`).join("")}
          </select>
        </div>
        <div class="form-field">
          <label>Select teacher</label>
          <select id="attendanceTeacher">
            <option value="">-- Select teacher --</option>
            ${teachers.map(t => `<option value="${t.name}">${t.name}</option>`).join("")}
          </select>
        </div>
      </div>

      <!-- Present / Absent quick buttons -->
      <div style="margin-top:16px; display:flex; gap:12px">
        <button class="btn-present" onclick="quickMark('Present')">✅ Present</button>
        <button class="btn-absent"  onclick="quickMark('Absent')">❌ Absent</button>
      </div>
    </div>

    <!-- Quick mark ALL students at once -->
    <div class="form-card">
      <h3>Quick mark all students</h3>
      <div class="form-row" style="margin-bottom:12px">
        <div class="form-field">
          <label>Date</label>
          <input type="date" id="bulkDate" value="${today}">
        </div>
        <div class="form-field">
          <label>Teacher</label>
          <select id="bulkTeacher">
            <option value="">-- Select teacher --</option>
            ${teachers.map(t => `<option value="${t.name}">${t.name}</option>`).join("")}
          </select>
        </div>
      </div>
      <div id="bulkStudentList">
        ${students.map(s => `
          <div class="bulk-row">
            <span class="bulk-name">${s.name} <small style="color:#9ca3af">${s.id}</small></span>
            <div class="bulk-btns">
              <button class="btn-present-sm active-present" id="btn-p-${s.id}" onclick="setBulk('${s.id}', 'Present')">✅ Present</button>
              <button class="btn-absent-sm"  id="btn-a-${s.id}" onclick="setBulk('${s.id}', 'Absent')">❌ Absent</button>
            </div>
          </div>
        `).join("")}
      </div>
      <button class="btn-add" style="margin-top:16px" onclick="saveBulkAttendance()">💾 Save all attendance</button>
    </div>

    <div class="section-header">
      <h2>Attendance records <span style="font-weight:400;color:#9ca3af;font-size:13px">(${attendanceRecords.length})</span></h2>
      <button class="btn-filter" onclick="filterToday()">Today only</button>
    </div>

    <div class="table-card">
      <table>
        <thead>
          <tr><th>Date</th><th>Student</th><th>Department</th><th>Teacher</th><th>Status</th><th></th></tr>
        </thead>
        <tbody id="attendanceTableBody"></tbody>
      </table>
    </div>
  `;

  
  students.forEach(s => { bulkStatus[s.id] = "Present"; });

  renderAttendanceTable(attendanceRecords);
}

// stores bulk selections
const bulkStatus = {};

function setBulk(studentId, status) {
  bulkStatus[studentId] = status;
  // update button styles
  document.getElementById(`btn-p-${studentId}`).className = status === "Present" ? "btn-present-sm active-present" : "btn-present-sm";
  document.getElementById(`btn-a-${studentId}`).className = status === "Absent"  ? "btn-absent-sm active-absent"   : "btn-absent-sm";
}

function saveBulkAttendance() {
  const date    = document.getElementById("bulkDate").value;
  const teacher = document.getElementById("bulkTeacher").value;

  if (!date || !teacher) { alert("Please select a date and teacher!"); return; }

  let saved = 0;
  let skipped = 0;

  students.forEach(s => {
    const alreadyMarked = attendanceRecords.find(r => r.date === date && r.studentId === s.id);
    if (alreadyMarked) { skipped++; return; }

    attendanceRecords.push({
      date,
      studentId  : s.id,
      studentName: s.name,
      department : s.department,
      teacher,
      status     : bulkStatus[s.id] || "Present"
    });
    saved++;
  });

  if (skipped > 0) alert(`${saved} saved! ${skipped} already marked for this date.`);
  showAttendance();
}

function quickMark(status) {
  const date      = document.getElementById("attendanceDate").value;
  const studentId = document.getElementById("attendanceStudent").value;
  const teacher   = document.getElementById("attendanceTeacher").value;

  if (!date || !studentId || !teacher) { alert("Please fill in all fields."); return; }

  const student = students.find(s => s.id === studentId);
  if (!student) return;

  const alreadyMarked = attendanceRecords.find(r => r.date === date && r.studentId === studentId);
  if (alreadyMarked) { alert(`${student.name} already marked on ${date}!`); return; }

  attendanceRecords.push({
    date,
    studentId  : student.id,
    studentName: student.name,
    department : student.department,
    teacher,
    status
  });

  showAttendance();
}

function deleteAttendance(index) {
  attendanceRecords.splice(index, 1);
  showAttendance();
}

function filterToday() {
  const today = getTodayDate();
  renderAttendanceTable(attendanceRecords.filter(r => r.date === today));
}

function renderAttendanceTable(records) {
  const tbody = document.getElementById("attendanceTableBody");
  if (!tbody) return;

  if (records.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="6">No attendance records yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = records.map((r, i) => `
    <tr>
      <td>${r.date}</td>
      <td style="font-weight:500">${r.studentName}<br><span style="font-size:11px;color:#9ca3af">${r.studentId}</span></td>
      <td>${r.department}</td>
      <td>${r.teacher}</td>
      <td><span class="badge ${r.status === 'Present' ? 'badge-teal' : 'badge-coral'}">${r.status === 'Present' ? '✅ Present' : '❌ Absent'}</span></td>
      <td><button class="btn-delete" onclick="deleteAttendance(${i})">Remove</button></td>
    </tr>
  `).join("");
}




function showResults() {
  setActive("nav-results");
  document.getElementById("topbar-title").textContent = "Results";

  document.getElementById("content-area").innerHTML = `
    <div class="page-title">Results</div>
    <div class="page-sub">Manage student results and grades.</div>

    <div class="form-card">
      <h3>Add result</h3>
      <div class="form-row">
        <div class="form-field">
          <label>Select student</label>
          <select id="resultStudent">
            <option value="">-- Select student --</option>
            ${students.map(s => `<option value="${s.id}">${s.name} (${s.id})</option>`).join("")}
          </select>
        </div>
        <div class="form-field"><label>Subject</label><input id="resultSubject" placeholder="e.g. Mathematics"></div>
        <div class="form-field"><label>Marks</label><input id="resultMarks" placeholder="e.g. 85" type="number"></div>
        <div class="form-field"><label>Total marks</label><input id="resultTotal" placeholder="e.g. 100" type="number"></div>
        <button class="btn-add" onclick="addResult()">+ Add result</button>
      </div>
    </div>

    <div class="section-header">
      <h2>All results <span style="font-weight:400;color:#9ca3af;font-size:13px">(${results.length})</span></h2>
    </div>

    <div class="table-card">
      <table>
        <thead>
          <tr><th>Student</th><th>Subject</th><th>Marks</th><th>Grade</th><th></th></tr>
        </thead>
        <tbody id="resultsTableBody"></tbody>
      </table>
    </div>
  `;
  renderResultsTable();
}

function addResult() {
  const studentId = document.getElementById("resultStudent").value.trim();
  const subject   = document.getElementById("resultSubject").value.trim();
  const marks     = Number(document.getElementById("resultMarks").value.trim());
  const total     = Number(document.getElementById("resultTotal").value.trim());

  if (!studentId || !subject || !marks || !total) { alert("Please fill in all fields."); return; }

  const student = students.find(s => s.id === studentId);
  if (!student) return;

  const percentage = (marks / total) * 100;
  let grade = "";
  if      (percentage >= 90) grade = "A+";
  else if (percentage >= 80) grade = "A";
  else if (percentage >= 70) grade = "B";
  else if (percentage >= 60) grade = "C";
  else if (percentage >= 50) grade = "D";
  else                       grade = "F";

  results.push({ studentId: student.id, studentName: student.name, subject, marks, total, percentage: Math.round(percentage), grade });
  showResults();
}

function deleteResult(index) {
  results.splice(index, 1);
  showResults();
}

function renderResultsTable() {
  const tbody = document.getElementById("resultsTableBody");
  if (!tbody) return;

  if (results.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="5">No results added yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = results.map((r, i) => `
    <tr>
      <td style="font-weight:500">${r.studentName}</td>
      <td>${r.subject}</td>
      <td>${r.marks}/${r.total} <span style="color:#9ca3af;font-size:11px">(${r.percentage}%)</span></td>
      <td><span class="badge ${r.grade === 'A+' || r.grade === 'A' ? 'badge-teal' : r.grade === 'B' || r.grade === 'C' ? 'badge-amber' : 'badge-coral'}">${r.grade}</span></td>
      <td><button class="btn-delete" onclick="deleteResult(${i})">Remove</button></td>
    </tr>
  `).join("");
}



function showFees() {
  setActive("nav-fees");
  document.getElementById("topbar-title").textContent = "Fees";

  const totalCollected = fees.reduce((sum, f) => sum + f.amountPaid, 0);
  const totalPending   = fees.reduce((sum, f) => sum + f.remaining, 0);
  const cleared        = fees.filter(f => f.status === "Cleared").length;
  const overdue        = fees.filter(f => f.status === "Overdue").length;

  document.getElementById("content-area").innerHTML = `
    <div class="page-title">Fees</div>
    <div class="page-sub">Track and manage student fee payments.</div>

    <!-- Summary -->
    <div class="att-summary-grid" style="margin-bottom:24px">
      <div class="att-card green"><div class="att-icon">💰</div><div class="att-label">Total Collected</div><div class="att-value">$${totalCollected}</div></div>
      <div class="att-card red"><div class="att-icon">⏳</div><div class="att-label">Total Pending</div><div class="att-value">$${totalPending}</div></div>
      <div class="att-card blue"><div class="att-icon">✅</div><div class="att-label">Cleared</div><div class="att-value">${cleared}</div></div>
      <div class="att-card purple"><div class="att-icon">❌</div><div class="att-label">Overdue</div><div class="att-value">${overdue}</div></div>
    </div>

    <!-- Add fee form -->
    <div class="form-card">
      <h3>Add fee record</h3>
      <div class="form-row">
        <div class="form-field">
          <label>Select student</label>
          <select id="feeStudent">
            <option value="">-- Select student --</option>
            ${students.map(s => `<option value="${s.id}">${s.name} (${s.id})</option>`).join("")}
          </select>
        </div>
        <div class="form-field"><label>Total fees ($)</label><input id="totalFees" placeholder="e.g. 500" type="number"></div>
        <div class="form-field"><label>Amount paid ($)</label><input id="amountPaid" placeholder="e.g. 250" type="number"></div>
        <div class="form-field"><label>Date</label><input id="feeDate" type="date" value="${getTodayDate()}"></div>
        <button class="btn-add" onclick="addFee()">+ Add record</button>
      </div>
    </div>

    <div class="section-header">
      <h2>Fee records <span style="font-weight:400;color:#9ca3af;font-size:13px">(${fees.length})</span></h2>
    </div>

    <div class="table-card">
      <table>
        <thead>
          <tr><th>Student</th><th>Total Fees</th><th>Paid</th><th>Remaining</th><th>Status</th><th></th></tr>
        </thead>
        <tbody id="feesTableBody"></tbody>
      </table>
    </div>
  `;
  renderFeesTable();
}

function addFee() {
  const studentId  = document.getElementById("feeStudent").value.trim();
  const totalFees  = Number(document.getElementById("totalFees").value.trim());
  const amountPaid = Number(document.getElementById("amountPaid").value.trim());
  const date       = document.getElementById("feeDate").value;

  if (!studentId || !totalFees || !date) { alert("Please fill in all fields."); return; }

  const student = students.find(s => s.id === studentId);
  if (!student) return;

  const remaining = totalFees - amountPaid;
  let status = "";
  if      (remaining <= 0)        status = "Cleared";
  else if (amountPaid === 0)      status = "Overdue";
  else                            status = "Pending";

  fees.push({
    studentId  : student.id,
    studentName: student.name,
    department : student.department,
    totalFees,
    amountPaid,
    remaining  : remaining < 0 ? 0 : remaining,
    status,
    date
  });

  showFees();
}

function deleteFee(index) {
  fees.splice(index, 1);
  showFees();
}

function renderFeesTable() {
  const tbody = document.getElementById("feesTableBody");
  if (!tbody) return;

  if (fees.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="6">No fee records yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = fees.map((f, i) => `
    <tr>
      <td style="font-weight:500">${f.studentName}<br><span style="font-size:11px;color:#9ca3af">${f.studentId}</span></td>
      <td>$${f.totalFees}</td>
      <td style="color:#059669;font-weight:500">$${f.amountPaid}</td>
      <td style="color:${f.remaining > 0 ? '#dc2626' : '#059669'};font-weight:500">$${f.remaining}</td>
      <td><span class="badge ${f.status === 'Cleared' ? 'badge-teal' : f.status === 'Pending' ? 'badge-amber' : 'badge-coral'}">${f.status}</span></td>
      <td><button class="btn-delete" onclick="deleteFee(${i})">Remove</button></td>
    </tr>
  `).join("");
}




/* ========================================================
   STUDENT PORTAL — view-only, scoped to currentUser.studentId
   ======================================================== */

function getCurrentStudent() {
  if (!currentUser || currentUser.role !== "student") return null;
  return students.find(s => s.id === currentUser.studentId) || null;
}

function showStudentDashboard() {
  setActive("nav-student-dashboard");
  document.getElementById("topbar-title").textContent = "Dashboard";

  const student = getCurrentStudent();
  if (!student) return;

  const myAttendance = attendanceRecords.filter(r => r.studentId === student.id);
  const myResults    = results.filter(r => r.studentId === student.id);
  const myFee        = fees.find(f => f.studentId === student.id);

  const presentCount = myAttendance.filter(r => r.status === "Present").length;
  const attendanceRate = myAttendance.length > 0 ? Math.round((presentCount / myAttendance.length) * 100) : 0;

  const avgPercentage = myResults.length > 0
    ? Math.round(myResults.reduce((sum, r) => sum + r.percentage, 0) / myResults.length)
    : 0;

  document.getElementById("content-area").innerHTML = `
    <div class="page-title">Welcome back, ${student.name} 👋</div>
    <div class="page-sub">Student ID: <strong>${student.id}</strong> &nbsp;•&nbsp; ${student.department} — ${student.year}</div>

    <div class="stat-grid">
      <div class="stat-card teal">
        <div class="stat-icon">📋</div>
        <div class="stat-label">Attendance Rate</div>
        <div class="stat-value">${attendanceRate}%</div>
      </div>
      <div class="stat-card purple">
        <div class="stat-icon">📊</div>
        <div class="stat-label">Average Score</div>
        <div class="stat-value">${avgPercentage}%</div>
      </div>
      <div class="stat-card amber">
        <div class="stat-icon">📁</div>
        <div class="stat-label">Subjects Recorded</div>
        <div class="stat-value">${myResults.length}</div>
      </div>
      <div class="stat-card coral">
        <div class="stat-icon">💰</div>
        <div class="stat-label">Fee Status</div>
        <div class="stat-value" style="font-size:18px">${myFee ? myFee.status : "No record"}</div>
      </div>
    </div>

    <div class="section-header">
      <h2>Profile</h2>
    </div>
    <div class="table-card">
      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Department</th><th>Year</th><th>Phone</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="badge badge-cyan">${student.id}</span></td>
            <td style="font-weight:500">${student.name}</td>
            <td>${student.department}</td>
            <td>${student.year}</td>
            <td>${student.phone}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function showMyAttendance() {
  setActive("nav-student-attendance");
  document.getElementById("topbar-title").textContent = "My Attendance";

  const student = getCurrentStudent();
  if (!student) return;

  const myRecords = attendanceRecords.filter(r => r.studentId === student.id);
  const presentCount = myRecords.filter(r => r.status === "Present").length;
  const absentCount  = myRecords.filter(r => r.status === "Absent").length;
  const rate = myRecords.length > 0 ? Math.round((presentCount / myRecords.length) * 100) : 0;

  document.getElementById("content-area").innerHTML = `
    <div class="page-title">My Attendance</div>
    <div class="page-sub">Your attendance history across all classes.</div>

    <div class="att-summary-grid" style="margin-bottom:24px">
      <div class="att-card green"><div class="att-icon">✅</div><div class="att-label">Present</div><div class="att-value">${presentCount}</div></div>
      <div class="att-card red"><div class="att-icon">❌</div><div class="att-label">Absent</div><div class="att-value">${absentCount}</div></div>
      <div class="att-card blue"><div class="att-icon">📋</div><div class="att-label">Total Marked</div><div class="att-value">${myRecords.length}</div></div>
      <div class="att-card purple"><div class="att-icon">📊</div><div class="att-label">Attendance Rate</div><div class="att-value">${rate}%</div></div>
    </div>

    <div class="section-header">
      <h2>Records <span style="font-weight:400;color:#9ca3af;font-size:13px">(${myRecords.length})</span></h2>
    </div>

    <div class="table-card">
      <table>
        <thead>
          <tr><th>Date</th><th>Department</th><th>Teacher</th><th>Status</th></tr>
        </thead>
        <tbody id="myAttendanceTableBody"></tbody>
      </table>
    </div>
  `;

  const tbody = document.getElementById("myAttendanceTableBody");
  if (myRecords.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="4">No attendance records found.</td></tr>`;
    return;
  }

  tbody.innerHTML = myRecords.map(r => `
    <tr>
      <td>${r.date}</td>
      <td>${r.department}</td>
      <td>${r.teacher}</td>
      <td><span class="badge ${r.status === 'Present' ? 'badge-teal' : 'badge-coral'}">${r.status === 'Present' ? '✅ Present' : '❌ Absent'}</span></td>
    </tr>
  `).join("");
}

function showMyResults() {
  setActive("nav-student-results");
  document.getElementById("topbar-title").textContent = "My Results";

  const student = getCurrentStudent();
  if (!student) return;

  const myResults = results.filter(r => r.studentId === student.id);
  const avgPercentage = myResults.length > 0
    ? Math.round(myResults.reduce((sum, r) => sum + r.percentage, 0) / myResults.length)
    : 0;

  document.getElementById("content-area").innerHTML = `
    <div class="page-title">My Results</div>
    <div class="page-sub">Your grades and marks by subject.</div>

    <div class="stat-grid" style="margin-bottom:24px">
      <div class="stat-card purple">
        <div class="stat-icon">📊</div>
        <div class="stat-label">Average Score</div>
        <div class="stat-value">${avgPercentage}%</div>
      </div>
      <div class="stat-card teal">
        <div class="stat-icon">📁</div>
        <div class="stat-label">Subjects</div>
        <div class="stat-value">${myResults.length}</div>
      </div>
    </div>

    <div class="section-header">
      <h2>Subject results <span style="font-weight:400;color:#9ca3af;font-size:13px">(${myResults.length})</span></h2>
    </div>

    <div class="table-card">
      <table>
        <thead>
          <tr><th>Subject</th><th>Marks</th><th>Grade</th></tr>
        </thead>
        <tbody id="myResultsTableBody"></tbody>
      </table>
    </div>
  `;

  const tbody = document.getElementById("myResultsTableBody");
  if (myResults.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="3">No results added yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = myResults.map(r => `
    <tr>
      <td style="font-weight:500">${r.subject}</td>
      <td>${r.marks}/${r.total} <span style="color:#9ca3af;font-size:11px">(${r.percentage}%)</span></td>
      <td><span class="badge ${r.grade === 'A+' || r.grade === 'A' ? 'badge-teal' : r.grade === 'B' || r.grade === 'C' ? 'badge-amber' : 'badge-coral'}">${r.grade}</span></td>
    </tr>
  `).join("");
}

function showMyFees() {
  setActive("nav-student-fees");
  document.getElementById("topbar-title").textContent = "My Fees";

  const student = getCurrentStudent();
  if (!student) return;

  const myFee = fees.find(f => f.studentId === student.id);

  document.getElementById("content-area").innerHTML = `
    <div class="page-title">My Fees</div>
    <div class="page-sub">Your fee payment status.</div>

    <div class="section-header">
      <h2>Payment record</h2>
    </div>

    <div class="table-card">
      <table>
        <thead>
          <tr><th>Total Fees</th><th>Paid</th><th>Remaining</th><th>Status</th></tr>
        </thead>
        <tbody id="myFeesTableBody"></tbody>
      </table>
    </div>
  `;

  const tbody = document.getElementById("myFeesTableBody");
  if (!myFee) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="4">No fee record found.</td></tr>`;
    return;
  }

  tbody.innerHTML = `
    <tr>
      <td>$${myFee.totalFees}</td>
      <td style="color:#059669;font-weight:500">$${myFee.amountPaid}</td>
      <td style="color:${myFee.remaining > 0 ? '#dc2626' : '#059669'};font-weight:500">$${myFee.remaining}</td>
      <td><span class="badge ${myFee.status === 'Cleared' ? 'badge-teal' : myFee.status === 'Pending' ? 'badge-amber' : 'badge-coral'}">${myFee.status}</span></td>
    </tr>
  `;
}



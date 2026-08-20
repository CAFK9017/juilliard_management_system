/* ============================================
   JUILLIARD ACADEMY - DATA.JS
   Demo Data and Service Layer
   ============================================ */

const Data = {
  seed() {
    if (Storage.get(Storage.KEYS.SETTINGS, null)) return;

    Storage.set(Storage.KEYS.SETTINGS, {
      schoolName: 'Juilliard Academy',
      motto: 'EXPLORE • DISCOVER • SPARKLE',
      address: '15 Academic Avenue, Lagos, Nigeria',
      phone: '+234 1 234 5678',
      email: 'info@juilliard.edu',
      website: 'www.juilliard.edu',
      principal: 'Dr. Adeyemi',
      currencySymbol: '₦',
      currencyCode: 'NGN',
      academicYear: '2026/2027',
      currentTerm: 'Term 1',
      gradingScale: [
        { min: 80, max: 100, grade: 'A', remark: 'Excellent' },
        { min: 70, max: 79, grade: 'B', remark: 'Very Good' },
        { min: 60, max: 69, grade: 'C', remark: 'Good' },
        { min: 50, max: 59, grade: 'D', remark: 'Pass' },
        { min: 40, max: 49, grade: 'E', remark: 'Weak Pass' },
        { min: 0, max: 39, grade: 'F', remark: 'Fail' }
      ],
      attendanceThreshold: 75,
      theme: 'light'
    });

    this.seedClasses();
    this.seedSubjects();
    this.seedTeachers();
    this.seedParents();
    this.seedStudents();
    this.seedEnrollments();
    this.seedAttendance();
    this.seedResults();
    this.seedAssignments();
    this.seedTimetable();
    this.seedExams();
    this.seedAdmissions();
    this.seedFees();
    this.seedPayments();
    this.seedBooks();
    this.seedLoans();
    this.seedAnnouncements();
    this.seedEvents();
    this.seedAchievements();
    this.seedNotifications();
    this.seedAuditLogs();
  },

  seedClasses() {
    const classes = [
      { id: 'G7A', name: 'Grade 7A', grade: 7, classTeacher: 'T001', room: 'Room 101', subjects: ['Mathematics', 'English', 'Biology', 'Physics', 'ICT', 'Music'] },
      { id: 'G7B', name: 'Grade 7B', grade: 7, classTeacher: 'T002', room: 'Room 102', subjects: ['Mathematics', 'English', 'Biology', 'Chemistry', 'ICT', 'Art'] },
      { id: 'G8A', name: 'Grade 8A', grade: 8, classTeacher: 'T003', room: 'Room 201', subjects: ['Mathematics', 'English', 'Biology', 'Physics', 'Computer Science', 'Geography'] },
      { id: 'G8B', name: 'Grade 8B', grade: 8, classTeacher: 'T004', room: 'Room 202', subjects: ['Mathematics', 'English', 'Chemistry', 'Physics', 'ICT', 'History'] },
      { id: 'G9A', name: 'Grade 9A', grade: 9, classTeacher: 'T005', room: 'Room 301', subjects: ['Mathematics', 'English', 'Biology', 'Chemistry', 'Physics', 'Computer Science'] },
      { id: 'G9B', name: 'Grade 9B', grade: 9, classTeacher: 'T006', room: 'Room 302', subjects: ['Mathematics', 'English', 'Biology', 'Geography', 'History', 'Physical Education'] }
    ];
    Storage.set(Storage.KEYS.CLASSES, classes);
  },

  seedSubjects() {
    const subjects = [
      { id: 'MATH', name: 'Mathematics', code: 'MATH' },
      { id: 'ENG', name: 'English', code: 'ENG' },
      { id: 'BIO', name: 'Biology', code: 'BIO' },
      { id: 'CHEM', name: 'Chemistry', code: 'CHEM' },
      { id: 'PHY', name: 'Physics', code: 'PHY' },
      { id: 'ICT', name: 'ICT', code: 'ICT' },
      { id: 'CS', name: 'Computer Science', code: 'CS' },
      { id: 'MUS', name: 'Music', code: 'MUS' },
      { id: 'ART', name: 'Art', code: 'ART' },
      { id: 'GEO', name: 'Geography', code: 'GEO' },
      { id: 'HIS', name: 'History', code: 'HIS' },
      { id: 'PE', name: 'Physical Education', code: 'PE' }
    ];
    Storage.set(Storage.KEYS.SUBJECTS, subjects);
  },

  seedTeachers() {
    const teachers = [
      { id: 'T001', staffId: 'STF001', firstName: 'Sarah', lastName: 'Williams', email: 'williams@juilliard.edu', phone: '+234 801 111 2222', department: 'Mathematics', subjects: ['Mathematics'], classes: ['G7A'], qualifications: 'B.Sc Mathematics, M.Ed', status: 'Active' },
      { id: 'T002', staffId: 'STF002', firstName: 'James', lastName: 'Okafor', email: 'okafor@juilliard.edu', phone: '+234 802 333 4444', department: 'English', subjects: ['English'], classes: ['G7B'], qualifications: 'B.A English, M.A Literature', status: 'Active' },
      { id: 'T003', staffId: 'STF003', firstName: 'Grace', lastName: 'Adebayo', email: 'adebayo@juilliard.edu', phone: '+234 803 555 6666', department: 'Science', subjects: ['Biology', 'Physics'], classes: ['G8A'], qualifications: 'B.Sc Biology, M.Sc Zoology', status: 'Active' },
      { id: 'T004', staffId: 'STF004', firstName: 'Michael', lastName: 'Eze', email: 'eze@juilliard.edu', phone: '+234 804 777 8888', department: 'Science', subjects: ['Chemistry', 'Physics'], classes: ['G8B'], qualifications: 'B.Sc Chemistry, Ph.D', status: 'Active' },
      { id: 'T005', staffId: 'STF005', firstName: 'Amina', lastName: 'Bello', email: 'bello@juilliard.edu', phone: '+234 805 999 0000', department: 'Science', subjects: ['Biology', 'Chemistry'], classes: ['G9A'], qualifications: 'B.Sc Biochemistry', status: 'Active' },
      { id: 'T006', staffId: 'STF006', firstName: 'Chidi', lastName: 'Nwosu', email: 'nwosu@juilliard.edu', phone: '+234 806 222 3333', department: 'Arts', subjects: ['History', 'Geography'], classes: ['G9B'], qualifications: 'B.A History, M.A', status: 'Active' },
      { id: 'T007', staffId: 'STF007', firstName: 'Funke', lastName: 'Adeleke', email: 'adeleke@juilliard.edu', phone: '+234 807 444 5555', department: 'ICT', subjects: ['ICT', 'Computer Science'], classes: ['G7A', 'G8A'], qualifications: 'B.Sc Computer Science', status: 'Active' },
      { id: 'T008', staffId: 'STF008', firstName: 'David', lastName: 'Osei', email: 'osei@juilliard.edu', phone: '+234 808 666 7777', department: 'Physical Education', subjects: ['Physical Education'], classes: ['G9A', 'G9B'], qualifications: 'B.Sc Sports Science', status: 'Active' }
    ];
    Storage.set(Storage.KEYS.TEACHERS, teachers);
  },

  seedParents() {
    const parents = [
      { id: 'P001', firstName: 'John', lastName: 'Johnson', email: 'john@juilliard.edu', phone: '+234 901 111 2222', address: '12 Oak Street, Lagos', relationship: 'Father', status: 'Active' },
      { id: 'P002', firstName: 'Mary', lastName: 'Johnson', email: 'mary@juilliard.edu', phone: '+234 901 333 4444', address: '12 Oak Street, Lagos', relationship: 'Mother', status: 'Active' },
      { id: 'P003', firstName: 'Emeka', lastName: 'Okafor', email: 'emeka@juilliard.edu', phone: '+234 902 555 6666', address: '34 Palm Avenue, Lagos', relationship: 'Father', status: 'Active' },
      { id: 'P004', firstName: 'Ngozi', lastName: 'Okafor', email: 'ngozi@juilliard.edu', phone: '+234 902 777 8888', address: '34 Palm Avenue, Lagos', relationship: 'Mother', status: 'Active' },
      { id: 'P005', firstName: 'Adebayo', lastName: 'Adeyemi', email: 'adeyemi@juilliard.edu', phone: '+234 903 999 0000', address: '56 Cedar Road, Lagos', relationship: 'Father', status: 'Active' },
      { id: 'P006', firstName: 'Fatima', lastName: 'Adeyemi', email: 'fatima@juilliard.edu', phone: '+234 903 111 2222', address: '56 Cedar Road, Lagos', relationship: 'Mother', status: 'Active' },
      { id: 'P007', firstName: 'Ibrahim', lastName: 'Musa', email: 'ibrahim@juilliard.edu', phone: '+234 904 333 4444', address: '78 Maple Street, Lagos', relationship: 'Father', status: 'Active' },
      { id: 'P008', firstName: 'Aisha', lastName: 'Musa', email: 'aisha@juilliard.edu', phone: '+234 904 555 6666', address: '78 Maple Street, Lagos', relationship: 'Mother', status: 'Active' }
    ];
    Storage.set(Storage.KEYS.PARENTS, parents);
  },

  seedStudents() {
    const students = [
      { id: 'JA001', admissionNumber: 'ADM001', firstName: 'Alex', middleName: '', lastName: 'Johnson', dateOfBirth: '2012-05-14', gender: 'Male', classId: 'G8A', house: 'Red House', parentId: 'P001', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA002', admissionNumber: 'ADM002', firstName: 'Sophia', middleName: '', lastName: 'Johnson', dateOfBirth: '2014-08-22', gender: 'Female', classId: 'G6A', house: 'Blue House', parentId: 'P001', email: '', phone: '', address: '', admissionDate: '2025-09-01', status: 'Active' },
      { id: 'JA003', admissionNumber: 'ADM003', firstName: 'Chidi', middleName: '', lastName: 'Okafor', dateOfBirth: '2012-03-10', gender: 'Male', classId: 'G8A', house: 'Green House', parentId: 'P003', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA004', admissionNumber: 'ADM004', firstName: 'Amara', middleName: '', lastName: 'Okafor', dateOfBirth: '2014-11-05', gender: 'Female', classId: 'G6A', house: 'Yellow House', parentId: 'P003', email: '', phone: '', address: '', admissionDate: '2025-09-01', status: 'Active' },
      { id: 'JA005', admissionNumber: 'ADM005', firstName: 'Kunle', middleName: '', lastName: 'Adeyemi', dateOfBirth: '2011-12-18', gender: 'Male', classId: 'G9A', house: 'Red House', parentId: 'P005', email: '', phone: '', address: '', admissionDate: '2023-09-01', status: 'Active' },
      { id: 'JA006', admissionNumber: 'ADM006', firstName: 'Zainab', middleName: '', lastName: 'Adeyemi', dateOfBirth: '2011-07-30', gender: 'Female', classId: 'G9A', house: 'Blue House', parentId: 'P005', email: '', phone: '', address: '', admissionDate: '2023-09-01', status: 'Active' },
      { id: 'JA007', admissionNumber: 'ADM007', firstName: 'Tunde', middleName: '', lastName: 'Musa', dateOfBirth: '2013-01-25', gender: 'Male', classId: 'G7A', house: 'Green House', parentId: 'P007', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA008', admissionNumber: 'ADM008', firstName: 'Hauwa', middleName: '', lastName: 'Musa', dateOfBirth: '2013-09-12', gender: 'Female', classId: 'G7A', house: 'Yellow House', parentId: 'P007', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA009', admissionNumber: 'ADM009', firstName: 'Emeka', middleName: '', lastName: 'Eze', dateOfBirth: '2012-06-08', gender: 'Male', classId: 'G8B', house: 'Red House', parentId: 'P002', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA010', admissionNumber: 'ADM010', firstName: 'Nneka', middleName: '', lastName: 'Eze', dateOfBirth: '2014-04-15', gender: 'Female', classId: 'G6A', house: 'Blue House', parentId: 'P002', email: '', phone: '', address: '', admissionDate: '2025-09-01', status: 'Active' },
      { id: 'JA011', admissionNumber: 'ADM011', firstName: 'Oluwaseun', middleName: '', lastName: 'Bakare', dateOfBirth: '2012-10-20', gender: 'Male', classId: 'G8A', house: 'Green House', parentId: 'P004', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA012', admissionNumber: 'ADM012', firstName: 'Chiamaka', middleName: '', lastName: 'Bakare', dateOfBirth: '2013-02-14', gender: 'Female', classId: 'G7B', house: 'Yellow House', parentId: 'P004', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA013', admissionNumber: 'ADM013', firstName: 'Yusuf', middleName: '', lastName: 'Ali', dateOfBirth: '2011-09-05', gender: 'Male', classId: 'G9B', house: 'Red House', parentId: 'P006', email: '', phone: '', address: '', admissionDate: '2023-09-01', status: 'Active' },
      { id: 'JA014', admissionNumber: 'ADM014', firstName: 'Halima', middleName: '', lastName: 'Ali', dateOfBirth: '2011-03-22', gender: 'Female', classId: 'G9B', house: 'Blue House', parentId: 'P006', email: '', phone: '', address: '', admissionDate: '2023-09-01', status: 'Active' },
      { id: 'JA015', admissionNumber: 'ADM015', firstName: 'Blessing', middleName: '', lastName: 'Obi', dateOfBirth: '2013-11-30', gender: 'Female', classId: 'G7B', house: 'Green House', parentId: 'P008', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA016', admissionNumber: 'ADM016', firstName: 'Daniel', middleName: '', lastName: 'Obi', dateOfBirth: '2013-05-08', gender: 'Male', classId: 'G7B', house: 'Yellow House', parentId: 'P008', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA017', admissionNumber: 'ADM017', firstName: 'Favour', middleName: '', lastName: 'Chukwu', dateOfBirth: '2012-07-14', gender: 'Female', classId: 'G8B', house: 'Red House', parentId: 'P001', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA018', admissionNumber: 'ADM018', firstName: 'Promise', middleName: '', lastName: 'Chukwu', dateOfBirth: '2012-12-03', gender: 'Male', classId: 'G8B', house: 'Blue House', parentId: 'P001', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA019', admissionNumber: 'ADM019', firstName: 'Esther', middleName: '', lastName: 'Adedeji', dateOfBirth: '2011-04-18', gender: 'Female', classId: 'G9A', house: 'Green House', parentId: 'P003', email: '', phone: '', address: '', admissionDate: '2023-09-01', status: 'Active' },
      { id: 'JA020', admissionNumber: 'ADM020', firstName: 'Joshua', middleName: '', lastName: 'Adedeji', dateOfBirth: '2011-08-25', gender: 'Male', classId: 'G9A', house: 'Yellow House', parentId: 'P003', email: '', phone: '', address: '', admissionDate: '2023-09-01', status: 'Active' },
      { id: 'JA021', admissionNumber: 'ADM021', firstName: 'Precious', middleName: '', lastName: 'Oluwole', dateOfBirth: '2013-06-11', gender: 'Female', classId: 'G7A', house: 'Red House', parentId: 'P005', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA022', admissionNumber: 'ADM022', firstName: 'Samuel', middleName: '', lastName: 'Oluwole', dateOfBirth: '2013-10-02', gender: 'Male', classId: 'G7A', house: 'Blue House', parentId: 'P005', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA023', admissionNumber: 'ADM023', firstName: 'Ruth', middleName: '', lastName: 'Ibrahim', dateOfBirth: '2012-02-28', gender: 'Female', classId: 'G8A', house: 'Green House', parentId: 'P007', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA024', admissionNumber: 'ADM024', firstName: 'Isaac', middleName: '', lastName: 'Ibrahim', dateOfBirth: '2012-09-17', gender: 'Male', classId: 'G8A', house: 'Yellow House', parentId: 'P007', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA025', admissionNumber: 'ADM025', firstName: 'Mercy', middleName: '', lastName: 'Sule', dateOfBirth: '2013-03-09', gender: 'Female', classId: 'G7B', house: 'Red House', parentId: 'P002', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA026', admissionNumber: 'ADM026', firstName: 'Elijah', middleName: '', lastName: 'Sule', dateOfBirth: '2013-08-21', gender: 'Male', classId: 'G7B', house: 'Blue House', parentId: 'P002', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA027', admissionNumber: 'ADM027', firstName: 'Victoria', middleName: '', lastName: 'Ogun', dateOfBirth: '2011-05-13', gender: 'Female', classId: 'G9B', house: 'Green House', parentId: 'P004', email: '', phone: '', address: '', admissionDate: '2023-09-01', status: 'Active' },
      { id: 'JA028', admissionNumber: 'ADM028', firstName: 'Peter', middleName: '', lastName: 'Ogun', dateOfBirth: '2011-11-28', gender: 'Male', classId: 'G9B', house: 'Yellow House', parentId: 'P004', email: '', phone: '', address: '', admissionDate: '2023-09-01', status: 'Active' },
      { id: 'JA029', admissionNumber: 'ADM029', firstName: 'Cynthia', middleName: '', lastName: 'Adeyemi', dateOfBirth: '2012-01-16', gender: 'Female', classId: 'G8B', house: 'Red House', parentId: 'P006', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA030', admissionNumber: 'ADM030', firstName: 'Gabriel', middleName: '', lastName: 'Adeyemi', dateOfBirth: '2012-06-23', gender: 'Male', classId: 'G8B', house: 'Blue House', parentId: 'P006', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA031', admissionNumber: 'ADM031', firstName: 'Faith', middleName: '', lastName: 'Adeyemi', dateOfBirth: '2013-04-07', gender: 'Female', classId: 'G7A', house: 'Green House', parentId: 'P006', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA032', admissionNumber: 'ADM032', firstName: 'Isaiah', middleName: '', lastName: 'Musa', dateOfBirth: '2013-12-14', gender: 'Male', classId: 'G7A', house: 'Yellow House', parentId: 'P008', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA033', admissionNumber: 'ADM033', firstName: 'Gloria', middleName: '', lastName: 'Musa', dateOfBirth: '2012-10-09', gender: 'Female', classId: 'G8A', house: 'Red House', parentId: 'P008', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA034', admissionNumber: 'ADM034', firstName: 'Richard', middleName: '', lastName: 'Musa', dateOfBirth: '2012-04-22', gender: 'Male', classId: 'G8A', house: 'Blue House', parentId: 'P008', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA035', admissionNumber: 'ADM035', firstName: 'Stephanie', middleName: '', lastName: 'Eze', dateOfBirth: '2013-01-31', gender: 'Female', classId: 'G7B', house: 'Green House', parentId: 'P002', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA036', admissionNumber: 'ADM036', firstName: 'Andrew', middleName: '', lastName: 'Eze', dateOfBirth: '2013-07-19', gender: 'Male', classId: 'G7B', house: 'Yellow House', parentId: 'P002', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA037', admissionNumber: 'ADM037', firstName: 'Oluchi', middleName: '', lastName: 'Okafor', dateOfBirth: '2011-06-26', gender: 'Female', classId: 'G9A', house: 'Red House', parentId: 'P004', email: '', phone: '', address: '', admissionDate: '2023-09-01', status: 'Active' },
      { id: 'JA038', admissionNumber: 'ADM038', firstName: 'Obinna', middleName: '', lastName: 'Okafor', dateOfBirth: '2011-02-11', gender: 'Male', classId: 'G9A', house: 'Blue House', parentId: 'P004', email: '', phone: '', address: '', admissionDate: '2023-09-01', status: 'Active' },
      { id: 'JA039', admissionNumber: 'ADM039', firstName: 'Rebecca', middleName: '', lastName: 'Johnson', dateOfBirth: '2013-05-16', gender: 'Female', classId: 'G7A', house: 'Green House', parentId: 'P001', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' },
      { id: 'JA040', admissionNumber: 'ADM040', firstName: 'Matthew', middleName: '', lastName: 'Johnson', dateOfBirth: '2013-09-28', gender: 'Male', classId: 'G7A', house: 'Yellow House', parentId: 'P001', email: '', phone: '', address: '', admissionDate: '2024-09-01', status: 'Active' }
    ];
    Storage.set(Storage.KEYS.STUDENTS, students);
  },

  seedEnrollments() {
    const students = Storage.get(Storage.KEYS.STUDENTS, []);
    const enrollments = students.map(s => ({
      id: `ENR${s.id.replace('JA', '')}`,
      studentId: s.id,
      classId: s.classId,
      academicYear: '2026/2027',
      term: 'Term 1',
      enrollmentDate: s.admissionDate
    }));
    Storage.set(Storage.KEYS.ENROLLMENTS, enrollments);
  },

  seedAttendance() {
    const students = Storage.get(Storage.KEYS.STUDENTS, []);
    const attendance = [];
    const statuses = ['Present', 'Present', 'Present', 'Present', 'Present', 'Absent', 'Late', 'Excused'];
    const today = new Date();
    for (let i = 0; i < 20; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      students.forEach(s => {
        if (Math.random() > 0.3) {
          attendance.push({
            id: `ATT${String(i).padStart(3, '0')}${String(students.indexOf(s)).padStart(3, '0')}`,
            studentId: s.id,
            classId: s.classId,
            date: dateStr,
            status: statuses[Math.floor(Math.random() * statuses.length)],
            note: ''
          });
        }
      });
    }
    Storage.set(Storage.KEYS.ATTENDANCE, attendance);
  },

  seedResults() {
    const students = Storage.get(Storage.KEYS.STUDENTS, []);
    const subjects = Storage.get(Storage.KEYS.SUBJECTS, []);
    const results = [];
    students.forEach(s => {
      subjects.forEach(sub => {
        if (Math.random() > 0.4) {
          const ca = Math.floor(Math.random() * 40) + 1;
          const exam = Math.floor(Math.random() * 60) + 1;
          const total = ca + exam;
          const gradeInfo = Utils.calculateGrade(total);
          results.push({
            id: `RES${Utils.generateId('').slice(0, 4)}`,
            studentId: s.id,
            subjectId: sub.id,
            classId: s.classId,
            academicYear: '2026/2027',
            term: 'Term 1',
            continuousAssessment: ca,
            examination: exam,
            total: total,
            grade: gradeInfo.grade,
            remark: gradeInfo.remark,
            status: 'Published'
          });
        }
      });
    });
    Storage.set(Storage.KEYS.RESULTS, results);
  },

  seedAssignments() {
    const assignments = [
      { id: 'ASN001', title: 'Mathematics Algebra Worksheet', description: 'Complete exercises 1-20 on algebraic expressions.', subjectId: 'MATH', classId: 'G8A', teacherId: 'T001', dueDate: '2026-08-25', maxScore: 20, status: 'Pending', createdAt: '2026-08-18' },
      { id: 'ASN002', title: 'English Essay: My Hero', description: 'Write a 500-word essay about your personal hero.', subjectId: 'ENG', classId: 'G8A', teacherId: 'T002', dueDate: '2026-08-22', maxScore: 30, status: 'Pending', createdAt: '2026-08-15' },
      { id: 'ASN003', title: 'Biology Lab Report', description: 'Submit your microscope lab observation report.', subjectId: 'BIO', classId: 'G8A', teacherId: 'T003', dueDate: '2026-08-28', maxScore: 25, status: 'Pending', createdAt: '2026-08-20' },
      { id: 'ASN004', title: 'Physics Problem Set', description: 'Solve the motion problems from chapter 4.', subjectId: 'PHY', classId: 'G9A', teacherId: 'T004', dueDate: '2026-08-30', maxScore: 25, status: 'Pending', createdAt: '2026-08-19' },
      { id: 'ASN005', title: 'Computer Science Project', description: 'Build a simple calculator in Python.', subjectId: 'CS', classId: 'G9A', teacherId: 'T007', dueDate: '2026-09-05', maxScore: 50, status: 'Pending', createdAt: '2026-08-21' }
    ];
    Storage.set(Storage.KEYS.ASSIGNMENTS, assignments);
  },

  seedTimetable() {
    const timetable = {};
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
    const times = ['08:00', '09:00', '10:00', '11:00', '12:00'];
    days.forEach(day => {
      timetable[day] = {};
      times.forEach(time => {
        timetable[day][time] = null;
      });
    });
    timetable.monday['08:00'] = { classId: 'G8A', subjectId: 'MATH', teacherId: 'T001', room: 'Room 201' };
    timetable.monday['09:00'] = { classId: 'G8A', subjectId: 'ENG', teacherId: 'T002', room: 'Room 201' };
    timetable.monday['10:00'] = { classId: 'G8A', subjectId: 'BIO', teacherId: 'T003', room: 'Room 201' };
    timetable.tuesday['08:00'] = { classId: 'G8A', subjectId: 'PHY', teacherId: 'T004', room: 'Room 201' };
    timetable.tuesday['09:00'] = { classId: 'G8A', subjectId: 'CS', teacherId: 'T007', room: 'Room 201' };
    timetable.wednesday['08:00'] = { classId: 'G8A', subjectId: 'MATH', teacherId: 'T001', room: 'Room 201' };
    timetable.wednesday['09:00'] = { classId: 'G8A', subjectId: 'ICT', teacherId: 'T007', room: 'Lab 1' };
    timetable.thursday['08:00'] = { classId: 'G8A', subjectId: 'ENG', teacherId: 'T002', room: 'Room 201' };
    timetable.friday['08:00'] = { classId: 'G8A', subjectId: 'BIO', teacherId: 'T003', room: 'Room 201' };
    Storage.set(Storage.KEYS.TIMETABLE, timetable);
  },

  seedExams() {
    const exams = [
      { id: 'EX001', name: 'Mid-Term Examination', classId: 'G8A', subjectId: 'MATH', date: '2026-09-15', startTime: '08:00', endTime: '10:00', venue: 'Room 201', invigilator: 'T001', instructions: 'Bring calculator and writing materials. No mobile phones allowed.', status: 'Scheduled' },
      { id: 'EX002', name: 'Mid-Term Examination', classId: 'G8A', subjectId: 'ENG', date: '2026-09-16', startTime: '08:00', endTime: '10:00', venue: 'Room 201', invigilator: 'T002', instructions: 'Essay questions. Blue ink only.', status: 'Scheduled' },
      { id: 'EX003', name: 'Mid-Term Examination', classId: 'G9A', subjectId: 'PHY', date: '2026-09-18', startTime: '10:00', endTime: '12:00', venue: 'Physics Lab', invigilator: 'T004', instructions: 'Formulae sheet provided.', status: 'Scheduled' },
      { id: 'EX004', name: 'Final Examination', classId: 'G8A', subjectId: 'BIO', date: '2026-10-20', startTime: '08:00', endTime: '10:00', venue: 'Room 201', invigilator: 'T003', instructions: 'Practical component included.', status: 'Scheduled' }
    ];
    Storage.set(Storage.KEYS.EXAMS, exams);
  },

  seedAdmissions() {
    const admissions = [
      { id: 'ADM001', firstName: 'New', middleName: '', lastName: 'Applicant', dateOfBirth: '2013-05-20', gender: 'Male', desiredClass: 'G7A', parentName: 'Parent Name', parentPhone: '+234 900 000 0000', parentEmail: 'parent@email.com', previousSchool: 'Springfield Elementary', status: 'Under Review', appliedDate: '2026-08-01' },
      { id: 'ADM002', firstName: 'Another', middleName: '', lastName: 'Applicant', dateOfBirth: '2012-11-15', gender: 'Female', desiredClass: 'G8A', parentName: 'Parent Name', parentPhone: '+234 900 000 0001', parentEmail: 'parent2@email.com', previousSchool: 'Greenfield Academy', status: 'Accepted', appliedDate: '2026-07-15' }
    ];
    Storage.set(Storage.KEYS.ADMISSIONS, admissions);
  },

  seedFees() {
    const students = Storage.get(Storage.KEYS.STUDENTS, []);
    const feeCategories = ['Tuition', 'Registration', 'Examination', 'Activities', 'Technology'];
    const fees = [];
    students.forEach(s => {
      feeCategories.forEach(cat => {
        const amount = cat === 'Tuition' ? 150000 : cat === 'Registration' ? 25000 : cat === 'Examination' ? 15000 : cat === 'Activities' ? 10000 : 20000;
        fees.push({
          id: `FEE${s.id.replace('JA', '')}${cat.substring(0, 3).toUpperCase()}`,
          studentId: s.id,
          category: cat,
          amount: amount,
          academicYear: '2026/2027',
          term: 'Term 1',
          dueDate: '2026-09-01',
          status: 'Pending'
        });
      });
    });
    Storage.set(Storage.KEYS.FEES, fees);
  },

  seedPayments() {
    const students = Storage.get(Storage.KEYS.STUDENTS, []);
    const payments = [];
    students.slice(0, 15).forEach(s => {
      payments.push({
        id: `PAY${s.id.replace('JA', '')}`,
        studentId: s.id,
        amount: 50000 + Math.floor(Math.random() * 100000),
        method: ['Cash', 'Bank Transfer', 'Card'][Math.floor(Math.random() * 3)],
        date: new Date(Date.now() - Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0],
        reference: `TRX${Math.floor(Math.random() * 9000) + 1000}`,
        note: 'Term 1 payment',
        feeId: ''
      });
    });
    Storage.set(Storage.KEYS.PAYMENTS, payments);
  },

  seedBooks() {
    const books = [
      { id: 'BK001', title: 'Mathematics Made Easy', author: 'Dr. Smith', category: 'Mathematics', publisher: 'EduPress', isbn: '978-001-001', quantity: 10, available: 7, shelf: 'A1', condition: 'Good' },
      { id: 'BK002', title: 'English Grammar Fundamentals', author: 'Mrs. Brown', category: 'English', publisher: 'LitWorld', isbn: '978-002-002', quantity: 15, available: 12, shelf: 'B2', condition: 'New' },
      { id: 'BK003', title: 'Biology: The Living World', author: 'Prof. Green', category: 'Biology', publisher: 'SciencePub', isbn: '978-003-003', quantity: 8, available: 5, shelf: 'C1', condition: 'Good' },
      { id: 'BK004', title: 'Chemistry Basics', author: 'Dr. White', category: 'Chemistry', publisher: 'SciencePub', isbn: '978-004-004', quantity: 6, available: 4, shelf: 'C2', condition: 'Good' },
      { id: 'BK005', title: 'Physics for Beginners', author: 'Prof. Black', category: 'Physics', publisher: 'EduPress', isbn: '978-005-005', quantity: 7, available: 6, shelf: 'C3', condition: 'New' },
      { id: 'BK006', title: 'Introduction to Computers', author: 'Ms. Tech', category: 'Computer Science', publisher: 'TechBooks', isbn: '978-006-006', quantity: 12, available: 10, shelf: 'D1', condition: 'Good' },
      { id: 'BK007', title: 'World History', author: 'Dr. Historic', category: 'History', publisher: 'HistoryPress', isbn: '978-007-007', quantity: 9, available: 8, shelf: 'E1', condition: 'Good' },
      { id: 'BK008', title: 'Geography Now', author: 'Prof. Maps', category: 'Geography', publisher: 'EduPress', isbn: '978-008-008', quantity: 8, available: 7, shelf: 'E2', condition: 'New' },
      { id: 'BK009', title: 'Music Theory', author: 'Maestro Jones', category: 'Music', publisher: 'ArtsPub', isbn: '978-009-009', quantity: 5, available: 4, shelf: 'F1', condition: 'Good' },
      { id: 'BK010', title: 'Art and Design', author: 'Ms. Palette', category: 'Art', publisher: 'ArtsPub', isbn: '978-010-010', quantity: 6, available: 5, shelf: 'F2', condition: 'Good' },
      { id: 'BK011', title: 'Physical Education Guide', author: 'Coach Adams', category: 'Physical Education', publisher: 'SportsPub', isbn: '978-011-011', quantity: 10, available: 9, shelf: 'G1', condition: 'Good' },
      { id: 'BK012', title: 'Advanced Mathematics', author: 'Dr. Calculus', category: 'Mathematics', publisher: 'EduPress', isbn: '978-012-012', quantity: 5, available: 4, shelf: 'A2', condition: 'New' },
      { id: 'BK013', title: 'Creative Writing', author: 'Ms. Words', category: 'English', publisher: 'LitWorld', isbn: '978-013-013', quantity: 7, available: 6, shelf: 'B1', condition: 'Good' },
      { id: 'BK014', title: 'Environmental Science', author: 'Dr. Eco', category: 'Biology', publisher: 'SciencePub', isbn: '978-014-014', quantity: 6, available: 5, shelf: 'C4', condition: 'Good' },
      { id: 'BK015', title: 'Computer Programming', author: 'Mr. Code', category: 'Computer Science', publisher: 'TechBooks', isbn: '978-015-015', quantity: 8, available: 7, shelf: 'D2', condition: 'New' },
      { id: 'BK016', title: 'African History', author: 'Prof. Sankara', category: 'History', publisher: 'HistoryPress', isbn: '978-016-016', quantity: 5, available: 4, shelf: 'E3', condition: 'Good' },
      { id: 'BK017', title: 'Economics Basics', author: 'Dr. Market', category: 'Economics', publisher: 'EduPress', isbn: '978-017-017', quantity: 6, available: 5, shelf: 'H1', condition: 'Good' },
      { id: 'BK018', title: 'Drama and Theatre', author: 'Ms. Stage', category: 'Art', publisher: 'ArtsPub', isbn: '978-018-018', quantity: 4, available: 3, shelf: 'F3', condition: 'Good' },
      { id: 'BK019', title: 'Civic Education', author: 'Dr. Citizen', category: 'Civics', publisher: 'EduPress', isbn: '978-019-019', quantity: 8, available: 7, shelf: 'I1', condition: 'New' },
      { id: 'BK020', title: 'Agricultural Science', author: 'Mr. Farm', category: 'Agriculture', publisher: 'FarmPub', isbn: '978-020-020', quantity: 5, available: 4, shelf: 'J1', condition: 'Good' }
    ];
    Storage.set(Storage.KEYS.BOOKS, books);
  },

  seedLoans() {
    const students = Storage.get(Storage.KEYS.STUDENTS, []);
    const books = Storage.get(Storage.KEYS.BOOKS, []);
    const loans = [];
    students.slice(0, 10).forEach((s, i) => {
      const book = books[i % books.length];
      const borrowDate = new Date();
      borrowDate.setDate(borrowDate.getDate() - Math.floor(Math.random() * 14));
      const dueDate = new Date(borrowDate);
      dueDate.setDate(dueDate.getDate() + 14);
      loans.push({
        id: `LOAN${String(i + 1).padStart(3, '0')}`,
        studentId: s.id,
        bookId: book.id,
        borrowDate: borrowDate.toISOString().split('T')[0],
        dueDate: dueDate.toISOString().split('T')[0],
        returnDate: null,
        status: Utils.isOverdue(dueDate.toISOString().split('T')[0]) ? 'Overdue' : 'Borrowed'
      });
    });
    Storage.set(Storage.KEYS.LOANS, loans);
  },

  seedAnnouncements() {
    const announcements = [
      { id: 'ANN001', title: 'Welcome Back to School!', message: 'We are excited to welcome all students back for the 2026/2027 academic session. Classes resume on September 1st.', audience: 'Entire School', publishDate: '2026-08-15', expiryDate: '2026-09-15', priority: 'Important', createdBy: 'U001' },
      { id: 'ANN002', title: 'Science Fair Registration Open', message: 'Registration for the annual Science Fair is now open. Deadline is September 30th.', audience: 'Students', publishDate: '2026-08-18', expiryDate: '2026-09-30', priority: 'Normal', createdBy: 'U001' },
      { id: 'ANN003', title: 'Parent-Teacher Meeting', message: 'The next Parent-Teacher meeting will be held on September 20th at 10:00 AM in the assembly hall.', audience: 'Parents', publishDate: '2026-08-20', expiryDate: '2026-09-20', priority: 'Important', createdBy: 'U001' },
      { id: 'ANN004', title: 'New Library Hours', message: 'The library will now be open from 7:30 AM to 5:00 PM on weekdays.', audience: 'Entire School', publishDate: '2026-08-19', expiryDate: '2026-12-31', priority: 'Normal', createdBy: 'U007' }
    ];
    Storage.set(Storage.KEYS.ANNOUNCEMENTS, announcements);
  },

  seedEvents() {
    const events = [
      { id: 'EVT001', name: 'First Day of School', description: 'Welcome assembly and orientation for new students.', date: '2026-09-01', startTime: '08:00', endTime: '12:00', location: 'Assembly Hall', audience: 'Entire School', organizer: 'Administration' },
      { id: 'EVT002', name: 'Science Fair', description: 'Annual science exhibition and competition.', date: '2026-10-15', startTime: '09:00', endTime: '16:00', location: 'Science Block', audience: 'Students', organizer: 'Science Department' },
      { id: 'EVT003', name: 'Parent-Teacher Meeting', description: 'Termly parent-teacher consultation day.', date: '2026-09-20', startTime: '10:00', endTime: '14:00', location: 'Assembly Hall', audience: 'Parents', organizer: 'Administration' },
      { id: 'EVT004', name: 'Sports Day', description: 'Inter-house sports competition.', date: '2026-11-10', startTime: '08:00', endTime: '16:00', location: 'Sports Field', audience: 'Entire School', organizer: 'Sports Department' },
      { id: 'EVT005', name: 'Cultural Day', description: 'Celebration of cultural diversity with performances and food.', date: '2026-12-05', startTime: '10:00', endTime: '15:00', location: 'Assembly Hall', audience: 'Entire School', organizer: 'Cultural Committee' },
      { id: 'EVT006', name: 'End of Term Examination', description: 'Final examinations for Term 1.', date: '2026-12-10', startTime: '08:00', endTime: '16:00', location: 'Various', audience: 'Students', organizer: 'Academic Affairs' }
    ];
    Storage.set(Storage.KEYS.EVENTS, events);
  },

  seedAchievements() {
    const achievements = [
      { id: 'ACH001', studentId: 'JA001', title: 'Mathematics Competition', description: '1st Place in Inter-School Mathematics Competition', date: '2026-05-15', type: 'Academic', icon: '🏆' },
      { id: 'ACH002', studentId: 'JA003', title: 'Science Fair Winner', description: 'Best Science Project at Annual Science Fair', date: '2026-04-20', type: 'Academic', icon: '🔬' },
      { id: 'ACH003', studentId: 'JA005', title: 'Sportsmanship Award', description: 'Exemplary sportsmanship at Inter-House Sports', date: '2026-03-10', type: 'Sports', icon: '⚽' },
      { id: 'ACH004', studentId: 'JA006', title: 'Debate Champion', description: 'Winner of Senior Debate Competition', date: '2026-06-01', type: 'Academic', icon: '🎤' },
      { id: 'ACH005', studentId: 'JA021', title: 'Music Festival', description: 'Best Piano Performance at Music Festival', date: '2026-04-05', type: 'Music', icon: '🎵' }
    ];
    Storage.set(Storage.KEYS.ACHIEVEMENTS, achievements);
  },

  seedNotifications() {
    const notifications = [
      { id: 'NOTIF001', title: 'Welcome to Juilliard Academy', message: 'Your account has been created successfully.', type: 'System', read: false, timestamp: new Date().toISOString() },
      { id: 'NOTIF002', title: 'Science Fair Registration', message: 'Registration for the Science Fair is now open.', type: 'Announcement', read: false, timestamp: new Date(Date.now() - 86400000).toISOString() },
      { id: 'NOTIF003', title: 'Payment Received', message: 'Payment of ₦50,000 has been recorded for JA001.', type: 'Finance', read: true, timestamp: new Date(Date.now() - 172800000).toISOString() }
    ];
    Storage.set(Storage.KEYS.NOTIFICATIONS, notifications);
  },

  seedAuditLogs() {
    const logs = [
      { id: 'LOG001', userId: 'U001', action: 'Created student', entity: 'Student', entityId: 'JA001', timestamp: new Date(Date.now() - 86400000 * 5).toISOString(), details: 'Added new student Alex Johnson' },
      { id: 'LOG002', userId: 'U001', action: 'Created announcement', entity: 'Announcement', entityId: 'ANN001', timestamp: new Date(Date.now() - 86400000 * 3).toISOString(), details: 'Published welcome back announcement' },
      { id: 'LOG003', userId: 'U006', action: 'Recorded payment', entity: 'Payment', entityId: 'PAY001', timestamp: new Date(Date.now() - 86400000).toISOString(), details: 'Recorded payment for student JA001' }
    ];
    Storage.set(Storage.KEYS.AUDIT_LOGS, logs);
  }
};

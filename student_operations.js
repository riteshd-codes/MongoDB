// MongoDB Lab Assignment - student collection operations
// Run in mongosh:  mongosh < student_operations.js   (or paste commands one by one)

// 1. Create database and switch to it
use("college_db")

// 2. Create collection named student
db.createCollection("student")

// 3. Insert 5 student records
db.student.insertMany([
    {
        Student_Id: 1,
        Name: "Ritesh Devkant",
        Address: "Akurdi, Pune",
        contact_no: "9876543210",
        subjects: ["DBMS", "Java", "DSA"],
        percentage: 82.5
    },
    {
        Student_Id: 2,
        Name: "Aarti Patil",
        Address: "Nigdi, Pune",
        contact_no: "9823456789",
        subjects: ["Python", "SEPM", "DBMS"],
        percentage: 68.0
    },
    {
        Student_Id: 3,
        Name: "Sagar Jadhav",
        Address: "Chinchwad, Pune",
        contact_no: "9765432100",
        subjects: ["Java", "Networking"],
        percentage: 74.2
    },
    {
        Student_Id: 4,
        Name: "Neha Kulkarni",
        Address: "Wakad, Pune",
        contact_no: "9890123456",
        subjects: ["DSA", "Python", "SEPM"],
        percentage: 59.8
    },
    {
        Student_Id: 5,
        Name: "Omkar Shinde",
        Address: "Pimpri, Pune",
        contact_no: "9922334455",
        subjects: ["DBMS", "Web Technology"],
        percentage: 71.4
    }
])

// 4. Insert 1 more document with an additional field (hobbies)
db.student.insertOne({
    Student_Id: 6,
    Name: "Priya Deshmukh",
    Address: "Hinjewadi, Pune",
    contact_no: "9988776655",
    subjects: ["Python", "DBMS", "DSA"],
    percentage: 88.6,
    hobbies: ["Reading", "Chess", "Cricket"]
})

// 5. Display information of all students
db.student.find().pretty()

// 6. Display students who secured more than 70 percentage
db.student.find({ percentage: { $gt: 70 } }).pretty()

// 7. Update percentage of the student whose Student_Id is 5
db.student.updateOne(
    { Student_Id: 5 },
    { $set: { percentage: 76.9 } }
)

// 8. Check the updated record
db.student.findOne({ Student_Id: 5 })

// 9. Delete the document of one student (Student_Id 4)
db.student.deleteOne({ Student_Id: 4 })

// 10. Display all students after deletion
db.student.find().pretty()

// 11. Equivalent of save() using replaceOne with upsert
// (save() was removed in MongoDB 5.0+, so replaceOne with upsert is used)
// Student_Id 7 does not exist, so a new document is inserted
db.student.replaceOne(
    { Student_Id: 7 },
    {
        Student_Id: 7,
        Name: "Kiran More",
        Address: "Kothrud, Pune",
        contact_no: "9811122233",
        subjects: ["Java", "DBMS"],
        percentage: 65.5
    },
    { upsert: true }
)

// 12. Display final collection
db.student.find().pretty()

// 13. Count total documents in the collection
db.student.countDocuments()

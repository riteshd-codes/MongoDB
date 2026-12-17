# MongoDB Lab Assignment

**Name:** Ritesh Satish Devkant
**Class:** F.Y. MCA Semester I, Division C, Roll No. 178
**Institute:** D. Y. Patil Institute of Master of Computer Applications and Management, Akurdi, Pune
**Date:** 8/12/2026

## Aim
To study MongoDB, an open-source NoSQL database, install it, and perform basic operations on a `student` collection using `mongosh`.

## About MongoDB
MongoDB is a document-oriented NoSQL database. Data is stored as flexible JSON-like documents (BSON) inside collections, instead of rows inside tables. Documents in the same collection can have different fields, so no fixed schema is required.

| SQL | MongoDB |
|---|---|
| Database | Database |
| Table | Collection |
| Row | Document |
| Column | Field |

## Installation
1. Install **MongoDB Community Server** from [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community) (Complete setup, install as a service).
2. Install **MongoDB Shell (mongosh)** from [mongodb.com/try/download/shell](https://www.mongodb.com/try/download/shell).
3. Verify the installation:
   ```
   mongod --version
   mongosh --version
   ```
4. Start the shell with `mongosh`.

## Repository files
| File | Description |
|---|---|
| `student_operations.js` | All MongoDB commands, with a comment before each operation |
| `output.txt` | Output of the commands |
| `README.md` | Project description |

## How to run
Open `mongosh` and paste the commands from `student_operations.js` one by one, or run the whole file:
```
mongosh < student_operations.js
```

## Database details
- **Database:** `college_db`
- **Collection:** `student`
- **Fields:** `Student_Id`, `Name`, `Address`, `contact_no`, `subjects`, `percentage` (and `hobbies` for one document)

## Operations performed
| No. | Operation | Command |
|---|---|---|
| 1 | Create database | `use("college_db")` |
| 2 | Create collection | `db.createCollection("student")` |
| 3 | Insert 5 records | `insertMany()` |
| 4 | Insert 1 more document with `hobbies` | `insertOne()` |
| 5 | Display all students | `find()` |
| 6 | Students with percentage above 70 | `find({ percentage: { $gt: 70 } })` |
| 7 | Update percentage of Student_Id 5 | `updateOne()` with `$set` |
| 8 | Delete one student (Student_Id 4) | `deleteOne()` |
| 9 | `save()` equivalent | `replaceOne()` with `{ upsert: true }` |
| 10 | Count documents | `countDocuments()` |

## Note on save()
The `save()` method was removed in MongoDB 5.0 and is not available in `mongosh`. Its behaviour (insert the document if it does not exist, replace it if it does) is demonstrated using `replaceOne()` with the `upsert` option.

## Conclusion
All the required operations (create, insert, display, filter, update, delete and the `save()` equivalent) were performed successfully on the `student` collection in MongoDB.

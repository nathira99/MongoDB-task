// 1.Find all the topics and tasks which are thought in the month of October
```js
db.topics.aggregate([{$match: {date: {$gte: ISODate("2020-10-01T00:00:00Z"),$lt: ISODate("2020-11-01T00:00:00Z"),},},},{$lookup: {from: "tasks",localField: "_id",foreignField: "topic_id",as: "taskDetails",},},{ $unwind: "$taskDetails" },{$project: {_id: 0,topic: 1,topic_date: "$date",task_name: "$taskDetails.task_name",task_date: "$taskDetails.date",},},]);
```

// 2.Find all the company drives which appeared between 15 oct-2020 and 31-oct-2020
```js
db.company_drives.aggregate([{ $match: { date: { $gte: ISODate("2020-10-15"), $lte: ISODate("2020-10-30") } } }, { $project: { _id: 0, Date: "$date", Company_name: "$company", Students: "$students_appeared" } }]);
```

// 3.Find all the company drives and students who are appeared for the placement.
```js
db.company_drives.aggregate([{ $lookup: { from: "users", localField: "students_appeared", foreignField: "_id", as: "studentDetails" } }, { $project: { _id: 0, Company: "$company", Drive_Date: "$date", Students_Appeared: "$studentDetails.name" } }]);
```

// 4.Find the number of problems solved by the user in codekata
```js
db.codekata.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "user_id",
      foreignField: "_id",
      as: "user",
    },
  },
  { $unwind: "$user" },
  {
    $project: {
      _id: 0,
      name: "$user.name",
      email: "$user.email",
      problems_solved: 1,
    },
  },
]);
```

// 5.Find all the mentors with who has the mentee's count more than 15.
```js
db.mentors.find(
  { mentee_count: { $gt: 15 } },
  { _id: 0, name: 1, mentee_count: 1 }
);
```
// 6.Find the number of users who are absent and task is not submitted between 15 oct-2020 and 31-oct-2020.
```js
db.attendance.aggregate([
  {
    $match: {
      date: {
        $gte: ISODate("2020-10-15T00:00:00Z"),
        $lte: ISODate("2020-10-31T23:59:59Z")
      }
    }
  },
  { $unwind: "$absent" },
  {
    $lookup: {
      from: "tasks",
      let: { userId: "$absent", attDate: "$date" },
      pipeline: [
        {
          $match: {
            date: {
              $gte: ISODate("2020-10-15T00:00:00Z"),
              $lte: ISODate("2020-10-31T23:59:59Z")
            },
            submitted: false
          }
        },
        {
          $match: {
            $expr: { $in: ["$$userId", "$not_submitted"] }
          }
        }
      ],
      as: "taskMatch"
    }
  },
  { $match: { taskMatch: { $ne: [] } } },
  { $group: { _id: "$absent" } },     // unique users
  { $count: "totalAbsentAndNotSubmitted" }
]);
```
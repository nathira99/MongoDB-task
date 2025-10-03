# MongoDB Task

## Design database for Zen class programme

- users
```js
db.users.insertMany([
  {name: "Nathira", email: "nathira@gmail.com", batch: "B45" },
  {name: "David", email: "david@gmail.com", batch: "B45" },
  {name: "Priya", email: "priya@gmail.com", batch: "B46" },
  {name: "Farveen", email: "farveen@gmail.com", batch: "B46" },
  {name: "Anu", email: "anu@gmail.com", batch: "B47" }
])
```

- codekata
```js
db.codekata.insertMany([
  { user_id: ObjectId("68de9a3171eec7a2a2735189"), problems_solved: 150 },
  { user_id: ObjectId("68de9acc71eec7a2a273518a"), problems_solved: 120 },
  { user_id: ObjectId("68de9acc71eec7a2a273518b"), problems_solved: 90 },
  { user_id: ObjectId("68de9acc71eec7a2a273518c"), problems_solved: 60 },
  { user_id: ObjectId("68de9acc71eec7a2a273518d"), problems_solved: 75 }
]);
```

- attendance
```js
db.attendance.insertMany([
  { date: ISODate("2020-10-06T00:00:00.000Z"), absent: [ ObjectId("68de9acc71eec7a2a273518c") ] },
  { date: ISODate("2020-10-11T00:00:00.000Z"), absent: [ ObjectId("68de9acc71eec7a2a273518a"), ObjectId("68de9acc71eec7a2a273518d") ] },
  { date: ISODate("2020-10-16T00:00:00.000Z"), absent: [] },
  { date: ISODate("2020-10-21T00:00:00.000Z"), absent: [ ObjectId("68de9acc71eec7a2a273518b") ] },
  { date: ISODate("2020-10-26T00:00:00.000Z"), absent: [ ObjectId("68de9a3171eec7a2a2735189"), ObjectId("68de9acc71eec7a2a273518c") ] }
]);
```

- topics
```js
db.topics.insertMany([
  { topic: "HTML", date: ISODate("2020-10-05T00:00:00.000Z") },
  { topic: "CSS", date: ISODate("2020-10-10T00:00:00.000Z") },
  { topic: "JavaScript", date: ISODate("2020-10-15T00:00:00.000Z") },
  { topic: "React Components", date: ISODate("2020-10-20T00:00:00.000Z") },
  { topic: "MongoDB CRUD", date: ISODate("2020-10-25T00:00:00.000Z") }
]);
```

- tasks
```js
db.topics.insertMany([
  { topic: "HTML", date: ISODate("2020-10-05T00:00:00.000Z") },
  { topic: "CSS", date: ISODate("2020-10-10T00:00:00.000Z") },
  { topic: "JavaScript", date: ISODate("2020-10-15T00:00:00.000Z") },
  { topic: "React Components", date: ISODate("2020-10-20T00:00:00.000Z") },
  { topic: "MongoDB CRUD", date: ISODate("2020-10-25T00:00:00.000Z") }
]);
```

- company_drives
```js 
db.company_drives.insertMany([
  { company: "Google", date: ISODate("2020-10-15T00:00:00.000Z"), students_appeared: [ ObjectId("68de9a3171eec7a2a2735189"), ObjectId("68de9acc71eec7a2a273518a") ] },
  { company: "Amazon", date: ISODate("2020-10-18T00:00:00.000Z"), students_appeared: [ ObjectId("68de9acc71eec7a2a273518b") ] },
  { company: "Microsoft", date: ISODate("2020-10-20T00:00:00.000Z"), students_appeared: [ ObjectId("68de9acc71eec7a2a273518c"), ObjectId("68de9acc71eec7a2a273518d") ] },
  { company: "Facebook", date: ISODate("2020-10-23T00:00:00.000Z"), students_appeared: [ ObjectId("68de9a3171eec7a2a2735189"), ObjectId("68de9acc71eec7a2a273518b") ] },
  { company: "Netflix", date: ISODate("2020-10-28T00:00:00.000Z"), students_appeared: [ ObjectId("68de9acc71eec7a2a273518a"), ObjectId("68de9acc71eec7a2a273518c"), ObjectId("68de9acc71eec7a2a273518d") ] }
]);
```

- mentors
```js
db.mentors.insertMany([
  { name: "Sathish", mentee_count: 20 },
  { name: "Priya", mentee_count: 12 },
  { name: "Arun", mentee_count: 18 },
  { name: "Divya", mentee_count: 25 },
  { name: "Karthik", mentee_count: 10 }
]);
```

1. Find all the topics and tasks which are thought in the month of October.

```js
db.topics.aggregate([
    {
      "$match": {
        date: {
          "$gte": ISODate("2020-10-01T00:00:00Z"),
          "$lt": ISODate("2020-11-01T00:00:00Z")
        }
      }
    },
    {
    "$lookup": {
      from: "tasks",
      localField: "_id",
      foreignField: "topic_id",
      as: "taskDetails"
    }
  }, 
    {
    "$unwind": "$taskDetails"
  },
    {
    "$project": {
      _id: 0,
      topic: 1,
      topic_date: "$date",
      task_name: "$taskDetails.task_name",
      task_date: "$taskDetails.date"
    }
  }
]);
```
![Query-1](image.png)

2. Find all the company drives which appeared between 15 oct-2020 and 31-oct-2020

```js
 db.company_drivers.find(
    {date: { 
        $gte: ISODate("2020-10-15"), 
        $lte: ISODate("2020-10-30")
        },
        {
        "$project":{
          _id:0,
          Date:"$date",
          "Company_name":"$company",
          Students:"$students_appeared"
          }
        }
    });
```

![Query-2](image-1.png)

3. Find all the company drives and students who are appeared for the placement.

```js
db.company_drives.aggregate([
  {
    $lookup: {
      from: "users",              
      localField: "students_appeared", 
      foreignField: "_id",        
      as: "studentDetails"        
    }
  },
  {
    $project: {
      _id: 0,
      Company: "$company",
      Drive_Date: "$date",
      Students_Appeared: "$studentDetails.name"  
    }
  }
]);
```
![Query-3](image-3.png)

4. Find the number of problems solved by the user in codekata

```js
db.codekata.aggregate([
  { $lookup: {
      from: "users",
      localField: "user_id",
      foreignField: "_id",
      as: "user"
  }},
  { $unwind: "$user" },
  { $project: {
      _id: 0,
      user_id: 1,
      name: "$user.name",
      email: "$user.email",
      problems_solved: 1
  }}
]);
```
![Query-4](image-4.png)


5. Find all the mentors with who has the mentee's count more than 15.

```js
db.mentors.find(
  { mentee_count: { $gt: 15 } },
  { _id: 0, name: 1, mentee_count: 1 }
);
```

![Query-5](image-5.png)

6. Find the number of users who are absent and task is not submitted  between 15 oct-2020 and 31-oct-2020.

```js
db.attendance.aggregate([
  {
    $match: {
      date: { $gte: ISODate("2020-10-15"), $lte: ISODate("2020-10-31") }
    }
  },
  { $unwind: "$absent" }, 
  {
    $lookup: {
      from: "tasks",
      localField: "absent", 
      foreignField: "not_submitted",
      as: "taskDetails"
    }
  },
  { $unwind: "$taskDetails" },
  {
    $project: {
      _id: 0,
      user_id: "$absent",
      attendance_date: "$date",
      task_name: "$taskDetails.task_name",
      task_date: "$taskDetails.date",
      submitted: "$taskDetails.submitted"
    }
  }
]);
```
![Query-6](image-6.png)




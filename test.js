/*
Tests the userModel class

const UserModel = require("./models/userModel.js");
const testClass = new UserModel();

console.log(testClass.delete(1));
console.log(testClass.create("butter", "butter", "4739283922", "butter@butter.butter", "13863", "butter", "user", "butter"));
console.log(testClass.update(1, null, "HELLO", null, null, null, null, null, null));
console.log(testClass.retrieve(1));
*/

/*
Tests the jobContent class

const JobContentModel = require("./models/jobContentModel.js");
const testClass = new JobContentModel();

console.log(testClass.delete(1));
console.log(testClass.create("a fun job", "jan 1st 20:00 UST", 60, 91733, 4, 0));
console.log(testClass.update(1, null, null, 120, null, null, null));
console.log(testClass.retrieve(1));

*/

/*
Tests the EmployeeJob class

const EmployeeJobModel = require("./models/employeeJobModel.js");
const UserModel = require("./models/userModel.js");
const JobContentModel = require("./models/jobContentModel.js");
const userModel = new UserModel();
const jobModel = new JobContentModel();
const testClass = new EmployeeJobModel();

console.log(testClass.delete(1, 1));
console.log(testClass.create(1, 1));
console.log(testClass.retrieve(1, 1));

*/

/*
Tests the EmployerJob class

const EmployerJobModel = require("./models/employerJobModel.js");
const UserModel = require("./models/userModel.js");
const userModel = new UserModel();
const testClass = new EmployerJobModel();


console.log(testClass.update(1, 2));
console.log(testClass.retrieve(1, 1));
console.log(testClass.delete(1, 1));

*/
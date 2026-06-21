/* =========================================================
   TASK 1: Employee Registration
   ========================================================= */
const employeeName = "HARISH";
const employeeId = "EMP3121";
const department = "Development";
const salary = 42000;
const isPermanentEmployee = true;

console.log("Employee Details");
console.log("----------------");
console.log(`Name       : ${employeeName}`);
console.log(`ID         : ${employeeId}`);
console.log(`Department : ${department}`);
console.log(`Salary     : ${salary}`);
console.log(`Permanent  : ${isPermanentEmployee}`);

console.log(""); 


/* =========================================================
   TASK 2: Employee Skills
   ========================================================= */
const skills = ["HTML", "CSS", "JavaScript", "React", "Git", "Node.js"];

console.log("Employee Skills");
console.log("----------------");
console.log(`First Skill  : ${skills[0]}`);
console.log(`Third Skill  : ${skills[2]}`);
console.log(`Last Skill   : ${skills[skills.length - 1]}`);
console.log(`Total Skills : ${skills.length}`);

console.log("");


/* =========================================================
   TASK 3: Company Object
   ========================================================= */
const company = {
  companyName: "Tech Solutions Pvt Ltd",
  location: "Chennai",
  employees: 250,
  technologies: ["JavaScript", "React", "Node.js", "MongoDB"]
};

console.log("Company Details");
console.log("----------------");
console.log(`Company Name       : ${company.companyName}`);
console.log(`Location           : ${company.location}`);
console.log(`Second Technology  : ${company.technologies[1]}`);
console.log(`Total Technologies : ${company.technologies.length}`);

console.log("");


/* =========================================================
   TASK 4: Salary Calculator
   ========================================================= */
let basicSalary = 40000;
let bonus = 2000;

let totalSalary = basicSalary + bonus;
let tax = totalSalary * 0.10; // 10% tax
let finalSalary = totalSalary - tax;

console.log("Salary Calculator");
console.log("----------------");
console.log(`Total Salary : ${totalSalary}`);
console.log(`Tax (10%)    : ${tax}`);
console.log(`Final Salary : ${finalSalary}`);

console.log("");


/* =========================================================
   TASK 5: Attendance Checker
   ========================================================= */
let attendance = 92;

let examEligibility = attendance >= 75 ? "Eligible for Exam" : "Not Eligible";

console.log("Attendance Checker");
console.log("----------------");
console.log(`Attendance : ${attendance}`);
console.log(`Result     : ${examEligibility}`);

console.log("");


/* =========================================================
   TASK 6: Login Verification
   ========================================================= */
let username = "admin";
let password = "12345";

let loginResult = (username === "admin" && password === "12345") ? "Login Successful" : "Invalid Credentials";

console.log("Login Verification");
console.log("----------------");
console.log(loginResult);

console.log("");


/* =========================================================
   TASK 7: Product Billing
   ========================================================= */
let productName = "Laptop";
let productPrice = 42000;
let quantity = 2;

let totalBill = productPrice * quantity;

console.log("Product Billing");
console.log("----------------");
console.log(`Product  : ${productName}`);
console.log(`Price    : ${productPrice}`);
console.log(`Quantity : ${quantity}`);
console.log(`Total    : ${totalBill}`);

console.log("");


/* =========================================================
   TASK 8: Increment & Decrement
   ========================================================= */
let visitors = 100;

console.log("Increment & Decrement");
console.log("----------------");

console.log(`Pre Increment  : ${++visitors}`); 

console.log(`Post Increment : ${visitors++}`); 

console.log(`Current Value  : ${visitors}`);

console.log(`Pre Decrement  : ${--visitors}`); 

console.log(`Post Decrement : ${visitors--}`); 

console.log(`Final Value    : ${visitors}`); // 100

console.log("");


/* =========================================================
   TASK 9: Comparison Checker
   ========================================================= */
console.log("Comparison Checker");
console.log("----------------");

console.log(10 == "10");   
console.log(10 === "10");  
console.log(20 != "20");   
console.log(20 !== "20");  
console.log(5 < 10);     
console.log(15 >= 20);     
console.log(100 <= 100);  

console.log("");


/* =========================================================
   TASK 10: User Interaction
   ========================================================= */
let empName = prompt("Enter Employee Name:");
let empAge = prompt("Enter Employee Age:");
let wantsToJoin = confirm("Do you want to join our company?");

let welcomeMessage = wantsToJoin ? `Welcome ${empName}` : "Thank You";

alert(welcomeMessage);
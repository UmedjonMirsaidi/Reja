// Next challenge – 7/10
// Employee Salary Analyzer

// Create a function called analyzeEmployees(employees).
// const employees = [
//     { name: "Ali", salary: 3000, department: "IT" },
//     { name: "Sara", salary: 4500, department: "HR" },
//     { name: "John", salary: 2500, department: "IT" },
//     { name: "Emma", salary: 5000, department: "Finance" },
//     { name: "David", salary: 3500, department: "IT" }
// ];


// Requirements:
// 1. Validate that the argument is an array.
// 2. Use .filter() to find employees earning more than 3000.
// 3. Use .map() to extract their names.
// 4. Use .reduce() to calculate the total salary of all employees.
// 5. Calculate the highest salary using Math.max().
// 6. Return all three results inside an object.
// Expected output:
// {
//     highEarners: ["Sara", "Emma", "David"],
//     totalSalary: 18500,
//     highestSalary: 5000
// }


// Hint: For the highest salary, look into:
// Math.max(10, 20, 30);

const employees = [
    { name: "Ali", salary: 3000, department: "IT" },
    { name: "Sara", salary: 4500, department: "HR" },
    { name: "John", salary: 2500, department: "IT" },
    { name: "Emma", salary: 5000, department: "Finance" },
    { name: "David", salary: 3500, department: "IT" }
];
function analyzeEmployees(employees) {
    if (!Array.isArray(employees)) {
        return "Invalid Input"
    }
    const highEarnerList = employees.filter((value)=>{
        return value.salary >= 3500;
    })
    const highEarners = highEarnerList.map((value)=>{
        return value.name
    })
    const totalSalary = employees.reduce((acc, value)=>{
        return acc + value.salary;
    },0)
   const allSalaries = employees.map((value) => {
        return value.salary;
    });
    const highestSalary = Math.max(...allSalaries);
    return {
        highEarners: highEarners,
        totalSalary: totalSalary,
        highestSalary: highestSalary
    }
}
console.log(analyzeEmployees(employees))
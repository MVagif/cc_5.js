
let employees = [
    { name: "Alice", hourlyRate: 25, hoursWorked: 38 },
    { name: "Bob", hourlyRate: 20, hoursWorked: 45 },
    { name: "Charlie", hourlyRate: 30, hoursWorked: 50 }
];


function calculateBasePay(rate, hours) {
    let baseHours = hours > 40 ? 40 : hours;
    return baseHours * rate;
}


function calculateOvertimePay(rate, hours) {
    let overtimeHours = hours > 40 ? hours - 40 : 0;
    return overtimeHours * rate * 1.5;
}


function calculateTaxes(grossPay) {
    return grossPay * 0.85; 
}


function processPayroll(employee) {
    let basePay = calculateBasePay(employee.hourlyRate, employee.hoursWorked);
    let overtimePay = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);
    let grossPay = basePay + overtimePay;
    let netPay = calculateTaxes(grossPay);

    return {
        name: employee.name,
        basePay: basePay,
        overtimePay: overtimePay,
        grossPay: grossPay,
        netPay: netPay
    };
}


for (let i = 0; i < employees.length; i++) {
    console.log(processPayroll(employees[i]));
}

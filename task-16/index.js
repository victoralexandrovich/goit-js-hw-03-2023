function countTotalSalary(salaries) {
  let totalSalary = 0;
  // Change code below this line
  const values = Object.values(salaries);

  for (const salary of values) {
    totalSalary += salary;
  }
  // Change code above this line
  return totalSalary;
}

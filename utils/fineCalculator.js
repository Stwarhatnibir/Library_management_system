const calculateFine = (dueDate, returnDate, finePerDay = 10) => {
  const due = new Date(dueDate);
  const returned = new Date(returnDate);

  // If returned on or before due date
  if (returned <= due) {
    return {
      lateDays: 0,
      fine: 0,
    };
  }

  // Calculate difference in milliseconds
  const difference = returned - due;

  // Convert milliseconds to days
  const lateDays = Math.ceil(difference / (1000 * 60 * 60 * 24));

  const fine = lateDays * finePerDay;

  return {
    lateDays,
    fine,
  };
};

module.exports = calculateFine;

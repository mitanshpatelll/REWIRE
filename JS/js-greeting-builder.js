const formatName = (firstName , lastName) => {
  // return combine first + lastname in single string
  return `${firstName} ${lastName}`
}
const getGreeeting = (timeOfDay) => {
  if (timeOfDay == 'morning') return "Good Morning"
  else if (timeOfDay == 'afternoon') return "Good Afternoon"
  return "Good Evening"
}
const createGreeting = (firstName,lastName,timeOfDay) => {
 return `${getGreeeting(timeOfDay)}, ${formatName(firstName,lastName)}`
}


console.log(createGreeting('Ava', 'Stone', 'morning'));
console.log(createGreeting('Noah', 'Kim', 'evening'));
console.log(createGreeting('Mina', 'Patel', 'afternoon'));

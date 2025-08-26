window.onload = () => {
  setInterval(() => {
    let dateformet = dayjs().format("dddd,DD-MMM-YYYY, hh:mm:ss A");
    document.getElementById("time").innerText = dateformet;
  }, 1)
};

function showoutput(Output) {

  document.getElementById("displayOutput").innerHTML = Output;
};

function clearOutput() {
  document.getElementById("displayOutput").innerHTML = '';

};

function ifelseif() {
  var marks = +prompt("Enter your Marks:");
  if (!marks) {
    return alert('Please enter your marks');

  }
  let gradeMessage;

  if (marks >= 90 && marks <= 100) {
    gradeMessage = "Your grade is: 'A+'";
  }
  else if (marks >= 80 && marks < 90) {
    gradeMessage = "Your grade is: 'A'";
  }
  else if (marks >= 70 && marks < 80) {
    gradeMessage = "Your grade is: 'B'";
  }
  else if (marks >= 60 && marks < 70) {
    gradeMessage = "Your grade is: 'C'";
  }
  else if (marks >= 50 && marks < 60) {
    gradeMessage = "Your grade is: 'D'";
  }
  else if (marks < 50) {
    gradeMessage = "You are Fail 😬";

    alert(gradeMessage);

    let html = '<span style="color: red; font-size: 30px;" class="h4 mb-0">' + '<b>' + gradeMessage + '<b>' + '</span>';
    return showoutput(html);

  }
  else {
    gradeMessage = "Invalid marks entered.";
  }

  alert(gradeMessage);
  let html = '<span style="color: green; font-size: 30px;" class="mb-0">' + gradeMessage + ' </span>';

  showoutput(html);
};

function switchStatment() {
  var marks = +prompt("Enter your Marks:");
  if (!marks) {
    return alert('Please enter your marks');
  }

  let gradeMessage;

  // Convert marks into grade ranges
  let grade = Math.floor(marks / 10); // Dividing marks by 10 to get a grade category

  switch (grade) {
    case 10:
    case 9:
      gradeMessage = "Your grade is: 'A+'";
      break;
    case 8:
      gradeMessage = "Your grade is: 'A'";
      break;
    case 7:
      gradeMessage = "Your grade is: 'B'";
      break;
    case 6:
      gradeMessage = "Your grade is: 'C'";
      break;
    case 5:
      gradeMessage = "Your grade is: 'D'";
      break;
    default:
      if (marks < 50) {
        gradeMessage = "You are Fail 😬";
      } else {
        gradeMessage = "Invalid marks entered.";
      }
  }

  alert(gradeMessage);

  let html = '<span style="color: ' + (marks < 50 ? 'red' : 'green') + '; font-size: 30px;" class="mb-0">' + gradeMessage + ' </span>';

  showoutput(html);
};

function keepAsking() {
  clearOutput();
  do {
    var name = prompt("please enter your name to land in Malik's website")
  }
  while (name === null || name === "")
  let html = '<span style="color: green; font-size: 30px;" class="mb-0">' + "Welcome: " + ' </span>' + '<span style="color: red; font-size: 30px;" class="h4 mb-0">' + '<b>' + name + '<b>' + '</span>';
  showoutput(html)
};

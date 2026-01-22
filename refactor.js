const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function readLineAsync(message) {
  return new Promise((resolve) => {
    rl.question(message, (answer) => {
      resolve(answer);
    });
  });
}

let tasks = [];

async function inputTask() {
  let title;
  let priority;
  try {
    if (tasks.length === 10) {  // create a constant for max tasks limit
      throw new Error("Can't add new task, MEMORY is FULL!");
    }
    title = await readLineAsync("Enter task title > ");
    title = title.toUpperCase().trim();
    if (!title.length) {   //create a validate function to check title and return trimmed uppercase value
      throw new Error("Task title is empty");
    }
    priority = await readLineAsync("Enter task priority > ");  //create a generic function for priority validation
    priority = priority.trim();
    if (!priority.length) {
      throw new Error("Task priority is empty");
    }
    priority = Number(priority);
    if (isNaN(priority)) {
      throw new Error("Task priority is invalid");
    } else if (priority <= 0 || priority > 10) {  //create a constant for priority range
      throw new Error(
        `Priority must be in between 1 to 10. Can't assign priority to ${priority}!`
      );
    }
    addTask(title, priority);
  } catch (error) {
    console.log(`
      ${error.message}`);
  }
}

function addTask(title, priority) {
  try {
    let task = {
      title: title,
      priority: priority,
      display: function () {
        return [this.title, this.priority];
      },
    };
    tasks.push(task);
    console.log(`
      Task added successfully`);
  } catch (error) {
    console.log(`
      ${error.message}`);
  }
}

async function updateTask() {
  try {
    if (!tasks.length) {    //create a function to check if tasks array is empty as it is used multiple times
      throw new Error("No Tasks to Update!");
    }
    console.log("Check serial number of your desired task to be Updated-:");
    const taskIndexes = tasks.map((taskObj, index) => {
      const [title, priority] = taskObj.display();
      console.log(`${index}. ${title} - ${priority}`);
      return index;
    });
    let serialNumber = await readLineAsync(
      "Enter task serial number to be Updated > "
    );
    serialNumber = serialNumber.trim();
    if (!serialNumber.length) {
      throw new Error("Serial number is empty");
    }
    serialNumber = Number(serialNumber);
    if (isNaN(serialNumber)) {
      throw new Error("Enter valid serial number");
    } else if (!taskIndexes.includes(serialNumber)) {
      throw new Error("This Serial number does not exist");
    }
    let updatedTitle;
    let updatedPriority;

    while (true) {
      console.log(`
        Select What to UPDATE-:
        1. Update ONLY Task Title
        2. Update ONLY Task Priority
        3. Update BOTH Task Title and Task Priority
        4. Nothing to UPDATE
        `);
      let option = await readLineAsync("Choose one Update option > ");
      option = Number(option);
      if (option === 1) {
        console.log("Update ONLY Task Title");
        updatedTitle = await readLineAsync("Enter New Title > ");  //create a function to validate title for better code readability
        updatedTitle = updatedTitle.toUpperCase().trim();
        if (!updatedTitle.length) {
          throw new Error("Task title is empty");
        }
        tasks[serialNumber] = { ...tasks[serialNumber], title: updatedTitle };
      } else if (option === 2) {
        console.log("Update ONLY Task Priority");
        updatedPriority = await readLineAsync("Enter New Priority > ");  //create a function to validate priority for better code readability
        updatedPriority = updatedPriority.trim();
        if (!updatedPriority.length) {
          throw new Error("Priority is Empty");
        }
        updatedPriority = Number(updatedPriority);
        if (isNaN(updatedPriority)) {
          throw new Error("Enter Valid Priority");
        } else if (updatedPriority <= 0 || updatedPriority > 10) {
          throw new Error("Task priority is out of range");
        }
        tasks[serialNumber] = {
          ...tasks[serialNumber],
          priority: updatedPriority,
        };
      } else if (option === 3) {
        console.log("Update BOTH Task Title and Task Priority");
        updatedTitle = await readLineAsync("Enter New Title > ");
        updatedTitle = updatedTitle.toUpperCase().trim();
        if (!updatedTitle.length) {
          throw new Error("Task title is empty");
        }
        updatedPriority = await readLineAsync("Enter New Priority > ");
        updatedPriority = updatedPriority.trim();
        if (!updatedPriority.length) {
          throw new Error("Priority is Empty");
        }
        updatedPriority = Number(updatedPriority);
        if (isNaN(updatedPriority)) {
          throw new Error("Enter Valid Priority");
        } else if (updatedPriority <= 0 || updatedPriority > 10) {
          throw new Error("Task priority is out of range");
        }
        tasks[serialNumber] = {
          ...tasks[serialNumber],
          title: updatedTitle,
          priority: updatedPriority,
        };
      } else if (option === 4) {
        break;
      } else {
        console.log("Enter Valid Update Option!");
      }
    }
  } catch (error) {
    console.log(`
      ${error.message}`);
  }
}

async function removeTask() {
  try {
    if (tasks.length === 0) {
      throw new Error("No Tasks to Delete!");
    }
    console.log(`
      Check serial number of your desired task to be Deleted-:
      `);
    const taskIndexes = tasks.map((taskObj, index) => {
      const [title, priority] = taskObj.display();
      console.log(`
        ${index}. ${title} - ${priority}`);
      return index;
    });
    let serialNumber = await readLineAsync(
      "Enter task serial number to be deleted > "
    );
    serialNumber = serialNumber.trim();
    if (!serialNumber.length) {
      throw new Error("Serial number is empty");
    }
    serialNumber = Number(serialNumber);
    if (isNaN(serialNumber)) {
      throw new Error("Enter valid serial number");
    } else if (!taskIndexes.includes(serialNumber)) {
      throw new Error("This Serial number does not exist");
    }

    tasks.splice(serialNumber, 1);
    console.log(`
      Task Deleted Successfully!
      `);
  } catch (error) {
    console.log(`
      ${error.message}`);
  }
}

function displayTasks(tasks) {
  try {
    if (!tasks.length) {
      throw new Error("No Tasks to Display");
    }
    console.log(`
      Here are your saved Tasks-:`);
    tasks.map((taskObj, index) => {
      const [title, priority] = taskObj.display();  // instead of destructuring try console.log(`${index}. ${taskObj.title} - ${taskObj.priority}`);

      console.log(`
        ${title} - ${priority}`);
    });
  } catch (error) {
    console.log(`
      ${error.message}`);
  }
}

function filterByPriority() {
  try {
    if (!tasks.length) {
      throw new Error("No Tasks to Filter!");
    }
    const taskCopy = [...tasks];
    taskCopy.sort(function (a, b) {
      return b.priority - a.priority;
    });
    taskCopy.forEach((singleTask) => {
      let taskUrgency;
      if (singleTask.priority >= 5 && singleTask.priority <= 10) {
        taskUrgency = "URGENT";
      } else {
        taskUrgency = "NOT THAT URGENT";
      }
      console.log(`
        ${singleTask.title} - ${singleTask.priority} - ${taskUrgency}`);
    });
  } catch (error) {
    console.log(`
      ${error.message}`);
  }
}

function filterByTitle() {
  try {
    if (!tasks.length) {
      throw new Error("No Tasks to Filter!");
    }
    const taskCopy = [...tasks];
    taskCopy.sort(function (a, b) {
      const titleA = a.title;
      const titleB = b.title;
      if (titleA < titleB) {
        return -1;
      }
      if (titleA > titleB) {
        return 1;
      }
      return 0;
    });
    taskCopy.forEach((singleTask) => {
      console.log(`
        ${singleTask.title} - ${singleTask.priority}`);
    });
  } catch (error) {
    console.log(`
      ${error.message}`);
  }
}

async function main() {
  while (true) {
    console.log(`
    Enter the number of any option-:
    1. Add Task
    2. Update Task
    3. Remove Task
    4. Display Task
    5. Filter Tasks By Priority
    6. Filter Tasks By Task Title
    7. Exit
    `);
    let option = await readLineAsync("Choose one option > ");
    option = Number(option);
    if (option === 1) {
      await inputTask();
    } else if (option === 2) {
      await updateTask();
    } else if (option === 3) {
      await removeTask();
    } else if (option === 4) {
      displayTasks(tasks);
    } else if (option === 5) {
      filterByPriority();
    } else if (option === 6) {
      filterByTitle();
    } else if (option === 7) {
      break;
    } else {
      console.log(`
        Enter Valid Option!`);
    }
  }
}

main().finally(() => rl.close());
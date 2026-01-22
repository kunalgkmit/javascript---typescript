const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function readLineAsync(message: string): Promise<string> {
  return new Promise((resolve, reject) => {
    rl.question(message, (answer: string) => {
      resolve(answer);
    });
  });
}

type task = {
  title: string;
  priority: number;
};

let tasks: task[] = [];
const MAX_PRIORITY = 10;
const MIN_PRIORITY = 1;
const MAX_NUM_TASKS = 10;

function validateTitle(title: string) {
  let trimTitle = title.trim();
  if (!trimTitle.length) {
    throw new Error("Title is empty");
  }

  return trimTitle.toUpperCase();
}
function validatePriority(priority: string) {
  if (!priority.length) {
    throw new Error("Task priority is invalid");
  }
  const numPriority: number = Number(priority.trim());
  const priorityRange: boolean =
    numPriority >= MIN_PRIORITY && numPriority <= MAX_PRIORITY;
  // variable naming
  if (!priorityRange) {
    throw new Error(
      `Priority must be in between 1 to 10. Can't assign priority to ${priority}!`
    );
  }
  return numPriority;
}
function validateArray() {
  if (!tasks.length) {
    throw new Error("No Tasks found!");
  }
}
function indexedArray() {
  const taskIndexes = tasks.map((taskObj, index) => {
    console.log(`${index}. ${taskObj.title} - ${taskObj.priority}`);
    return index;
  });
  return taskIndexes;
}

async function inputTask() {
  try {
    if (tasks.length === MAX_NUM_TASKS) {
      throw new Error("Can't add new task, MEMORY is FULL!");
    }
    // const
    const title: string = validateTitle(
      await readLineAsync("Enter task title > ")
    );
    const priority: number = validatePriority(
      await readLineAsync("Enter task priority > ")
    );

    addTask({ title, priority });
  } catch (error) {
    console.log(`error>>>>>, ${error}`);
  }
}

function addTask(data: task) {
  try {
    tasks.push(data);
    console.log(`
      Task added successfully`);
  } catch (error) {
    console.log(`${error}`);
  }
}

function displayTasks() {
  try {
    validateArray();
    console.log(`
      Here are your saved Tasks-:`);
    tasks.map((taskObj, index) => {
      console.log(`${index}. ${taskObj.title} - ${taskObj.priority}`);
    });
  } catch (error) {
    console.log(`
      ${error}`);
  }
}

async function removeTask() {
  try {
    validateArray();
    console.log(`
      Check serial number of your desired task to be Deleted-:
      `);
    const taskIndexes = indexedArray();
    let serialNumber: string | number = await readLineAsync(
      "Enter task serial number to be deleted > " // validation for serial number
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
      ${error}`);
  }
}


// breakdown this function
async function updateTask() {
  try {
    validateArray();
    console.log("Check serial number of your desired task to be Updated-:");
    // removed indexed array function
    const taskIndexes = indexedArray();

    let serialNumber: number | string = await readLineAsync(
      "Enter task serial number to be Updated > "
    );
    // include line breaks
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
    let updatedTitle: string;
    let updatedPriority: number;

    while (true) {
      console.log(`
        Select What to UPDATE-:
        1. Update ONLY Task Title
        2. Update ONLY Task Priority
        3. Update BOTH Task Title and Task Priority
        4. Nothing to UPDATE
        `);
      let option: number | string = await readLineAsync(
        "Choose one Update option > "
      );
      option = Number(option);
      if (option === 1) {
        console.log("Update ONLY Task Title");
        updatedTitle = validateTitle(await readLineAsync("Enter new title > "));
        tasks[serialNumber] = { ...tasks[serialNumber], title: updatedTitle };
      } else if (option === 2) {
        console.log("Update ONLY Task Priority");
        updatedPriority = validatePriority(
          await readLineAsync("Enter New Priority > ")
        );
        tasks[serialNumber] = {
          ...tasks[serialNumber],
          priority: updatedPriority,
        };
      } else if (option === 3) {
        console.log("Update BOTH Task Title and Task Priority");
        updatedTitle = validateTitle(await readLineAsync("Enter new title > "));
        updatedPriority = validatePriority(
          await readLineAsync("Enter New Priority > ")
        );
        tasks[serialNumber] = {
          ...tasks[serialNumber],
          priority: updatedPriority,
        };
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
      ${error}`);
  }
}

function filterByPriority() {
  try {
    validateArray();
    const taskCopy = [...tasks];
    taskCopy.sort(function (a, b) {
      return b.priority - a.priority;
    });
    taskCopy.forEach((singleTask) => {
      let taskUrgency: string;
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
      ${error}`);
  }
}

function filterByTitle() {
  try {
    validateArray();
    const taskCopy = [...tasks];
    taskCopy.sort(function (a, b) {
        // isko sahi karna hai, same as filter by priority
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
      ${error}`);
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
    let option: number | string = await readLineAsync("Choose one option > ");
    option = Number(option);
    if (option === 1) {
      console.log("Add Task");
      await inputTask();
    } else if (option === 2) {
      await updateTask();
    } else if (option === 3) {
      await removeTask();
    } else if (option === 4) {
      displayTasks();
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

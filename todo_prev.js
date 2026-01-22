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

async function inputTask() {
  // console.log("This is INPUT Task");
  let title;
  let priority;
  try {
    title = await readLineAsync("Enter task title > ");
    title = title.toUpperCase().trim();
    if (!title.length) { 
      throw new Error("Task title is empty");
    }
    priority = await readLineAsync("Enter task priority > ");
    if (priority.trim() === "") { //need to fix
      throw new Error("Task priority is empty");
    }
    priority = Number(priority);
    if (isNaN(priority)) { //instead of this try to block user to type any charcater other than number
      throw new Error("Task priority is invalid");
    } else if (priority <= 0 || priority > 10) {
      throw new Error("Task priority is out of range");  //correct message
    }
    addTask(title, priority);
  } catch (error) {
    console.log(error.message);
    main();
  }
}

let tasks = [];

function addTask(title, priority) {
  // console.log(`Title: ${title} AND priority: ${priority}`);
  // let task = {
  //   title: title,
  //   priority: priority,
  //   display: function () {
  //     // console.log(`${this.title} - ${this.priority}`);
  //     // return "";
  //     return [this.title, this.priority];
  //   },
  // };
  // tasks.push(task);
  // console.log("Task added successfully");
  // main();
  try {
    let task = {
      title: title,
      priority: priority,
      display: function () {
        // console.log(`${this.title} - ${this.priority}`);
        // return "";
        return [this.title, this.priority];
      },
    };
    if (tasks.length === 10) {
      throw new Error("Can't add new task, MEMORY is FULL!");
    }
    tasks.push(task);
    console.log("Task added successfully");
    main();
  } catch (error) {
    console.log(error.message);
    main();
  }
}

async function updateTask() {
  try {
    // console.log("This is Update Task");
    if(!tasks.length){
      throw new Error("No Tasks to Update!")
    }
    console.log("Check serial number of your desired task to be Updated-:");
    tasks.map((taskObj, index) => {
      const [title, priority] = taskObj.display();
      console.log(`${index}. ${title} - ${priority}`);
    });
    let serialNumber = await readLineAsync(
      "Enter task serial number to be Updated > "
    );
    console.log(tasks[serialNumber]);
    main();
  } catch (error) {
    console.log(error.message);
    main();
  }
}

async function removeTask() {
  // // console.log("This is Remove Task");
  // console.log("Check serial number of your desired task to be deleted-:");
  // tasks.map((taskObj, index) => {
  //   const [title, priority] = taskObj.display();
  //   console.log(`${index}. ${title} - ${priority}`);
  // });
  // let serialNumber = await readLineAsync("Give me task serial number to be deleted > ");

  try {
    // console.log("This is Remove Task");
    if (tasks.length === 0) {
      throw new Error("No Tasks to Delete!");
    }
    console.log("Check serial number of your desired task to be Deleted-:");
    tasks.map((taskObj, index) => {
      const [title, priority] = taskObj.display();
      console.log(`${index}. ${title} - ${priority}`);
    });
    let serialNumber = await readLineAsync(
      "Enter task serial number to be deleted > "
    );
    if (serialNumber.trim() === "") {
      throw new Error("Serial number is empty");
    }
    serialNumber = Number(serialNumber);
    if (isNaN(serialNumber)) {
      throw new Error("Enter valid serial number");
    }

    tasks.splice(serialNumber, 1);
    console.log("Task Deleted Successfully!");
    main();
  } catch (error) {
    console.log(error.message);
    main();
  }
}

async function displayTasks(tasks) {
  // console.log(tasks);
  // // console.log("This is Display Tasks");
  // // tasks.forEach((taskObj) => taskObj.display());
  // if (tasks.length === 0) {
  //   console.log("No Tasks to Display");
  //   main();
  // }
  // tasks.map((taskObj, index) => {
  //   const [title, priority] = taskObj.display();
  //   console.log(`${index}. ${title} - ${priority}`);
  // });
  // main();
  try {
    // console.log(tasks);
    // console.log("This is Display Tasks");
    // tasks.forEach((taskObj) => taskObj.display());
    if (tasks.length === 0) {
      throw new Error("No Tasks to Display");
    }
    tasks.map((taskObj, index) => {
      const [title, priority] = taskObj.display();
      console.log(`${index}. ${title} - ${priority}`);
    });
    main();
  } catch (error) {
    console.log(error.message);
    main();
  }
}

async function main() {
  // const promptInput = await readLineAsync("Give me some input > ");
  // console.log("Won't be executed until promptInput is received", promptInput);
  // console.log(`Enter the number of any option-:
  //   1. Add Task
  //   2. Update Task
  //   3. Remove Task
  //   4. Display Task
  //   5. Exit
  //   `);
  while (true) {
    console.log(`Enter the number of any option-:
    1. Add Task
    2. Update Task
    3. Remove Task
    4. Display Task
    5. Exit
    `);
    let option = await readLineAsync("Choose one option > ");
    option = Number(option);
    if (option === 1) {
      await inputTask();
    } else if (option === 2) {
      updateTask();
    } else if (option === 3) {
      removeTask();
    } else if (option === 4) {
      displayTasks(tasks);
    } else if (option === 5) {
      break;
    } else {
      console.log("Enter Valid Option!");
      main();
    }
  }
}

main().finally(() => rl.close());

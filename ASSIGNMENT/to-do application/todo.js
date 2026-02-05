const fs=require("fs");
console.log(fs);

const data=fs.readFileSync("to-do.json","utf-8");
console.log(data);
function readtodo() {
    const data=fs.readFileSync(TODO_FILE,"utf-8");
    return JSON.parse(data);
}

function writetodo(todo) {
    fs.writeFileSync(TODO_FILE,JSON.stringify(todo,null,2));

}
function addTodo(task) {
const todos =readTodo();

const newTodo = {
id:Date.now(),
task: task,
done:false
};

todo.push(newTodo);
writeTodo(todo);

console.log("✅ Todo added:", task);
}
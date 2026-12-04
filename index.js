function comparePostsByTitleLength(a, b) {
    if (b.title.length > a.title.length) {
        return 1;
    } else if (b.title.length < a.title.length) {
        return -1;
    } else {
        return 0;
    }
}

function postsSort(data) {
    data.sort(comparePostsByTitleLength);
    return data;
}

function compareCommentsByName(a, b) {
    return a.name.localeCompare(b.name);
}


function commentsSort(data) {
    data.sort(compareCommentsByName);
    return data;
}

function usersChange(data) {
    const result = [];

    for (let i = 0; i < data.length; i++) {
        const user = {
            id: data[i].id,
            name: data[i].name,
            username: data[i].username,
            email: data[i].email,
            phone: data[i].phone
        };
        result.push(user);
    }

    return result;
}

function todosFilter(data) {
    const result = [];

    for (let i = 0; i < data.length; i++) {
        if (data[i].completed === false) {
            result.push(data[i]);
        }
    }

    return result;
}

function getData(url, callback) {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", url);

    xhr.onload = function () {
        const data = JSON.parse(xhr.responseText);
        callback(data);
    };

    xhr.send();
}

function showPosts(data) {
    const sortedData = postsSort(data);
    console.log("1.1 - Posts по длине заголовка:");
    console.log(sortedData);
}

function showComments(data) {
    const sortedData = commentsSort(data);
    console.log("1.2 - Comments по имени:");
    console.log(sortedData);
}

getData("https://jsonplaceholder.typicode.com/posts", showPosts);
getData("https://jsonplaceholder.typicode.com/comments", showComments);

function parseJsonResponse(response) {
    return response.json();
}

function getPromise(url) {
    return fetch(url).then(parseJsonResponse);
}

function handleUsersPromise(data) {
    const users = usersChange(data);
    console.log("2.1 - Users:");
    console.log(users);
}

function handleTodosPromise(data) {
    const todos = todosFilter(data);
    console.log("2.2 - Todos completed = false:");
    console.log(todos);
}

getPromise("https://jsonplaceholder.typicode.com/users").then(handleUsersPromise);
getPromise("https://jsonplaceholder.typicode.com/todos").then(handleTodosPromise);

async function getAsync(url) {
    const response = await fetch(url);
    const data = await response.json();
    return data;
}

async function asyncPosts() {
    const data = await getAsync("https://jsonplaceholder.typicode.com/posts");
    const sortedData = postsSort(data);
    console.log("3.1 - Posts async/await:");
    console.log(sortedData);
}

async function asyncComments() {
    const data = await getAsync("https://jsonplaceholder.typicode.com/comments");
    const sortedData = commentsSort(data);
    console.log("3.2 - Comments async/await:");
    console.log(sortedData);
}

async function asyncUsers() {
    const data = await getAsync("https://jsonplaceholder.typicode.com/users");
    const changedUsers = usersChange(data);
    console.log("3.3 - Users async/await:");
    console.log(changedUsers);
}

async function asyncTodos() {
    const data = await getAsync("https://jsonplaceholder.typicode.com/todos");
    const filteredTodos = todosFilter(data);
    console.log("3.4 - Todos через async/await:");
    console.log(filteredTodos);
}

asyncPosts();
asyncComments();
asyncUsers();
asyncTodos();
function loadPosts(callback) {
    fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => response.json())
        .then(posts => {
            const sorted = posts.sort((a, b) => b.title.length - a.title.length);
            callback(sorted);
        });
}

function loadComments(callback) {
    fetch('https://jsonplaceholder.typicode.com/comments')
        .then(response => response.json())
        .then(comments => {
            const sorted = comments.sort((a, b) => a.name.localeCompare(b.name));
            callback(sorted);
        });
}


function fetchUsers() {
    return fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(data => {
            const filtered = data.map(user => ({
                id: user.id,
                name: user.name,
                username: user.username,
                email: user.email,
                phone: user.phone
            }));
            return filtered;
        });
}

function fetchTodos() {
    return fetch('https://jsonplaceholder.typicode.com/todos')
        .then(response => response.json())
        .then(data => {
            const incomplete = data.filter(todo => !todo.completed);
            return incomplete;
        });
}


async function loadPostsAsync() {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await response.json();
    return posts.sort((a, b) => b.title.length - a.title.length);
}

async function loadCommentsAsync() {
    const response = await fetch('https://jsonplaceholder.typicode.com/comments');
    const comments = await response.json();
    return comments.sort((a, b) => a.name.localeCompare(b.name));
}

async function fetchUsersAsync() {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await response.json();
    return users.map(user => ({
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone
    }));
}

async function fetchTodosAsync() {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos');
    const todos = await response.json();
    return todos.filter(todo => !todo.completed);
}


loadPosts(data => {
    console.log("Посты (по длине заголовка):", data);
});

loadComments(data => {
    console.log("Комментарии (по имени):", data);
});

fetchUsers().then(data => {
    console.log("Пользователи (контактные данные):", data);
});

fetchTodos().then(data => {
    console.log("Незавершённые задачи:", data);
});

(async function runAsync() {
    const posts = await loadPostsAsync();
    const comments = await loadCommentsAsync();
    const users = await fetchUsersAsync();
    const todos = await fetchTodosAsync();

    console.log("Async → Посты:", posts);
    console.log("Async → Комментарии:", comments);
    console.log("Async → Пользователи:", users);
    console.log("Async → Задачи:", todos);
})();

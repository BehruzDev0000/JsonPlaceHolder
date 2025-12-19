const elList = document.querySelector('.list');
const elPostList = document.querySelector('.post-list');
const elCommentList = document.querySelector('.comment-list');

elList.innerHTML = `<li class="font-bold text-[25px]">Loading...</li>`;

function renderUsers(arr, list) {
    list.innerHTML = '';
    arr.forEach(user => {
        const elItem = document.createElement('li');
        elItem.className = 'w-[400px] p-2 mb-4';
        elItem.innerHTML = `
            <div class="p-4 bg-white shadow-lg rounded-xl transition-all duration-300">
                <strong class="flex items-center gap-2">
                    🆔 ID: ${user.id} <span class="animate-pulse text-yellow-400">✨</span>
                </strong>
                <h2 class="font-bold text-[20px] mb-[10px] flex items-center gap-2">
                    ${user.name} <span class="text-yellow-400 animate-spin">🌟</span>
                </h2>
                <a href="tel:${user.phone}" class="block flex items-center gap-2 text-green-700">
                    📞 Phone number: ${user.phone}
                </a>
                <a href="mailto:${user.email}" class="block flex items-center gap-2 text-purple-700 break-all">
                    ✉️ Email: ${user.email}
                </a>
                <p class="flex items-center gap-2 text-gray-800">
                    👤 Username: ${user.username}
                </p>
                <p class="flex items-center gap-2 text-gray-800">
                    📍 Address: ${user.address.street}, ${user.address.city}, ${user.address.zipcode}
                </p>
                <button type="button" onclick="getPostsByUser(${user.id})" 
                    class="mt-4 w-full bg-blue-600 text-white px-4 py-2 rounded-xl font-semibold flex items-center justify-center gap-2">
                    Click to get user posts <span class="animate-pulse">👀</span>
                </button>
            </div>
        `;
        list.appendChild(elItem);
    });
}

function renderPosts(arr, list) {
    list.innerHTML = '';
    arr.forEach(post => {
        const elItem = document.createElement('li');
        elItem.className = 'w-[400px] p-2 mb-4';
        elItem.innerHTML = `
            <div class="p-4 bg-white shadow-lg rounded-xl transition-all duration-300">
                <div class="flex gap-2 mb-2">
                    <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                        🧑 UserID: ${post.userId} <span class="animate-pulse">✨</span>
                    </span>
                    <span class="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                        📌 ID: ${post.id} <span class="animate-bounce">💫</span>
                    </span>
                </div>
                <p class="font-bold text-lg mb-2 flex items-center gap-2">
                    ${post.title} <span class="text-yellow-400 animate-spin">🌟</span>
                </p>
                <p class="text-gray-700 mb-4 leading-relaxed">${post.body}</p>
                <button type="button" onclick="getCommentsByPosts(${post.id})" 
                    class="mt-2 w-full bg-blue-600 text-white px-4 py-2 rounded-xl font-semibold flex items-center justify-center gap-2">
                    Click to get comments <span class="animate-pulse">💬</span>
                </button>
            </div>
        `;
        list.appendChild(elItem);
    });
}

function renderComments(arr, list) {
    list.innerHTML = '';
    arr.forEach(comment => {
        const elItem = document.createElement('li');
        elItem.className = 'w-[400px] p-2 mb-4';
        elItem.innerHTML = `
            <div class="p-4 bg-white shadow-lg rounded-xl transition-all duration-300">
                <div class="flex gap-2 mb-2">
                    <span class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                        📝 PostID: ${comment.postId} <span class="animate-pulse">✨</span>
                    </span>
                    <span class="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                        🔖 ID: ${comment.id} <span class="animate-bounce">💫</span>
                    </span>
                </div>
                <p class="font-bold text-lg mb-1 flex items-center gap-2">
                    ${comment.name} <span class="text-yellow-400 animate-spin">🌟</span>
                </p>
                <p class="text-sm text-gray-500 mb-1 flex items-center gap-1">
                    <span class="animate-pulse">✉️</span> ${comment.email}
                </p>
                <p class="text-gray-700 leading-relaxed">${comment.body}</p>
            </div>
        `;
        list.appendChild(elItem);
    });
}

async function getUsers() {
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        return await res.json();
    } catch (err) {
        console.error('Failed to fetch users:', err);
        return [];
    }
}

async function getPosts(userId) {
    try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        return await res.json();
    } catch (err) {
        console.error('Failed to fetch posts:', err);
        return [];
    }
}

async function getComments(postId) {
    try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
        return await res.json();
    } catch (err) {
        console.error('Failed to fetch comments:', err);
        return [];
    }
}

function getPostsByUser(id) {
    getPosts(id).then(data => renderPosts(data, elPostList));
}

function getCommentsByPosts(id) {
    getComments(id).then(data => renderComments(data, elCommentList));
}

getUsers().then(data => renderUsers(data, elList));

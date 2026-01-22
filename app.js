const postsContainer = document.getElementById("posts");
const form = document.getElementById("postForm");
const loading = document.getElementById("loading");
const API_URL = "https://jsonplaceholder.typicode.com/posts";


async function fetchPosts() {
  try {
    loading.classList.remove("hidden");

    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Failed to fetch posts");

    const posts = await response.json();
    displayPosts(posts.slice(0, 10));

  } catch (error) {
    alert(error.message);
  } finally {
    loading.classList.add("hidden");
  }
}

function displayPosts(posts) {
  postsContainer.innerHTML = "";
  posts.forEach(post => createPost(post));
}

function createPost(post) {
  const div = document.createElement("div");
  div.className = "post";
  div.dataset.id = post.id;

  div.innerHTML = `
    <h3>${post.title}</h3>
    <p>${post.body}</p>
    <div class="actions">
      <button class="edit"> Edit</button>
      <button class="delete"> Delete</button>
    </div>
  `;

  div.querySelector(".edit").onclick = () => updatePost(post.id, div);
  div.querySelector(".delete").onclick = () => deletePost(post.id, div);

  postsContainer.prepend(div);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const body = document.getElementById("body").value;

  try {
    loading.classList.remove("hidden");

    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body, userId: 1 })
    });

    if (!response.ok) throw new Error("Failed to add post");

    const newPost = await response.json();
    createPost(newPost);
    form.reset();

  } catch (error) {
    alert(error.message);
  } finally {
    loading.classList.add("hidden");
  }
});


async function updatePost(id, postElement) {
  const newTitle = prompt("Enter new title:");
  if (!newTitle) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle })
    });

    if (!response.ok) throw new Error("Failed to update post");

    postElement.querySelector("h3").textContent = newTitle;

  } catch (error) {
    alert(error.message);
  }
}


async function deletePost(id, postElement) {
  if (!confirm("Are you sure?")) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    if (!response.ok) throw new Error("Failed to delete post");

    postElement.remove();

  } catch (error) {
    alert(error.message);
  }
}

fetchPosts();



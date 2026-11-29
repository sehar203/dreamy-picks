// Dreamy Picks - Website functionality

document.addEventListener("DOMContentLoaded", function () {

  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener("click", function(event) {
      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // Welcome message
  console.log("Welcome to Dreamy Picks ♡");

});
// Dreamy Picks Search
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

if (searchBtn && searchInput) {
  searchBtn.addEventListener("click", function () {
    const query = searchInput.value.trim().toLowerCase();

    if (query === "") {
      alert("Please type something to search ♡");
      return;
    }

    const posts = document.querySelectorAll(".post");

    posts.forEach(function (post) {
      const text = post.innerText.toLowerCase();
      post.style.display = text.includes(query) ? "" : "none";
    });

    const found = Array.from(posts).some(function (post) {
      return post.style.display !== "none";
    });

    if (!found) {
      alert("No discoveries found. Try Fashion, Beauty or Lifestyle!");
    }
  });
}
// Dreamy Picks Category Filter

const categories = document.querySelectorAll(".category");

categories.forEach(function(category) {
  category.addEventListener("click", function(event) {
    const selected = this.querySelector("h3").innerText;
    const posts = document.querySelectorAll(".post");

    posts.forEach(function(post) {
      const text = post.innerText.toLowerCase();
      const choice = selected.toLowerCase();

      if (text.includes(choice) || choice === "lifestyle") {
        post.style.display = "";
      } else {
        post.style.display = "none";
      }
    });

    document.getElementById("creators").scrollIntoView({
      behavior: "smooth"
    });
  });
});
// Dreamy Picks - Publish Posts

const publishButton = document.getElementById("publishPost");

if (publishButton) {
  publishButton.addEventListener("click", function () {

    const title = document.getElementById("postTitle").value.trim();
    const category = document.getElementById("postCategory").value;
    const description = document.getElementById("postDescription").value.trim();
    const link = document.getElementById("postLink").value.trim();

    if (!title || !description) {
      alert("Please add a title and description first ♡");
      return;
    }

    const post = document.createElement("article");
    post.className = "post published-post";

    post.innerHTML = `
      <div class="post-info">
        <span>${category.toUpperCase()}</span>
        <h3></h3>
        <p></p>
        <a class="post-link" target="_blank" rel="noopener">Explore link ↗</a>
      </div>
    `;

    post.querySelector("h3").textContent = title;
    post.querySelector("p").textContent = description;

    const postLink = post.querySelector(".post-link");

    if (link && /^https?:\/\//i.test(link)) {
      postLink.href = link;
    } else {
      postLink.style.display = "none";
    }

    document.getElementById("publishedPosts").prepend(post);
// Update creator dashboard counter
const totalPosts = document.querySelectorAll("#publishedPosts .published-post").length;

const counter = document.getElementById("totalPosts");

if (counter) {
  counter.textContent = totalPosts;
}
    document.getElementById("postTitle").value = "";
    document.getElementById("postDescription").value = "";
    document.getElementById("postLink").value = "";

    alert("Your post has been published! ♡");
  });
}
// Dreamy Picks QR Code & Sharing

const shareURL = "https://sehar203.github.io/dreamy-picks/";

const linkInput = document.getElementById("websiteLink");
const qrBox = document.getElementById("qrCode");

if (linkInput) {
  linkInput.value = shareURL;
}

if (qrBox) {
  qrBox.innerHTML = "";

  const qrImage = document.createElement("img");
  qrImage.alt = "Dreamy Picks QR Code";
  qrImage.width = 200;
  qrImage.height = 200;
  qrImage.style.display = "block";
  qrImage.style.margin = "auto";

  qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + encodeURIComponent(shareURL);

  qrImage.onerror = function () {
    qrBox.textContent = "QR code could not load. Please check your internet.";
  };

  qrBox.appendChild(qrImage);
}

// Copy website link
const copyButton = document.getElementById("copyLink");

if (copyButton && linkInput) {
  copyButton.addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(linkInput.value);
      alert("Website link copied! ♡");
    } catch (error) {
      linkInput.select();
      document.execCommand("copy");
      alert("Link copied! ♡");
    }
  });
}

// Share website
const shareButton = document.getElementById("shareWebsite");

if (shareButton) {
  shareButton.addEventListener("click", async function () {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Dreamy Picks",
          text: "Discover Dreamy Picks ♡",
          url: shareURL
        });
      } catch (error) {
        // Sharing cancelled
      }
    } else {
      alert("Please copy the website link to share it.");
    }
  });
}
// Dreamy Picks Login Demo
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Welcome to Dreamy Picks ♡ Login demo is working!");
    loginForm.reset();
  });
}
// Dreamy Picks Sign Up Demo
const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Welcome to Dreamy Picks ♡ Profile demo is working!");

    signupForm.reset();
  });
}
// CREATE POST DEMO

const postForm = document.getElementById("postForm");

if (postForm) {
  postForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("postTitle").value;
    const description = document.getElementById("postDescription").value;

    alert("Your post is ready: " + title + " ♡");

    postForm.reset();
  });
}
// SUPABASE CONNECTION

const SUPABASE_URL = "https://nhgbitpdcrfbsnnkgpmp.supabase.co";
const SUPABASE_KEY = sb_publishable_XYRXGEZY5oYWFghMZ84iZA_2HcItzb_

const supabaseClient = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

console.log("Dreamy Picks connected to Supabase ♡");
// TEST SUPABASE CONNECTION
async function testSupabase() {
  const { data, error } = await supabaseClient
    .from("posts")
    .select("id")
    .limit(1);

  if (error) {
    console.log("Connection error:", error.message);
  } else {
    console.log("Dreamy Picks database connected successfully ♡");
  }
}

testSupabase();
// LOAD POSTS FROM SUPABASE
async function loadPosts() {
  const postsContainer = document.getElementById("databasePosts");

  if (!postsContainer) {
    console.log("Posts container not found!");
    return;
  }

  postsContainer.innerHTML = "<p>Loading posts...</p>";

  const { data, error } = await supabaseClient
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    postsContainer.textContent = "Error: " + error.message;
    console.log(error);
    return;
  }

  postsContainer.innerHTML = "";

  if (data.length === 0) {
    postsContainer.innerHTML = "<p>No posts available yet.</p>";
    return;
  }

  data.forEach(post => {
    const card = document.createElement("div");
    card.className = "database-post-card";

    const title = document.createElement("h3");
    title.textContent = post.title;

    const description = document.createElement("p");
    description.textContent = post.description || "";

    card.appendChild(title);
    card.appendChild(description);
    postsContainer.appendChild(card);
  });
}

loadPosts();// LOAD POSTS FROM SUPABASE
async function loadPosts() {
  const postsContainer = document.getElementById("databasePosts");

  if (!postsContainer) {
    console.log("Posts container not found!");
    return;
  }

  postsContainer.innerHTML = "<p>Loading posts...</p>";

  const { data, error } = await supabaseClient
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    postsContainer.textContent = "Error: " + error.message;
    console.log(error);
    return;
  }

  postsContainer.innerHTML = "";

  if (data.length === 0) {
    postsContainer.innerHTML = "<p>No posts available yet.</p>";
    return;
  }

  data.forEach(post => {
    const card = document.createElement("div");
    card.className = "database-post-card";

    const title = document.createElement("h3");
    title.textContent = post.title;

    const description = document.createElement("p");
    description.textContent = post.description || "";

    card.appendChild(title);
    card.appendChild(description);
    postsContainer.appendChild(card);
  });
}

loadPosts();

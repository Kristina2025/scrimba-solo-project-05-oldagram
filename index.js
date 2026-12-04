const posts = [
  {
    name: "Vincent van Gogh",
    username: "vincey1853",
    location: "Zundert, Netherlands",
    avatar: "./public/images/avatar-vangogh.jpg",
    post: "./public/images/post-vangogh.jpg",
    alt: "An oil-on-canvas self-portrait by Vincent Van Gogh with dissolving colors and swirling patterns.",
    comment: "just took a few mushrooms lol",
    likes: 21,
  },
  {
    name: "Gustave Courbet",
    username: "gus1819",
    location: "Ornans, France",
    avatar: "./public/images/avatar-courbet.jpg",
    post: "./public/images/post-courbet.jpg",
    alt: "An oil-on-canvas selft-portrait by Gustave Courbet called 'The Desperate Man'. The painting depicts Courbet as a young man staring in front of him with wide eyes, grasping his hair in desperation.",
    comment: "i'm feelin a bit stressed tbh",
    likes: 4,
  },
  {
    name: "Joseph Ducreux",
    username: "jd1735",
    location: "Paris, France",
    avatar: "./public/images/avatar-ducreux.jpg",
    post: "./public/images/post-ducreux.jpg",
    alt: "An oil-on-canvas self-portrait by Joseph Ducreux called 'Self-portrait of the Artist in the Guise of a Mocker'. The painting depicts a smiling man wearing a black hat and brown coat, pointing directly at the viewer.",
    comment:
      "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
    likes: 152,
  },
];

const postSection = document.getElementById("post-section");

for (let post of posts) {
  const article = document.createElement("article");
  article.classList.add("post");
  article.innerHTML = `
    <div class="post-header">
        <img class="poster-img" src="${post.avatar}"/>
        <div class="poster-data">
            <p class="poster-name">${post.name}</p>
            <p class="poster-location">${post.location}</p>
        </div>
    </div>
    <div class="post-body">
        <img src="${post.post}" class="post-img" alt="${post.alt}" />
    </div>
    <div class="post-footer">
        <div class="post-icons">
            <button type="button" aria-label="Like post" aria-pressed="false" class="icon-btn like-btn">
                <img src="./public/images/icon-heart.png" alt="" class="icon likes-icon"/>
            </button>
            <button type="button" aria-label="Add a comment" class="icon-btn">
                <img src="./public/images/icon-comment.png" alt="" class="icon"/>
            </button>
            <button type="button" aria-label="Send a direct message" class="icon-btn">
                <img src="./public/images/icon-dm.png" alt="" class="icon"/>
            </button>
        </div>
        <p class="post-likes"><span class="num-likes">${post.likes}</span> likes</p>
        <p class="post-text"><span class="poster-username">${post.username}</span> ${post.comment}</p>
    </div>
    `;

  const likeBtn = article.querySelector(".like-btn");
  const numLikesEl = article.querySelector(".num-likes");
  const likesIcon = article.querySelector(".likes-icon");

  likeBtn.addEventListener("click", (event) => {
    isPressed = likeBtn.getAttribute("aria-pressed") === "true";
    newPressedState = !isPressed;
    likeBtn.setAttribute("aria-pressed", newPressedState);
    likesIcon.src = newPressedState
      ? "./public/images/icon-heart-pressed.png"
      : "./public/images/icon-heart.png";

    post.likes += newPressedState ? 1 : -1;
    numLikesEl.textContent = post.likes;
  });
  postSection.append(article);
}

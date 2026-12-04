# Scrimba - Oldagram Solution

This is a solution to the [Scrimba Oldagram Project](https://scrimba.com/frontend-path-c0j/~0cv), part of their Frontend Developer Path, Module - CSS Fundamentals.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

The Challenge requirements were:

- Create the first post
- Use Semantic HTML
- Add hover effects on the icons

The Stretch goals were:

- Use JavaScript to render out all three posts
- Increase/decrease likes when clicking on the like button

### Screenshot

![](./screenshots/screenshot.png)

### Links

- Live Site URL: [Add live site URL here](https://scr-05-oldagram.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- Vanila JS

### What I learned

### What I learned

This project was part of the "Essential CSS" module, but I also completed the stretch goals, which involved using JavaScript. That turned out to be the most challenging part of the project for me.

I learned the importance of using semantic HTML for interactive elements. Since the icons in my project perform actions, I placed them inside `<button>` elements rather than using the images on their own. I also learned about using the `aria-pressed` attribute to communicate the toggle state of the like buttons.

In my first implementation, I looped through the `posts` array twice: once to create each individual article element and again to add the event listeners.

After asking ChatGPT to review my solution, I learned that I could attach event listeners before adding the elements to the page, immediately after creating their HTML. This allowed me to handle everything within a single loop and made my code much cleaner.

```js
const postSection = document.getElementById("post-section");

for (let post of posts) {
  const article = document.createElement("article");
  article.classList.add("post");
  article.innerHTML = `...html here...`;

  const likeBtn = article.querySelector(".like-btn");
  const numLikesEl = article.querySelector(".num-likes");
  const likesIcon = article.querySelector(".likes-icon");

  likeBtn.addEventListener("click", (event) => {
    isPressed = likeBtn.getAttribute("aria-pressed") === "true";
    newPressedState = !isPressed;
    likeBtn.setAttribute("aria-pressed", newPressedState);
    likesIcon.src = newPressedState
      ? "images/icon-heart-pressed.png"
      : "images/icon-heart.png";

    post.likes += newPressedState ? 1 : -1;
    numLikesEl.textContent = post.likes;
  });
  postSection.append(article);
}
```

### Continued development

I need a lot more work with JS. Luckily the next volume is just that.
I plan to read more about aria-pressed and other similar aria attributes before we start the next module however: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes?utm_source=chatgpt.com .

### AI Collaboration

I used ChatGPT for:

- concept clarification
- review my code at the end
- general frontend explanations

I didn't use to write the code for me, I don't think that's a good use for it at this stage since I'm still learning the basics.

## Author

- TBD (I'm working on a porfolio site)

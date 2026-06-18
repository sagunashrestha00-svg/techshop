const tweetInput = document.getElementById("tweet-input");
const charCounter = document.getElementById("char-counter");
const postBtn = document.getElementById("post-btn");
const draftMsg = document.getElementById("draft-msg");

const MAX_CHARS = 150;

tweetInput.addEventListener("keyup", function () {

  const currentLength = tweetInput.value.length;

  charCounter.textContent = currentLength + "/" + MAX_CHARS;

  if (currentLength > MAX_CHARS) {
    charCounter.style.color = "#e74c3c";
    postBtn.disabled = true;
  }

  else if (currentLength === 0) {
    charCounter.style.color = "#2ecc71";
    postBtn.disabled = true;
  }

  else {
    charCounter.style.color = "#2ecc71";
    postBtn.disabled = false;
  }
});

postBtn.addEventListener("click", function () {

  const text = tweetInput.value.trim();

  if (text === "") {
    alert("Invalid tweet! Please type something.");
    return;
  }

  alert("Tweet posted successfully!");
});
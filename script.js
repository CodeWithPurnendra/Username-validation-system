let username = "ravikumar";
let isAlphabet = true;
for (let i = 0; i < username.length; i++) {
  let char = username[i];
  if (!((char >= "a" && char <= "z") || (char >= "A" && char <= "Z"))) {
    isAlphabet = false;
    break;
  }
}
if (isAlphabet) {
  console.log("Accepted");
} else {
  console.log("Not accept");
}

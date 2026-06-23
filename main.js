// console.log("1");
// // action asynchrone
// setTimeout(() => {
//   // callback
//   console.log("2");
// }, 300);
// console.log("3");

// Promise
// const myPromise = new Promise((onSuccess, onError) => {
//   setTimeout(() => {
//     const value = Math.random();
//     if (value > 0.3) {
//       onSuccess(value);
//     } else {
//       onError("C'est une erreur nulle");
//     }
//   }, 1000);
// });

// myPromise
//   .then((v) => {
//     console.log("la promesse est résolue, la value récupérée est " + v);
//   })
//   .catch((errorMessage) => {
//     console.error("une exception a été levée " + errorMessage);
//   })

// const fetchPromise = fetch("https://jsonplaceholder.typicode.com/todos");

fetchPromise
  .then((response) => {
    return response.json();
  })
  .then((body) => {
    console.log(body[0]);
  })
  .catch((errorValue) => console.error(errorValue.message));

async function callPosts() {
  console.log("before");
  // async / await : sucre syntaxique
  try {
    const response = await fetch("https://ajsonplaceholder.typicode.com/posts");
    const body = await response.json();
    console.log(body[0]);
  } catch(error) {
    console.error("exception levée : ", error.message);
  }
  console.log("after");
}
console.log("global before");
callPosts();
console.log("global after");
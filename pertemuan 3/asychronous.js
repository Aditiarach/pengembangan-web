// console.log("hello");
// setTimeout (() => {
//     console.log("javascript");
// },100)
// console.log("coder");

let buyer = (message) => {
    console.log('pesan martabak dong? ' + message);
};

let seller = (callback) => {
    setTimeout(() => {
        callback('Ok, martabak sudah selesai kakak');
    }, 5000);
};

console.log('pesan martabak dong?... (wait sedang dimasak)');

seller(buyer);
// let janji = new Promise((resolve, reject) => {
//   let berhasil = false; // Ubah ini untuk menguji resolve atau reject
//   if (berhasil) {
//     resolve("Janji terpenuhi!");
//   } else {
//     reject("Janji tidak ditepati");
//   }
// });

// janji
//   .then((pesan) => {
//     console.log(pesan);
//   })
//   .catch((error) => {
//     console.error(error);
//   });

//   janji
//   .then(hasil => console.log(hasil))
//   .catch(alasan => console.log(alasan));


function fetchPosts() {
    return new Promise((resolve, reject) => {
        let xhr = new XMLHttpRequest();
        xhr.open("GET", "https://jsonplaceholder.typicode.com/posts", true);
        
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.Status === 200) {
                resolve(JSON.parse(xhr.responseText));
            } else {
                reject('Error : ${xhr.status}');
            }
        };
        xhr.send();
    });
}

// Usage
fetchPosts()
    .then(posts => {
        console.log("Fetched posts:", posts);
    })
    .catch(error => {
        console.error("Failed to fetch posts:", error);
    });
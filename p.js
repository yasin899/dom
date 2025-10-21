
let promise = new Promise((resolve, reject) => {
    let succcess = true;
    if(succcess) resolve("successs");
    else reject("Error")
})
promise
.then ((res) => console.log(res))
.catch((err) => console.log(err))
.finally(() => console.log("done"));
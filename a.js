function fetchData(callbaack){
    console.log("fetching data");
    setInterval(()=>{
        callbaack("Data loaded");
    }, 2000)
}
const callbaackfunc = msg => {
    console.log(msg);
}
fetchData(callbaackfunc)








// let p = new Promise((resolve, reject) => {
//     let succcess = true;
// })
// p
// .then ((res) => console.log(res))
// .catch((err) => console.log(err))
// .finally(() => console.log(done));
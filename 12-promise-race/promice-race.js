function race(arr) {
    return Promise.race(arr)
}

const a = new Promise((resolve) => {
    setTimeout(() => {
        resolve();
    }, 2000);
    
})

const b = new Promise((resolve, reject) => {
    reject();
})

const arr = [a, b];

console.log(race(arr))
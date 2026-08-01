function getGeo() {
    const res = new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
            (position) => resolve(position),
            (error) => reject(error))
    })
    res
    .then((position) => printText (`${position['coords']['latitude']} ${position['coords']['longitude']}`))
    .catch((error) => printText(error.message))
}

function printText(message) {
    document.querySelector('body').innerHTML = `<p>${message}</p>`
}

getGeo();
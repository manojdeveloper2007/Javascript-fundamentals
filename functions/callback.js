
let mainfunc = (message, callback) => {
    (() => {
        console.log(message);
        callback();
    })();
}

let callback = () => {
    console.log("Callback functions ...");
}

mainfunc("Hello , Iam Manoj", callback)
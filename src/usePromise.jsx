let fulfilled = false;
let promise = null;

const useTimeOut = (ms) => {
    if (!fulfilled) {
        throw promise || new Promise((res, rej) => {
            setTimeout(() => {
                fulfilled = true;
                res();
            }, ms);
        })
    }
}

const Main = () => {
    useTimeOut(5000);
    return <div>Component Loaded Successfully.......</div>
}

export default Main;
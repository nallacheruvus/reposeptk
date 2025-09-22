import { Suspense, useState } from "react";
import Main from "./usePromise";
import tester from './assets/tester.gif'

function SusApp() {
    return <>
        <Suspense fallback={<WhLo />}>
            <Main />
        </Suspense>
    </>
}

function WhLo(props) {
    return <>
        {
            <img src={tester} width="10%" height="10%" />
        }
    </>
}

export default SusApp;
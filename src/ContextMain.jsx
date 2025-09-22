import { useState } from "react";
import authContext from './AuthContext'
import Login from "./Login";
import Logout from "./Logout";

function ContextMain(props) {
    const [auth, SetAuth] = useState(false);
    const login = () => {
        SetAuth(true);
    }
    const logout = () => {
        SetAuth(false);
    }
    return <>
        <authContext.Provider value={{ auth: auth, login: login, logout: logout }}>
            {/* <p>{auth ? 'Logged In' : 'Kindly login'}</p>
            <Login /><Logout /> */}
            {
                auth?<Logout />:<Login />
            }
        </authContext.Provider>
    </>
}

export default ContextMain;
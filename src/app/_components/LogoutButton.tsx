

import { logout } from "../actions/auth";

export default function LogoutButton() {
    return (
        <button className="text-black hover:text-yellow-600 mr-8" onClick={logout}> Logout </button>
    );
}
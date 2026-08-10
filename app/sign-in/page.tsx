import {login} from "../auth/action";


export default function LoginPage() {
    return (
        <form action={login}>
            <input name="email" type="email" required />
            <input name="password" type="password" required />
            <button type="submit">Log in</button>
        </form>
    )
}
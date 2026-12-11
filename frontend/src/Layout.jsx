import './style.css';
import logo from './assets/logo.svg';

export function Header() {
    return (
        <header><img src={logo} /></header>
    );
}

export function Footer() {
    return (
        <footer><p>Footer Text</p></footer>
    );
}

export function Nav(){
    return (
		<nav>
			<ul>
				<li><a href="index.html"><b>Home</b></a></li>
				<li><a href="about.html">About</a></li>
				<li><a href="settings.html" class="hide-for-guest">Settings</a></li>
				<li><a href="register.html" class="hide-for-user">Register</a></li>
				<li><a href="login.html" class="hide-for-user">Login</a></li>
				<li><a href="logout.html" class="hide-for-guest">Logout</a></li>
			</ul>
		</nav>
    );
}

export function Sidebar(){
    return (
        <div id="sidebar">
            <ul>
                <li><b>Account settings</b></li>
                <li><a href="info.html">Account information</a></li>
                <li><a href="username.html">Change username</a></li> 
                <li><a href="email.html">Change e-mail</a></li> 
                <li><a href="password.html">Change password</a></li> 
                <li><a href="blocks.html">Blocked users</a></li>
                <li><a href="delete.html">Delete account</a></li>

                <li><b>Guestbook settings</b></li>
                <li>
                    <select id="guestbookselector">
                        <option>XYZ</option>
                        <option>Rachel</option>
                        <option>Matrixbook</option>
                        <option>Guestbook with long name</option>
                    </select>
                </li>
                <li><a href="guestbooks.html">Manage guestbooks</a></li>
                <li><a href="appearance.html">Edit appearance</a></li>
                <li><a href="filter.html">Word filter settings</a></li>
                <li><a href="messages.html">Review messages</a></li>
                <li><a href="other.html">Other settings</a></li> 
            </ul>
        </div>
    );
}
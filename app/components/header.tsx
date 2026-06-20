import styles from './header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <nav>
                <ul className={styles.navList}>
                    <li><a href="/" className="hover:text-gray-300">Home</a></li>
                    <li><a href="/about" className="hover:text-gray-300">About</a></li>
                    <li><a href="/blogs" className="hover:text-gray-300">Blogs</a></li>
                </ul>
            </nav>
        </header>
    )
}
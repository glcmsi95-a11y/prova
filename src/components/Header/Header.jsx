import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>🌿 Plant Organizer</div>
      </div>
    </header>
  );
}

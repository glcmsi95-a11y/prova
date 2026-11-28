import styles from './Button.module.css';

export function Button({ children, variant = 'primary', onClick, fullWidth }) {
  const buttonClass = `${styles.button} ${styles[variant]} ${fullWidth ? styles.fullWidth : ''}`;
  
  return (
    <button className={buttonClass} onClick={onClick}>
      {children}
    </button>
  );
}

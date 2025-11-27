import { clsx } from "clsx";
import styles from "./Header.module.css"

export const Header = () => {
	return (
			<header className={ styles.header }>
				<div className={ clsx("maximize-wrapper", styles.wrapper) }>
					<div className={ styles.headerBlock }>
						<div className={styles.content}>
							<h1 className={styles.title}>Исследуйте арктический байкал</h1>
							<p className={styles.description}>Невероятное приключение по заснеженному байкалу с необъятными и красивыми видами</p>
							<button className={styles.order}>Забронировать сейчас</button>
						</div>
					
					</div>
				</div>
			</header>
	);
};
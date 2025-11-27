import styles from "./Layout.module.css";
import { clsx } from "clsx";
import { useEffect, useRef, useState } from "react";

export const Navigation = () => {
	const [isVisible, setIsVisible] = useState(true);
	const lastScrollRef = useRef(0);

	useEffect(() => {
		const handleScroll = () => {
			const current = window.scrollY;
			if (current < 40) {
				setIsVisible(true);
			} else {
				setIsVisible(current < lastScrollRef.current);
			}
			lastScrollRef.current = current;
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
			<nav className={clsx(styles.navigation, !isVisible && styles.navigationHidden)}>
				<div className={clsx("maximize-wrapper", styles.wrapper)}>
					<img className={styles.logo} src="/brand/Logo.svg" alt="Logo" />
					<ul className={styles.linksList}>
						<li><a className={styles.link} href="#about">О туре</a></li>
						<li><a className={styles.link} href="#schedule">Расписание тура</a></li>
						<li><a className={styles.link} href="#calculator">Калькулятор стоимости</a></li>
					</ul>
					<a className={styles.callback} href="#contacts">Обратная связь</a>
				</div>
			</nav>
	);
};
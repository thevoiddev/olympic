import styles from "./Footer.module.css";
import { clsx } from "clsx";

const primaryLinks = [
	{ label: "О туре", href: "#about" },
	{ label: "Расписание тура", href: "#schedule" },
	{ label: "Калькулятор стоимости", href: "#calculator" },
];

const secondaryLinks = [
	{ label: "Контакты", href: "#contacts" },
	{ label: "Отзывы", href: "#testimonials" },
];

export const Footer = () => {
	return (
			<footer className={styles.footer}>
				<div className={clsx("wrapper", styles.wrapper)}>
					<a href="/" className={styles.logo}>
						chekunov<span className={styles.logoMark}>©</span>
					</a>
					<div className={styles.linkColumns}>
						<ul className={styles.linkColumn}>
							{primaryLinks.map((link) => (
									<li key={link.href}>
										<a href={link.href} className={styles.link}>
											{link.label}
										</a>
									</li>
							))}
						</ul>
						<ul className={styles.linkColumn}>
							{secondaryLinks.map((link) => (
									<li key={link.href}>
										<a href={link.href} className={styles.link}>
											{link.label}
										</a>
									</li>
							))}
						</ul>
					</div>
				</div>
			</footer>
	);
};
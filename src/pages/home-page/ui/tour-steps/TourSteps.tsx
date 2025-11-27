import { clsx } from "clsx";
import styles from "./TourSteps.module.css";
import { Carousel } from "./carousel/Carousel";

export const TourSteps = () => {
	return (
			<section className={ styles.section }>
				<div className={ clsx("wrapper", styles.wrapper) }>
					<h2 className={styles.title}>Станьте частью сердца необычайно красивых мест</h2>
				</div>
				<Carousel/>
			</section>
	);
};
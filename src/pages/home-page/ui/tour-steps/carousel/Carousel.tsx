import styles from "./Carousel.module.css";
import useEmblaCarousel from "embla-carousel-react";
import { carouselCards } from "../../../config/carousel";
import { clsx } from "clsx";

const ArrowTopRightIcon = () => (
		<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path
					d="M6 14L14 6M14 6H7.33333M14 6V12.6667"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
			/>
		</svg>
);

const ArrowRightIcon = () => (
		<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path
					d="M4.5 10H15.5M15.5 10L10.8333 5.33333M15.5 10L10.8333 14.6667"
					stroke="#121212"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
			/>
		</svg>
);

export const Carousel = () => {
	const [emblaRef] = useEmblaCarousel({ align: "start", loop: false });

	return (
			<div className={clsx(styles.carousel, "embla")} ref={emblaRef}>
				<div className={clsx("embla__container", styles.container)}>
					{carouselCards.map((card, index) => (
							<div
									key={index}
									className={clsx("embla__slide", styles.card)}
									style={{ backgroundImage: `url(/carousel/${card.imageName}.png)` }}
							>
								<div className={styles.overlay} />
								<button className={styles.topAction} aria-label="Открыть в новом окне">
									<ArrowTopRightIcon />
								</button>
								<div className={styles.content}>
									<div>
										<h4 className={styles.title}>{card.title}</h4>
										<p className={styles.description}>{card.description}</p>
									</div>
									<button className={styles.moreInfo}>
										<span>Подробнее</span>
										<ArrowRightIcon />
									</button>
								</div>
							</div>
					))}
				</div>
			</div>
	);
};
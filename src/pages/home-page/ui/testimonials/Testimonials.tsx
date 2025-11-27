import { clsx } from "clsx";
import styles from "./Testimonials.module.css";

const testimonials = [
	{
		id: 1,
		quote: "Все очень понравилось! Ребята очень интересно рассказывали о туре и достопримечательностях Байкала",
		author: "Альбина",
		meta: "10 дней  •  2 человека",
		avatar: "https://i.pravatar.cc/64?img=11",
		photos: ["/carousel/heart.png", "/carousel/cold.png", "/carousel/songs.png"],
	},
	{
		id: 2,
		quote: "Это было незабываемо: идеальная организация, впечатляющие локации и невероятные эмоции на каждом шагу.",
		author: "Денис",
		meta: "7 дней  •  4 человека",
		avatar: "https://i.pravatar.cc/64?img=32",
		photos: ["/carousel/cold.png", "/carousel/hights.png", "/carousel/heart.png"],
	},
	{
		id: 3,
		quote: "Спасибо команде за заботу! Нас окружали красотой и теплом, было ощущение, что путешествуем с близкими людьми.",
		author: "Вера",
		meta: "5 дней  •  3 человека",
		avatar: "https://i.pravatar.cc/64?img=47",
		photos: ["/carousel/songs.png", "/carousel/heart.png", "/carousel/cold.png"],
	},
];

export const Testimonials = () => {
	return (
			<section className={styles.section}>
				<div className={clsx("wrapper", styles.wrapper)}>
					<h2 className={styles.title}>Мнение тех, кто доверился нам</h2>
					<div className={styles.cards}>
						{testimonials.map((item) => (
								<article key={item.id} className={styles.card}>
									<div className={styles.photoRow}>
										{item.photos.map((photo, idx) => (
												<div key={photo + idx} className={styles.photo}>
													<img src={photo} alt="" loading="lazy"/>
												</div>
										))}
									</div>
									<p className={styles.quote}>{item.quote}</p>
									<div className={styles.author}>
										<img className={styles.avatar} src={item.avatar} alt={item.author}/>
										<div className={styles.authorMeta}>
											<span className={styles.authorName}>{item.author}</span>
											<span className={styles.authorDetails}>{item.meta}</span>
										</div>
									</div>
								</article>
						))}
					</div>
				</div>
			</section>
	);
};


import { clsx } from "clsx";
import { useMemo, useState, useRef } from "react";
import styles from "./Schedule.module.css";

const schedule = [
	{
		event: "Трансфер",
		details: "Поездка на поезде 3 дня",
		date: "21/11/25",
		image: "/carousel/cold.png",
	},
	{
		event: "Заселение в отель",
		details: "Обед и планировка дня",
		date: "24/11/25",
		image: "/carousel/heart.png",
	},
	{
		event: "Первые вершины",
		details: "Поездка до первого подступа и первые виды",
		date: "24/11/25",
		image: "/carousel/hights.png",
	},
	{
		event: "Знакомство с местными жителями",
		details: "Знакомимся с теми, кто живет в этих необычных красотах",
		date: "24/11/25",
		image: "/carousel/songs.png",
	},
	{
		event: "Маршрут на мыс Хобой",
		details: "Пешая прогулка до смотровых точек на севере острова",
		date: "25/11/25",
		image: "/carousel/hights.png",
	},
	{
		event: "Катание по зеркальному льду",
		details: "Передвигаемся на аэросанях и делаем сотни кадров",
		date: "26/11/25",
		image: "/carousel/cold.png",
	},
	{
		event: "Ледяные пещеры",
		details: "Попадаем внутрь гротов и изучаем ледяные скульптуры",
		date: "27/11/25",
		image: "/carousel/songs.png",
	},
	{
		event: "Прощальный вечер",
		details: "Местные истории, дегустация байкальских блюд и сбор обратной связи",
		date: "28/11/25",
		image: "/carousel/heart.png",
	},
	{
		event: "Возвращение домой",
		details: "Завтрак, чек-аут и трансфер до аэропорта Иркутска",
		date: "29/11/25",
		isMuted: true,
		image: "/carousel/cold.png",
	},
];

const CameraIcon = () => (
		<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path
					d="M12.6667 12.1666H3.33333C2.8731 12.1666 2.5 11.7935 2.5 11.3333V6.49992C2.5 6.03968 2.8731 5.66659 3.33333 5.66659H4.41667L5.25 4.41659H10.75L11.5833 5.66659H12.6667C13.1269 5.66659 13.5 6.03968 13.5 6.49992V11.3333C13.5 11.7935 13.1269 12.1666 12.6667 12.1666Z"
					stroke="white"
					strokeWidth="1.3"
					strokeLinecap="round"
					strokeLinejoin="round"
			/>
			<circle cx="8" cy="8.91658" r="1.75" stroke="white" strokeWidth="1.3" />
		</svg>
);

export const Schedule = () => {
	const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
	const [cursor, setCursor] = useState({ x: 0, y: 0 });
	const [isExpanded, setIsExpanded] = useState(false);
	const cursorRef = useRef({ x: 0, y: 0 });
	const rafRef = useRef<number | null>(null);

	const COLLAPSED_ROWS = 5;

	const activeItem = useMemo(() => {
		if (hoveredIndex === null) {
			return null;
		}
		return schedule[hoveredIndex];
	}, [hoveredIndex]);

	const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
		const bounds = event.currentTarget.getBoundingClientRect();
		cursorRef.current = {
			x: event.clientX - bounds.left,
			y: event.clientY - bounds.top,
		};

		if (rafRef.current !== null) {
			cancelAnimationFrame(rafRef.current);
		}

		rafRef.current = requestAnimationFrame(() => {
			setCursor(cursorRef.current);
			rafRef.current = null;
		});
	};

	const handleLeaveArea = () => {
		setHoveredIndex(null);
	};

	const hasMoreRows = schedule.length > COLLAPSED_ROWS;

	return (
			<section className={styles.section}>
				<div
						className={clsx("wrapper", styles.wrapper)}
						onMouseMove={handleMouseMove}
						onMouseLeave={handleLeaveArea}
				>
					<h2 className={styles.title}>Расписание тура</h2>
					<div className={styles.table}>
						<div className={clsx(styles.row, styles.headRow)}>
							<span>Событие</span>
							<span>Дополнительно</span>
							<span>Дата</span>
						</div>
						<div className={clsx(styles.tableBody, !isExpanded && styles.tableBodyCollapsed)}>
							{schedule.map((item, index) => (
									<div
											key={item.event + index}
											className={clsx(styles.row, item.isMuted && styles.mutedRow)}
											onMouseEnter={() => setHoveredIndex(index)}
									>
										<div className={styles.eventCell}>
											<span>{item.event}</span>
										</div>
										<div className={styles.detailCell}>
											<span>{item.details}</span>
										</div>
										<div className={styles.dateCell}>
											<span>{item.date}</span>
										</div>
									</div>
							))}
						</div>
						{hasMoreRows && !isExpanded && <div className={styles.tableFade} aria-hidden />}
					</div>
					{hasMoreRows && (
							<button
									type="button"
									className={clsx(styles.expandButton, isExpanded && styles.expandButtonExpanded)}
									onClick={() => setIsExpanded((prev) => !prev)}
									aria-expanded={isExpanded}
							>
								{isExpanded ? "Свернуть" : "Раскрыть полностью"}
							</button>
					)}

					<div
							className={clsx(styles.hoverPreview, activeItem && styles.hoverPreviewVisible)}
							style={{
								transform: `translate3d(${cursor.x + 36}px, ${cursor.y + 32}px, 0)`,
							}}
					>
						{activeItem && (
								<>
									<div
											className={styles.previewImage}
											style={{ backgroundImage: `url(${activeItem.image})` }}
									/>
									<div className={styles.previewIcon}>
										<CameraIcon />
									</div>
								</>
						)}
					</div>
				</div>
			</section>
	);
};


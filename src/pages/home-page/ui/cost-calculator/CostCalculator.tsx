import { clsx } from "clsx";
import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./CostCalculator.module.css";
import { Modal } from "../../../../shared/ui/modal/Modal";

const addOnOptions = [
	{ id: "allInclusive", label: "Питание «Всё включено»", price: 6000, defaultChecked: true },
	{ id: "photo", label: "Фотосессии на местах", price: 2500 },
	{ id: "guide", label: "Индивидуальный гид", price: 11500 },
] as const;

const childAgeGroups = ["до 5 лет", "6-9", "10+"] as const;

const formatter = new Intl.NumberFormat("ru-RU");

const formatCurrency = (value: number) => `${formatter.format(Math.round(value))} ₽`;

const formatDisplayDate = (value: string) => {
	if (!value) {
		return "--.--.----";
	}
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) {
		return value;
	}
	const month = `${date.getMonth() + 1}`.padStart(2, "0");
	const day = `${date.getDate()}`.padStart(2, "0");
	return `${month}.${day}.${date.getFullYear()}`;
};

export const CostCalculator = () => {
	const [adults, setAdults] = useState(2);
	const [children, setChildren] = useState(1);
	const [childAge, setChildAge] = useState<(typeof childAgeGroups)[number]>("10+");
	const [startDate, setStartDate] = useState("2025-11-27");
	const [isAgeOpen, setIsAgeOpen] = useState(false);
	const [isCalendarOpen, setIsCalendarOpen] = useState(false);
	const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
	const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
	const [bookingForm, setBookingForm] = useState({
		phone: "+7 953 006 30 82",
		name: "Алексей",
	});

	const ageDropdownRef = useRef<HTMLLabelElement | null>(null);
	const calendarRef = useRef<HTMLLabelElement | null>(null);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
					ageDropdownRef.current &&
					!ageDropdownRef.current.contains(event.target as Node)
			) {
				setIsAgeOpen(false);
			}
			if (
					calendarRef.current &&
					!calendarRef.current.contains(event.target as Node)
			) {
				setIsCalendarOpen(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	const [calendarCursor, setCalendarCursor] = useState(() => {
		const date = new Date(startDate);
		return { year: date.getFullYear(), month: date.getMonth() };
	});

	const [selectedOptions, setSelectedOptions] = useState<Record<string, boolean>>(() =>
			addOnOptions.reduce(
					(acc, option) => ({
						...acc,
						[option.id]: Boolean("defaultChecked" in option && option.defaultChecked),
					}),
					{}
			)
	);

	const computedEndDateIso = useMemo(() => {
		const start = new Date(startDate);
		if (Number.isNaN(start.getTime())) {
			return startDate;
		}
		const end = new Date(start);
		end.setDate(start.getDate() + 7);
		return end.toISOString().slice(0, 10);
	}, [startDate]);

	const totals = useMemo(() => {
		const peopleCount = Math.max(adults + children, 1);
		const flights = peopleCount * 28000;
		const lodging = peopleCount * 8000;
		const transfer = peopleCount * 5166.67;
		const childSurcharge = children * 15500;
		const experiencePackage = adults * 40000 + children * 29430;

		const addOnsTotal = addOnOptions.reduce((sum, option) => {
			return selectedOptions[option.id] ? sum + option.price : sum;
		}, 0);

		const total = flights + lodging + transfer + childSurcharge + experiencePackage + addOnsTotal;

		return {
			flights,
			lodging,
			transfer,
			childSurcharge,
			experiencePackage,
			addOnsTotal,
			total,
		};
	}, [adults, children, selectedOptions]);

	const handleNumericInput = (event: React.ChangeEvent<HTMLInputElement>, updater: (value: number) => void, min = 0, max = 99) => {
		const value = Number(event.target.value);
		if (Number.isNaN(value)) {
			updater(min);
			return;
		}
		updater(Math.min(Math.max(value, min), max));
	};

	const summaryItems = [
		{ label: "Билеты туда-обратно", value: totals.flights },
		{ label: "Проживание", value: totals.lodging },
		{ label: "Трансфер", value: totals.transfer },
		{ label: "Доплата за детей", value: totals.childSurcharge },
	];

	const handleSelectAge = (value: (typeof childAgeGroups)[number]) => {
		setChildAge(value);
		setIsAgeOpen(false);
	};

	const moveCalendar = (direction: 1 | -1) => {
		setCalendarCursor((prev) => {
			const nextMonth = prev.month + direction;
			if (nextMonth < 0) {
				return { year: prev.year - 1, month: 11 };
			}
			if (nextMonth > 11) {
				return { year: prev.year + 1, month: 0 };
			}
			return { year: prev.year, month: nextMonth };
		});
	};

	const calendarDays = useMemo(() => {
		const { year, month } = calendarCursor;
		const firstDay = new Date(year, month, 1).getDay() || 7;
		const daysInMonth = new Date(year, month + 1, 0).getDate();
		const days: Array<{ day: number; dateISO: string | null }> = [];

		for (let i = 1; i < firstDay; i++) {
			days.push({ day: 0, dateISO: null });
		}

		for (let i = 1; i <= daysInMonth; i++) {
			const iso = new Date(year, month, i).toISOString().slice(0, 10);
			days.push({ day: i, dateISO: iso });
		}

		return days;
	}, [calendarCursor]);

	useEffect(() => {
		const date = new Date(startDate);
		setCalendarCursor({ year: date.getFullYear(), month: date.getMonth() });
	}, [startDate]);

	return (
			<section className={styles.section}>
				<div className={clsx("wrapper", styles.wrapper)}>
					<h2 className={styles.title}>Калькулятор стоимости</h2>
					<div className={styles.layout}>
						<div className={styles.leftColumn}>
							<div className={styles.fieldGrid}>
								<label className={styles.fieldCard}>
									<span className={styles.fieldLabel}>Взрослых</span>
									<input
											type="number"
											min={1}
											max={20}
											value={adults}
											onChange={(event) => handleNumericInput(event, setAdults, 1, 20)}
											className={styles.fieldInput}
									/>
								</label>
								<label className={styles.fieldCard}>
									<span className={styles.fieldLabel}>Детей</span>
									<input
											type="number"
											min={0}
											max={10}
											value={children}
											onChange={(event) => handleNumericInput(event, setChildren, 0, 10)}
											className={styles.fieldInput}
									/>
								</label>
								<label className={clsx(styles.fieldCard, styles.selectCard)} ref={ageDropdownRef}>
									<span className={styles.fieldLabel}>Возраст детей</span>
									<div
											className={clsx(styles.selectWrapper, children === 0 && styles.selectWrapperDisabled)}
											onClick={() => children > 0 && setIsAgeOpen((prev) => !prev)}
									>
										<span className={styles.selectValue}>{children > 0 ? childAge : "—"}</span>
										<span className={styles.selectCaret} />
										{isAgeOpen && children > 0 && (
												<div className={styles.dropdown}>
													{childAgeGroups.map((ageGroup) => (
															<button
																	type="button"
																	key={ageGroup}
																	className={clsx(styles.dropdownOption, childAge === ageGroup && styles.dropdownOptionActive)}
																	onClick={() => handleSelectAge(ageGroup)}
															>
																{ageGroup}
															</button>
													))}
												</div>
										)}
									</div>
								</label>
							</div>

							<div className={clsx(styles.fieldGrid, styles.fieldGridDates)}>
								<label className={clsx(styles.fieldCard, styles.dateCard)} ref={calendarRef}>
									<span className={styles.fieldLabel}>Дата тура</span>
									<button
											type="button"
											className={styles.dateTrigger}
											onClick={() => setIsCalendarOpen((prev) => !prev)}
									>
										{formatDisplayDate(startDate)}
									</button>
									{isCalendarOpen && (
											<div className={styles.calendar}>
												<div className={styles.calendarHeader}>
													<button type="button" onClick={() => moveCalendar(-1)}>
														<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
															<path d="M11 4L6 9L11 14" stroke="#121212" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
														</svg>
													</button>
													<span>
														{new Date(calendarCursor.year, calendarCursor.month).toLocaleString("ru-RU", {
															month: "long",
															year: "numeric",
														})}
													</span>
													<button type="button" onClick={() => moveCalendar(1)}>
														<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
															<path d="M7 4L12 9L7 14" stroke="#121212" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
														</svg>
													</button>
												</div>
												<div className={styles.calendarWeekdays}>
													{["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((day) => (
															<span key={day}>{day}</span>
													))}
												</div>
												<div className={styles.calendarGrid}>
													{calendarDays.map((day, index) =>
															day.day === 0 ? (
																	<span key={`empty-${index}`} />
															) : (
																	<button
																			type="button"
																			key={day.dateISO}
																			className={clsx(
																					styles.calendarDay,
																					startDate === day.dateISO && styles.calendarDayActive
																			)}
																			onClick={() => {
																				if (day.dateISO) {
																					setStartDate(day.dateISO);
																					setIsCalendarOpen(false);
																				}
																			}}
																	>
																		{day.day}
																	</button>
															)
													)}
												</div>
											</div>
									)}
								</label>
								<label className={styles.fieldCard}>
									<span className={styles.fieldLabel}>Конец тура</span>
									<span className={styles.fieldValue}>{formatDisplayDate(computedEndDateIso)}</span>
								</label>
							</div>

							<ul className={styles.addOnsList}>
								{addOnOptions.map((option) => (
										<li key={option.id} className={styles.addOnItem}>
											<label className={styles.checkboxLabel}>
												<input
														type="checkbox"
														checked={Boolean(selectedOptions[option.id])}
														onChange={() =>
																setSelectedOptions((prev) => ({
																	...prev,
																	[option.id]: !prev[option.id],
																}))
														}
												/>
												<span className={styles.customCheckbox} />
												<span className={styles.addOnText}>
													{option.label}
													<span className={styles.addOnPrice}>+ {formatter.format(option.price)}Р</span>
												</span>
											</label>
										</li>
								))}
							</ul>
						</div>

						<div className={styles.rightColumn}>
							<div className={styles.summary}>
								{summaryItems.map((item) => (
										<div key={item.label} className={styles.summaryRow}>
											<span>{item.label}</span>
											<span>{formatCurrency(item.value)}</span>
										</div>
								))}
							</div>
							<div className={styles.totalBlock}>
								<span className={styles.totalLabel}>~</span>
								
								<span className={styles.totalValue}>
									{formatCurrency(totals.total).replace("₽", "")}
								
									<span className={styles.totalCurrency}>₽</span>
								</span>
							</div>
							<div className={styles.actions}>
								<button
										type="button"
										className={clsx(styles.actionButton, styles.actionButtonPrimary)}
										onClick={() => setIsBookingModalOpen(true)}
								>
									Забронировать сейчас
								</button>
								<button className={clsx(styles.actionButton, styles.actionButtonSecondary)}>Запросить консультацию</button>
							</div>
						</div>
					</div>
				</div>
				<Modal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} className={styles.bookingModal}>
					<div className={styles.bookingModalBody}>
						<h3 className={styles.bookingTitle}>Бронирование тура</h3>
						<p className={styles.bookingSubtitle}>Ваши данные</p>
						<div className={styles.bookingFields}>
							<label className={styles.bookingField}>
								<span>Номер телефона</span>
								<input
										type="tel"
										value={bookingForm.phone}
										onChange={(event) => setBookingForm((prev) => ({ ...prev, phone: event.target.value }))}
								/>
							</label>
							<label className={styles.bookingField}>
								<span>Имя</span>
								<input
										type="text"
										value={bookingForm.name}
										onChange={(event) => setBookingForm((prev) => ({ ...prev, name: event.target.value }))}
								/>
							</label>
						</div>
						<div className={styles.bookingTotalRow}>
							<span>Рассчитанная стоимость</span>
							<span className={styles.bookingTotal}>{formatCurrency(totals.total)}</span>
						</div>
						<p className={styles.bookingNote}>Перезвоним в течении 15 минут</p>
						<button
								type="button"
								className={styles.bookingConfirm}
								onClick={() => {
									setIsBookingModalOpen(false);
									setIsSuccessModalOpen(true);
								}}
						>
							Забронировать
						</button>
					</div>
				</Modal>
				<Modal isOpen={isSuccessModalOpen} onClose={() => setIsSuccessModalOpen(false)} className={styles.successModal}>
					<div className={styles.successModalBody}>
						<p className={styles.successTitle}>Супер!</p>
						<p className={styles.successSubtitle}>Ожидайте нашего ответа</p>
						<button type="button" className={styles.successButton} onClick={() => setIsSuccessModalOpen(false)}>
							Отлично
						</button>
					</div>
				</Modal>
			</section>
	);
};


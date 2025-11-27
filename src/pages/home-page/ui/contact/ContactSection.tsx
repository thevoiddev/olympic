import { clsx } from "clsx";
import { useState } from "react";
import styles from "./ContactSection.module.css";
import { Modal } from "../../../../shared/ui/modal/Modal";

type TabKey = "call" | "message";

const contactInfo = {
	phone: "+7 953 006 30 82",
	email: "chekunovstudios@official-supp.ru",
	address: "г. Екатеринбург ул. Советская д 6",
};

export const ContactSection = () => {
	const [activeTab, setActiveTab] = useState<TabKey>("call");
	const [formState, setFormState] = useState({
		phone: "+7 953 006 30 82",
		name: "Алексей",
		message: "",
	});
	const [isSuccessOpen, setIsSuccessOpen] = useState(false);

	const handleChange = (field: keyof typeof formState) => (
			event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		setFormState((prev) => ({ ...prev, [field]: event.target.value }));
	};

	const tabs: Array<{ label: string; key: TabKey }> = [
		{ label: "Обратный звонок", key: "call" },
		{ label: "Написать нам", key: "message" },
	];

	return (
			<section className={styles.section}>
				<div className={clsx("wrapper", styles.wrapper)}>
					<div className={styles.header}>
						<h2 className={styles.title}>Напишите нам или мы позвоним сами</h2>
					</div>

					<div className={styles.layout}>
						<div className={styles.leftColumn}>
							<div className={styles.tabs}>
								{tabs.map((tab) => (
										<button
												key={tab.key}
												type="button"
												className={clsx(styles.tabButton, activeTab === tab.key && styles.tabButtonActive)}
												onClick={() => setActiveTab(tab.key)}
										>
											{tab.label}
										</button>
								))}
							</div>

							<form className={styles.form}>
								<label className={styles.field}>
									<span className={styles.fieldLabel}>Номер телефона</span>
									<input
											type="tel"
											value={formState.phone}
											onChange={handleChange("phone")}
											className={styles.fieldInput}
									/>
								</label>

								<label className={styles.field}>
									<span className={styles.fieldLabel}>Имя</span>
									<input
											type="text"
											value={formState.name}
											onChange={handleChange("name")}
											className={styles.fieldInput}
									/>
								</label>

								<label className={clsx(styles.field, styles.messageField)}>
									<span className={styles.fieldLabel}>Что вас интересует</span>
									<textarea
											value={formState.message}
											onChange={handleChange("message")}
											className={styles.textarea}
											placeholder="Опишите запрос"
									/>
								</label>

								<button type="button" className={styles.submitButton} onClick={() => setIsSuccessOpen(true)}>
									{activeTab === "call" ? "Заказать звонок" : "Отправить сообщение"}
								</button>
							</form>
						</div>

						<div className={styles.rightColumn}>
							<h3 className={styles.contactsTitle}>Наши контакты</h3>
							<div className={styles.contactRow}>
								<div>
									<span className={styles.contactLabel}>Номер телефона</span>
									<p className={styles.contactValue}>{contactInfo.phone}</p>
								</div>
								<div>
									<span className={styles.contactLabel}>Почта</span>
									<p className={styles.contactValue}>{contactInfo.email}</p>
								</div>
							</div>

							<div className={styles.contactBlock}>
								<span className={styles.contactLabel}>Адрес</span>
								<p className={styles.contactValue}>{contactInfo.address}</p>
							</div>

							<div className={styles.map}>
								<iframe
										title="map"
										src="https://yandex.ru/map-widget/v1/?um=constructor%3A6b9777084ffcf5a19701ec82df666c91e0d15e1a7e096f387b6dfda3445d44a8&source=constructor"
										width="100%"
										height="100%"
										frameBorder="0"
								/>
							</div>
						</div>
					</div>
				</div>
				<Modal isOpen={isSuccessOpen} onClose={() => setIsSuccessOpen(false)} className={styles.successModal}>
					<div className={styles.successModalBody}>
						<p className={styles.successTitle}>Супер!</p>
						<p className={styles.successSubtitle}>Ожидайте нашего ответа</p>
						<button type="button" className={styles.successButton} onClick={() => setIsSuccessOpen(false)}>
							Отлично
						</button>
					</div>
				</Modal>
			</section>
	);
};


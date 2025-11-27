import { useEffect } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { clsx } from "clsx";
import styles from "./Modal.module.css";

type ModalProps = {
	isOpen: boolean;
	onClose: () => void;
	children: ReactNode;
	className?: string;
};

export const Modal = ({ isOpen, onClose, children, className }: ModalProps) => {
	useEffect(() => {
		if (!isOpen) {
			return;
		}
		const handleEsc = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				onClose();
			}
		};

		document.addEventListener("keydown", handleEsc);
		return () => {
			document.removeEventListener("keydown", handleEsc);
		};
	}, [isOpen, onClose]);

	if (!isOpen) {
	 return null;
	}

	return createPortal(
			<div className={styles.backdrop} onClick={onClose}>
				<div className={clsx(styles.modal, className)} onClick={(event) => event.stopPropagation()}>
					{children}
				</div>
			</div>,
			document.body
	);
};


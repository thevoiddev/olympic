import { Header } from "./header/Header";
import { TourSteps } from "./tour-steps/TourSteps";
import { Schedule } from "./schedule/Schedule";
import { CostCalculator } from "./cost-calculator/CostCalculator";
import { Testimonials } from "./testimonials/Testimonials";
import { ContactSection } from "./contact/ContactSection";

export const HomePage = () => {
	return (
			<div>
				<Header />
				<main>
					<TourSteps/>
					<Schedule/>
					<CostCalculator/>
					<Testimonials/>
					<ContactSection/>
				</main>
			</div>
	);
};
import { Footer } from "./Footer";
import { Navigation } from "./Navigation";
import { Outlet } from "react-router";

export const BaseLayout = () => {
	return (
			<>
				<Navigation/>
				<Outlet/>
				<Footer/>
			</>
	);
};
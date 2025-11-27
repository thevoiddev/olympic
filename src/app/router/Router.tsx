import { createBrowserRouter } from "react-router";
import { HomePage } from "../../pages/home-page/ui/HomePage";
import { BaseLayout } from "../../shared/ui/base-layout";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <BaseLayout/>,
		children: [
			{
				index: true,
				element: <HomePage/>
			}
		]
	}
]);
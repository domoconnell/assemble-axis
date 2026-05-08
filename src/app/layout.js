import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppContextProvider } from "../app_name_placeholder/context/app-context.jsx";
import { BrowserContextProvider } from "../app_name_placeholder/context/browser-context";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata = {
	title: "app_name_placeholder",
	description: "app_name_placeholder",
};

export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
				<AppContextProvider>
					<BrowserContextProvider>
						{children}
					</BrowserContextProvider>
				</AppContextProvider>
			</body>
		</html>
	);
}

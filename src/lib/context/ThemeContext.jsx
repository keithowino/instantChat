import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
	const [theme, setTheme] = useState("coffee");

	// Load saved theme on first render
	useEffect(() => {
		const savedTheme = localStorage.getItem("theme");
		if (savedTheme) {
			setTheme(savedTheme);
		}
	}, []);

	// Apply theme to <html> and persist
	useEffect(() => {
		document.documentElement.setAttribute("data-theme", theme);
		localStorage.setItem("theme", theme);
	}, [theme]);

	// toggle helper
	const toggleTheme = () => {
		setTheme((prev) => (prev === "coffee" ? "cupcake" : "coffee"));
	};

	return (
		<ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
			{children}
		</ThemeContext.Provider>
	);
};

// custom hook (cleaner usage)
export const useTheme = () => useContext(ThemeContext);

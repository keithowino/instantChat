import React from "react";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import ChatRoom from "./pages/ChatRoom";
import { Route, Routes } from "react-router-dom";
import PageNotFound from "./pages/PageNotFound";
import { Protected } from "./routes/Protected";

const App = () => {
	return (
		<>
			<Navbar />
			<Routes>
				<Route path="/" element={<Login />} />
				<Route
					path="/room"
					element={
						<Protected>
							<ChatRoom />
						</Protected>
					}
				/>
				<Route path="/*" element={<PageNotFound />} />
			</Routes>
		</>
	);
};

export default App;

import { Navigate } from "react-router-dom";
import { userAuth } from "../lib/context/AuthContext";

export const Protected = ({ children }) => {
	const { currentUser } = userAuth();

	if (!currentUser) {
		return <Navigate to="/" replace={true} />;
	}

	return children;
};

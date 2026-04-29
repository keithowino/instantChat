import {
	GoogleAuthProvider,
	onAuthStateChanged,
	signInWithPopup,
	signInWithRedirect,
	signOut,
} from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../firebase.config";

// create context
export const AuthContext = createContext();

// provider context
export const AuthProvider = ({ children }) => {
	const [currentUser, setCurrentUser] = useState(null);
	const [isLoading, setIsLoading] = useState(true);

	// // signin with google
	// const signInWithGoogle = () => {
	// 	const provider = new GoogleAuthProvider();
	// 	signInWithRedirect(auth, provider);
	// };

	const signInWithGoogle = async () => {
		const provider = new GoogleAuthProvider();
		const result = await signInWithPopup(auth, provider);
		// console.log("LOGIN RESULT:", result.user);
	};

	const logout = () => signOut(auth);

	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, (user) => {
			setCurrentUser(user);
			setIsLoading(false);
		});
		return unsubscribe;
	}, []);

	const value = {
		currentUser,
		setCurrentUser,
		signInWithGoogle,
		logout,
	};

	return (
		<AuthContext.Provider value={value}>
			{!isLoading && children}
		</AuthContext.Provider>
	);
};

export const userAuth = () => {
	return useContext(AuthContext);
};

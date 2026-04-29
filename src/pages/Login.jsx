import { useEffect } from "react";
import { userAuth } from "../lib/context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
	const { currentUser, signInWithGoogle } = userAuth();

	const navigate = useNavigate();

	const handleLogin = async () => {
		try {
			await signInWithGoogle();
		} catch (error) {
			console.error(error);
		}
	};

	// useEffect(() => {
	// 	if (currentUser) {
	// 		navigate("/room");
	// 	}
	// }, []);

	useEffect(() => {
		if (currentUser) {
			navigate("/room");
		}
	}, [currentUser, navigate]);

	return (
		<div className="hero min-h-screen bg-base-200">
			<div className="hero-content text-center">
				<div className="max-w-md">
					<h1 className="text-5xl font-bold">Hello there 👋🏻</h1>
					<p className="py-6">
						Join the conversation, meet new people, and make
						connections in one shared room.
					</p>
					<button onClick={handleLogin} className="btn">
						Login With Google
					</button>
				</div>
			</div>
		</div>
	);
};

export default Login;

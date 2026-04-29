import React from "react";
import { userAuth } from "../lib/context/AuthContext";
import { useTheme } from "../lib/context/ThemeContext";

const Navbar = () => {
	const { currentUser, logout } = userAuth();
	const { theme, toggleTheme } = useTheme();

	const handleLogout = async () => {
		try {
			await logout();
		} catch (error) {
			console.log(error);
		}
	};

	return (
		<div className="navbar fixed z-10 bg-neutral text-neutral-content">
			<div className="container-wrap">
				<div className="flex-1">
					<a className="btn btn-ghost normal-case text-xl">
						instantChat
					</a>
				</div>
				<div>
					{currentUser && (
						<div className="dropdown dropdown-end">
							<label
								tabIndex={0}
								className="btn btn-ghost btn-circle avatar"
							>
								<div className="w-10 rounded-full">
									<img src={currentUser.photoURL} />
								</div>
							</label>
							<ul
								tabIndex={0}
								className="mt-3 p-2 shadow menu menu-compact dropdown-content bg-base-100 rounded-box w-52 flex flex-col gap-4"
							>
								<li>
									<a className="justify-between">
										Profile
										<span className="badge">New</span>
									</a>
								</li>
								<li>
									<button
										className="btn btn-md btn-primary flex items-center justify-center"
										onClick={toggleTheme}
									>
										{theme === "cupcake"
											? "🌙 coffe"
											: "☀️ cupcake"}
									</button>
								</li>
								<li>
									<button
										className="btn btn-md btn-primary flex items-center justify-center "
										onClick={handleLogout}
									>
										Logout
									</button>
								</li>
							</ul>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default Navbar;

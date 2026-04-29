import React from "react";
import { images } from "../constants";
import { userAuth } from "../lib/context/AuthContext";

const Navbar = () => {
	const { currentUser, logout } = userAuth();

	const handleLogout = async () => {
		try {
			await logout();
		} catch (error) {
			console.log(error);
		}
	};

	return (
		<div className="navbar bg-neutral text-neutral-content">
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
									<img src={images.user_icon_placeholder} />
								</div>
							</label>
							<ul
								tabIndex={0}
								className="mt-3 p-2 shadow menu menu-compact dropdown-content bg-base-100 rounded-box w-52"
							>
								<li>
									<a className="justify-between">
										Profile
										<span className="badge">New</span>
									</a>
								</li>
								<li>
									<a>Settings</a>
								</li>
								<li>
									{/* <a>Logout</a> */}
									<button
										className="btn btn-primary"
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

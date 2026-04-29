import { useState } from "react";

const SendMessage = () => {
	const [value, setValue] = useState("");

	console.log(value);

	const handleSubmit = (e) => {
		e.preventDefault();
		// ...
		setValue("");
	};

	return (
		<div className="bg-gray-200 fixed w-full bottom-0 py-10 shadow-lg">
			<form onSubmit={handleSubmit} className="px-2 container-wrap flex">
				<input
					type="text"
					placeholder="Type here"
					className="input w-full focus:outline-none bg-gray-100 rounded-r-none text-base-100"
					value={value}
					onChange={(e) => setValue(e.target.value)}
				/>
				<button
					className="bg-gray-500 w-auto text-white text-sm px-5 rounded-r-md"
					type="submit"
				>
					Send
				</button>
			</form>
		</div>
	);
};

export default SendMessage;

import React from "react";
import { images } from "../../constants";
import { userAuth } from "../../lib/context/AuthContext";

const Message = ({ bubble }) => {
	const { currentUser } = userAuth();

	return (
		<div>
			<div
				className={`chat ${bubble.uid === currentUser.uid ? "chat-end" : "chat-start"}`}
			>
				<div className="chat-image avatar">
					<div className="w-10 rounded-full">
						<img src={bubble.avatar} />
					</div>
				</div>
				<div className="chat-header">{bubble.name}</div>
				<div
					className={`chat-bubble ${bubble.uid === currentUser.uid ? "chat-bubble-secondary" : "chat-bubble-accent"}`}
				>
					{bubble.text}
				</div>
				<div className="chat-footer opacity-50">Delivered</div>
			</div>
		</div>
	);
};

export default Message;

import React from "react";
import ChatBox from "../components/chatroom/ChatBox";
import SendMessage from "../components/chatroom/SendMessage";

const ChatRoom = () => {
	return (
		<div>
			<ChatBox />
			<SendMessage />
		</div>
	);
};

export default ChatRoom;

import React from "react";
import { dummyMsg } from "../../lib/DynamicData";
import Message from "./Message";

const ChatBox = () => {
	return (
		<div className="pb-44 pt-20 container-wrap">
			{dummyMsg.map((item) => {
				return <Message bubble={item} key={item.id} />;
			})}
		</div>
	);
};

export default ChatBox;

import React from "react";
import { images } from "../../constants";

const Message = ({ bubble }) => {
	return (
		<div>
			<div className="chat chat-start">
				<div className="chat-image avatar">
					<div className="w-10 rounded-full">
						<img src={images.user_icon_placeholder} />
					</div>
				</div>
				<div className="chat-header">{bubble.name}</div>
				<div className="chat-bubble chat-bubble-secondary">
					{bubble.msg}
				</div>
				<div className="chat-footer opacity-50">Delivered</div>
			</div>
			{/* <div className="chat chat-end">
				<div className="chat-image avatar">
					<div className="w-10 rounded-full">
						<img src={images.user_icon_placeholder} />
					</div>
				</div>
				<div className="chat-header">
					Anakin
					<time className="text-xs opacity-50">12:46</time>
				</div>
				<div className="chat-bubble chat-bubble-accent">
					I hate you!
				</div>
				<div className="chat-footer opacity-50">Seen at 12:46</div>
			</div> */}
		</div>
	);
};

export default Message;

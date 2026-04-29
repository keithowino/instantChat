import { useEffect, useRef, useState } from "react";
import Message from "./Message";
import {
	collection,
	limit,
	onSnapshot,
	orderBy,
	query,
} from "firebase/firestore";
import { db } from "../../lib/firebase.config";

const ChatBox = () => {
	const [bubbles, setbubbles] = useState([]);

	const endOfMessagesRef = useRef();

	const scrollToBottom = () => {
		endOfMessagesRef.current.scrollIntoView({ behavior: "smooth" });
	};

	useEffect(scrollToBottom, [bubbles]);

	useEffect(() => {
		const q = query(
			collection(db, "instantChatMsg"),
			orderBy("createdAt"),
			limit(50),
		);
		const unsubscribe = onSnapshot(q, (querySnapshot) => {
			const messages = [];
			querySnapshot.forEach((doc) => {
				messages.push({ ...doc.data(), id: doc.id });
			});
			setbubbles(messages);
		});

		return () => unsubscribe;
	}, []);

	return (
		<div className="pb-44 pt-20 container-wrap">
			{bubbles.map((item) => {
				return <Message bubble={item} key={item.id} />;
			})}
			<div ref={endOfMessagesRef}></div>
		</div>
	);
};

export default ChatBox;

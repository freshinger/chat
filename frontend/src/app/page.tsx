'use client';
import { useSocket } from "@/components/SocketProvider";
import { FormEvent, useEffect, useState } from "react";
import styles from "./page.module.css";

interface Message {
	message: string;
}

export default function Home() {
	const [messages, setMessages] = useState<Message[]>([]);
  const socket = useSocket();
  
  useEffect(() => {
    if (!socket) return;
  
    socket.onmessage = (ev) => {
      console.log(ev);
      setMessages((prevMessages) => [...prevMessages, {
        message: ev.data
      }]);
    }
    return () => {
      socket.close();
    }
  }, [socket]);

const sendMessage = (e: FormEvent<HTMLFormElement>) => {
		if (!socket) {
			alert('Socket not connected');
			return;
		}
		e.preventDefault();
		const form = e.currentTarget
		const formData = new FormData(form);
		const message = formData.get('message') as string
		socket.send(message);
		form.reset();
	}

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div>
          {messages.map((message, index) => (
						<div key={index}>
							{message.message}
						</div>
					))}
        </div>
        <form onSubmit={sendMessage}>
          <input type="text" name="message"/>
          <button type="submit">Submit</button>
        </form>
      </main>
      <footer className={styles.footer}>
        
      </footer>
    </div>
  );
}

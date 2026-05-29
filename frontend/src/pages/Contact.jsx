import { useState } from "react";
import { createContact } from "../api/contactApi";

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });

    const handleSubmit = async (e) => {
        e.preventDefault();
        await createContact(form);
        alert("Message sent!");
    };

    return (
        <form onSubmit={handleSubmit} className="p-6 text-white">
            <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <textarea placeholder="Message" onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <button className="bg-blue-600 p-2 mt-2">Send</button>
        </form>
    );
}
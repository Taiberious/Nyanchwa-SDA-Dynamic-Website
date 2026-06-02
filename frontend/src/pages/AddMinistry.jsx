import { useState } from "react";
import axios from "../api/axios";

export default function AddMinistry() {
    const [form, setForm] = useState({
        name: "",
        slug: "",
        description: "",
        mission: "",
        contactEmail: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]:
                e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post(
                "/ministries",
                form
            );

            alert("Ministry created");
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="max-w-2xl">
            <h1 className="text-3xl font-bold mb-6">
                Add Ministry
            </h1>

            <form
                onSubmit={handleSubmit}
                className="space-y-4"
            >
                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-gray-800"
                />

                <input
                    type="text"
                    name="slug"
                    placeholder="Slug"
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-gray-800"
                />

                <textarea
                    name="description"
                    placeholder="Description"
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-gray-800"
                />

                <textarea
                    name="mission"
                    placeholder="Mission"
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-gray-800"
                />

                <input
                    type="email"
                    name="contactEmail"
                    placeholder="Email"
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-gray-800"
                />

                <button className="bg-blue-600 px-6 py-3 rounded-lg">
                    Create Ministry
                </button>
            </form>
        </div>
    );
}
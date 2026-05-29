import { useEffect, useState } from "react";
import { getEvents } from "../api/eventApis";

export default function Events() {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        getEvents().then((res) => setEvents(res.data));
    }, []);

    return (
        <div className="p-6 text-white">
            <h1 className="text-2xl">Church Events</h1>
            {events.map((e) => (
                <div key={e._id} className="border p-3 mt-2">
                    <h2>{e.title}</h2>
                    <p>{e.description}</p>
                </div>
            ))}
        </div>
    );
}
import { Link } from "react-router-dom";

export default function MinistriesCard({ title, desc, slug }) {
    return (
        <Link to={`/ministries/${slug}`}>
            <div className="border p-3 text-white cursor-pointer hover:bg-gray-800 transition rounded-lg">
                <h2>{title}</h2>
                <p>{desc}</p>
            </div>
        </Link>
    );
}
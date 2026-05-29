export default function MinistriesCard({ title, desc }) {
    return (
        <div className="border p-3 text-white">
            <h2>{title}</h2>
            <p>{desc}</p>
        </div>
    );
}
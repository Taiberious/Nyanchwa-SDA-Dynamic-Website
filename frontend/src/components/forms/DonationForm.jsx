export default function DonationForm() {
    return (
        <div className="p-4 text-white">
            <input placeholder="Phone" className="block mb-2" />
            <input placeholder="Amount" className="block mb-2" />
            <button>Donate</button>
        </div>
    );
}
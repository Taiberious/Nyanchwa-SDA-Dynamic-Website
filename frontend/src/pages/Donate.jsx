import { useState } from "react";
import { makeDonation } from "../api/donationApi";

export default function Donate() {
    const [phone, setPhone] = useState("");
    const [amount, setAmount] = useState("");

    const handleDonate = async () => {
        await makeDonation({ phone, amount });
        alert("Check your phone for M-Pesa prompt");
    };

    return (
        <div className="p-6 text-white">
            <input placeholder="Phone" onChange={(e) => setPhone(e.target.value)} />
            <input placeholder="Amount" onChange={(e) => setAmount(e.target.value)} />
            <button onClick={handleDonate}>Donate</button>
        </div>
    );
}
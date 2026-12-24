"use client";
import { useState } from "react";
export default function Page() {
    const [email, setEmail] = useState(""); // state (dynamic data) - client side only
    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert(`Submitted email: ${email}`);
    }
    return (
        <div>
            <form onSubmit={onSubmit} className="flex flex-col gap-2">
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="border p-2"
                />
                <button type="submit" className="border p-2">Submit</button>
            </form>
            <div className="mt-2">Email: {email}</div>
        </div>
    );
}
import Conference from "@/components/Conference";
import Link from "next/link";

export default function Conferences()
{
    return(
        <div className="container">
            <Link href="/">← Home</Link>
            <Conference />
        </div>
    )
}
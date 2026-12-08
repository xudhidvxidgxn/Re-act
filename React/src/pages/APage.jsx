import { Link } from "react-router-dom";

export default function APage() {
    return (
        <div>
            <h1 className="text-3xl font-bold underline">
                Hello World!
            </h1>
            AAA
            <a href="/">counter</a>
            <br />
            <Link to='/'>counter</Link>
        </div>
    )
}

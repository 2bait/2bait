import Link from "next/link";

export default function NotFound() {
    return (
        <div className="page-404">
            <h2>4<span>0</span>4</h2>
            <p>Ooops! This page doesn't even exist</p>
            <Link className="button" href="/">Go To The Homepage ?</Link>
        </div>
    );
};


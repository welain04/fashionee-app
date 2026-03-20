import { useState } from 'react'

import FindUsLink from '../components/FindUsLink'

const LINKS = [
    { id: 1, title: "FB", href: "", line: true },
    { id: 2, title: "TW", href: "", line: true },
    { id: 3, title: "INS", href: "", line: true },
    { id: 4, title: "PT", href: "", line: false },
];

function FindUsLinks() {
    return (
        <div className="find-us-links">
            {LINKS.map((link) => (
                <FindUsLink key={link.id} title={link.title}
                    href={link.href} line={link.line} />
            ))}
        </div>
    );
}

export default FindUsLinks
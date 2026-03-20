function FindUsLink({ line, title, href }) {
    return (
        <>
            <div className="find-us-link">
                <a href={href}>{title}</a>
            </div>
            {line && <div className="line"></div>}
        </>
    );
}

export default FindUsLink
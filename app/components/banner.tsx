import content from "../../src/data/content";

export default function Banner () {
    const { banner } = content.hero;

    return (
        <div className="hero-orbit">
            <div className="hero-avatar">
                    <span>{banner.role}</span>
                    <p>{banner.quote}</p>
            </div>
            <div className="hero-pill">
                <span>{banner.experience.value}</span> {banner.experience.label}
            </div>
            <div className="hero-badge">
                <span className="meta-label">{banner.focus.label}</span>
                <strong>{banner.focus.items.join(" • ")}</strong>
            </div>
        </div>
    );
};

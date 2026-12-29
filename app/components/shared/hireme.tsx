import SectionLink from './sectionLink';
import content from '../../../src/data/content';
import type { CallToAction } from '../../../src/data/content';

type HireMeProps = CallToAction & {
    /** Decorative icon. */
    children: React.ReactNode;
};

export default function HireMe({ caption, description, action, children }: HireMeProps) {
    return (
        <aside className="hire-banner" aria-label={caption}>
            <div className="hire-icon" aria-hidden="true">
                {children}
            </div>
            <div className="hire-content">
                <h2>{caption}</h2>
                {description ? <p>{description}</p> : null}
            </div>
            <SectionLink section="contact" className="hire-cta" aria-label={content.callToActionLinkLabel(action)}>
                {action}
            </SectionLink>
        </aside>
    );
};

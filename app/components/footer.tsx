import resume from "../../src/data/resume";
import content from "../../src/data/content";
import SocialMedia from './social_media';

// Rendered at build time, so the year is the year of the last deploy.
const year = new Date().getFullYear();
const github = resume.about.social.find((profile) => profile.network.toLowerCase() === 'github');

export default function Footer() {
    const { footer } = content;

    return (
        <footer className="page-footer">
            <div className="footer-top">
                <SocialMedia profiles={resume.about.social} />
            </div>
            <div className="footer-bottom">
                <p className='copyright'>
                    {footer.builtBy}&nbsp;
                    {github ? (
                        <a
                            href={github.url}
                            target='_blank'
                            rel='noopener noreferrer'
                            aria-label={footer.copyrightLinkLabel(year, resume.name)}>
                            {footer.copyright(year, resume.name)}
                        </a>
                    ) : footer.copyright(year, resume.name)}. {footer.rights}
                </p>
            </div>
        </footer>
    );
};

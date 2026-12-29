import Section from '../shared/section';
import ContactForm from './contact_form';
import content from '../../../src/data/content';

export default function ContactSection() {
    return (
        <Section id="contact" heading={content.sections.contact}>
            <ContactForm />
        </Section>
    );
};

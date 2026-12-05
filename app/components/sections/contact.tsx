import Section from '../shared/section';
import ContactForm from './contact_form';
import { TextHighlight } from '../shared/textHighlight';

export default function ContactSection() {
    return (
        <Section id="contact" title="Contact"
            subtitle={<>
                Where can I create the  {" "}
                <TextHighlight
                    variant="underline"
                    color="neonPurple"
                >
                    most impact?
                </TextHighlight>
            </>}>
            <ContactForm />

        </Section>
    );
};

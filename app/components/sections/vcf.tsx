import vCard from '../vcard/vCard';
import QRCode from 'react-qr-code';
import { ResumeAbout } from "../../../src/data/types";
import content from '../../../src/data/content';

type VCardProps = {
    about: ResumeAbout;
};


export default function Vcf({ about }:VCardProps)  {

    const vcf = vCard();
    vcf.version = '3.0';
    //set basic  properties
    vcf.firstName = `${about.firstName}`;
    vcf.middleName = `${about.middleName}`;
    vcf.lastName = `${about.lastName}`;
    vcf.organization = `${about.organization}`;

    vcf.workPhone = `${about.phone}`;
    vcf.workUrl = `${about.website}`;
    vcf.workEmail = `${about.email}`;
    vcf.email = `${about.email}`;
    //set social media URLs
    //vCard.socialUrls['facebook'] = 'https://...';
    //vCard.socialUrls['linkedIn'] = 'https://...';
    //vCard.socialUrls['twitter'] = 'https://...';
    //vCard.socialUrls['flickr'] = 'https://...';
    //vCard.socialUrls['custom'] = 'https://...';


    const card = vcf.getFormattedString();
    const fullName = [about.firstName, about.lastName].filter(Boolean).join(' ');
    const fileName = fullName.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'contact';

    return (
        <>
            <div className="qr-code-placeholder">
                <QRCode size={128}
                    value={card}
                    title={content.about.vcard.qrTitle(fullName)} />
            </div>
            <a className="qr-caption"
                download={`${fileName}.vcf`}
                href={`data:text/vcard;charset=utf-8,${encodeURIComponent(card)}`}
                aria-label={content.about.vcard.downloadLabel(fullName)}>
                {content.about.vcard.caption}
            </a>
        </>
    );
};

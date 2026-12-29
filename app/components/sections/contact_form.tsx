import React from 'react';
import content from '../../../src/data/content';

export default function ContactForm() {
    const { contactForm: text } = content;

    return (
        <form
            name="contact"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            autoComplete='on'
            className="card contact-card fade-in-up"
            aria-label={text.label}
        >
            <input type="hidden" name="form-name" value="contact" />
            <p style={{ display: 'none' }}>
                <label>
                    {text.honeypot} <input name="bot-field" />
                </label>
            </p>
            <div className="form-row">
                <div className="form-field">
                    <label htmlFor="name">{text.fields.name}</label>
                    <input id="name" name="name" type="text" autoComplete='name' required />
                </div>
                <div className="form-field">
                    <label htmlFor="title">{text.fields.title}</label>
                    <input id="title" name="title" type="text" autoComplete='organization-title' />
                </div>
            </div>
            <div className="form-row">
                <div className="form-field">
                    <label htmlFor="organization">{text.fields.organization}</label>
                    <input id="organization" name="organization" type="text" autoComplete='organization' />
                </div>
                <div className="form-field">
                    <label htmlFor="email">{text.fields.email}</label>
                    <input id="email" name="email" type="email" autoComplete='email' required />
                </div>
            </div>
            <fieldset className="form-field">
                <legend>{text.interests.legend}</legend>
                <div className="checkbox-grid">
                    {text.interests.options.map((option) => (
                        <label key={option.value}>
                            <input type="checkbox" name="interest" value={option.value} />
                            {option.label}
                        </label>
                    ))}
                </div>
            </fieldset>
            <div className="form-field">
                <label htmlFor="message">{text.fields.message}</label>
                <textarea id="message" name="message" rows={5} required />
            </div>
            <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                    {text.submit}
                </button>
            </div>
        </form>
    );
};

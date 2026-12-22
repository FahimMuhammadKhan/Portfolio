import { useEffect, useRef, useState } from 'react';
import { Facebook, Github, Instagram, Linkedin, Link2, Mail, MessageCircle, Phone, X } from 'lucide-react';
import { profile } from '../../content.js';
import './ContactStrips.css';

const icons = {
  email: Mail, linkedin: Linkedin, github: Github, instagram: Instagram,
  facebook: Facebook, whatsapp: MessageCircle, phone: Phone,
};

const contacts = [
  { label: 'Email', url: profile.email && `mailto:${profile.email}` },
  ...profile.links,
];
if (!profile.email && !profile.links.length) {
  // The concept portfolio has no verified accounts. Keep previews on this page.
  contacts.push({ label: 'LinkedIn' }, { label: 'GitHub' }, { label: 'Instagram' });
}

export function ContactStrips() {
  const [open, setOpen] = useState(false);
  const rail = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (!rail.current.contains(event.target)) setOpen(false);
    }
    function escape(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current.focus();
      }
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <aside ref={rail} className="contact-strips" aria-label="Contact shortcuts">
      <button className="strip-trigger" type="button" ref={trigger}
        aria-label={open ? 'Close contact shortcuts' : 'Open contact shortcuts'}
        aria-controls="contact-links" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={20} /> : <Mail size={19} />}
      </button>
      <div id="contact-links" className="strip-list">
        {contacts.map(({ label, url }, index) => {
          const Icon = icons[label.toLowerCase()] ?? Link2;
          return (
            <a key={label} className="contact-strip" style={{ '--order': index }}
              href={url || '#contact'} aria-label={url ? label : `${label} · Contact section`}
              onClick={() => setOpen(false)}>
              <span>{label}</span>
              <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
            </a>
          );
        })}
      </div>
    </aside>
  );
}

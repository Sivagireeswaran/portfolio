import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
const ContactCTA:React.FC=()=> <section className="border-t rule py-24"><div className="container mx-auto px-4 sm:px-6"><p className="eyebrow">Have a challenge in mind?</p><h2 className="section-title mt-6 max-w-3xl">Let’s build something useful together.</h2><Link to="/contact" className="editorial-link mt-10">Get in touch <ArrowUpRight size={18}/></Link></div></section>;
export default ContactCTA;

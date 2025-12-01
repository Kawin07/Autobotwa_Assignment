import { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    contactMethod: '',
    contactInfo: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: value,
      ...(name === 'contactMethod' ? { contactInfo: '' } : {})
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name';
    if (!formData.contactMethod) newErrors.contactMethod = 'Please select a contact method';
    if (formData.contactMethod && !formData.contactInfo.trim()) {
      newErrors.contactInfo = formData.contactMethod === 'email' 
        ? 'Please enter your email' 
        : 'Please enter your phone number';
    }
    if (!formData.message.trim()) newErrors.message = 'Please enter a message';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    console.log('Form submitted:', formData);
    setSuccess(true);
    setFormData({ name: '', email: '', company: '', contactMethod: '', contactInfo: '', message: '' });
    setErrors({});
    
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <>
      <style jsx global>{`
        .field {
          position: relative;
          margin-bottom: 1.5rem;
        }

        .field label {
          position: absolute;
          left: 1rem;
          top: 0.875rem;
          color: rgba(148, 163, 184, 0.7);
          font-size: 0.9375rem;
          pointer-events: none;
          transition: all 0.2s ease;
          background: transparent;
          padding: 0 0.25rem;
          z-index: 1;
        }

        .field input:focus + label,
        .field input:not(:placeholder-shown) + label,
        .field textarea:focus + label,
        .field textarea:not(:placeholder-shown) + label,
        .field select:focus + label,
        .field select.has-value + label {
          top: -0.625rem;
          left: 0.75rem;
          font-size: 0.75rem;
          color: rgba(167, 139, 250, 1);
          background: linear-gradient(to bottom, transparent 50%, rgba(15, 23, 42, 0.8) 50%);
        }

        .field input:focus,
        .field textarea:focus,
        .field select:focus {
          box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.1);
        }

        .drop-area {
          transition: all 0.2s ease;
        }

        .drop-area:hover {
          border-color: rgba(167, 139, 250, 0.5);
          background: rgba(167, 139, 250, 0.05);
        }

        .success {
          animation: slideDown 0.3s ease;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .field label,
          .drop-area,
          button {
            transition: none;
          }
          
          .success {
            animation: none;
          }
        }
      `}</style>

      <div className="max-w-3xl mx-auto px-6 py-20">
        <section id="contact" aria-labelledby="contact-title" className="px-4">
          
          <h2 id="contact-title" className="text-2xl sm:text-3xl font-semibold text-white text-center mb-6">
            Get in touch
          </h2>
          <p className="text-center text-slate-400 mb-8">
            Tell us about your project or request a demo — we'll get back within 24 hours.
          </p>

          {success && (
            <div role="status" aria-live="polite" className="success mb-6 mx-auto max-w-xl bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <svg className="w-6 h-6 text-emerald-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <div>
                  <p className="text-emerald-300 font-medium">Thanks for reaching out!</p>
                  <p className="text-emerald-400/80 text-sm">We'll contact you soon.</p>
                </div>
              </div>
            </div>
          )}

          <div className="mx-auto max-w-xl bg-white/4 backdrop-blur-md border border-white/8 rounded-3xl p-6 sm:p-8 shadow-lg">
            
            <form onSubmit={handleSubmit} noValidate>
              
              <div className="field">
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder=" "
                  aria-required="true"
                  className="w-full rounded-xl bg-transparent border border-white/10 px-4 py-3 text-white placeholder-transparent focus:ring-4 focus:ring-violet-700/20 focus:border-violet-500/50 outline-none transition"
                />
                <label htmlFor="name">Your name</label>
                {errors.name && <p className="text-xs text-rose-400 mt-1" role="alert">{errors.name}</p>}
              </div>

              <div className="field">
                <input 
                  type="text" 
                  id="company" 
                  name="company" 
                  value={formData.company}
                  onChange={handleChange}
                  placeholder=" "
                  className="w-full rounded-xl bg-transparent border border-white/10 px-4 py-3 text-white placeholder-transparent focus:ring-4 focus:ring-violet-700/20 focus:border-violet-500/50 outline-none transition"
                />
                <label htmlFor="company">Company (optional)</label>
              </div>

              <div className="field">
                <select 
                  id="contact-method" 
                  name="contactMethod"
                  value={formData.contactMethod}
                  onChange={handleChange}
                  aria-required="true"
                  className={`w-full rounded-xl bg-slate-900/50 border border-white/10 px-4 py-3 text-white focus:ring-4 focus:ring-violet-700/20 focus:border-violet-500/50 outline-none transition appearance-none cursor-pointer ${formData.contactMethod ? 'has-value' : ''}`}
                >
                  <option value="" disabled hidden></option>
                  <option value="email" className="bg-slate-900">Email</option>
                  <option value="phone" className="bg-slate-900">Phone</option>
                </select>
                <label htmlFor="contact-method">Preferred contact method</label>
                {errors.contactMethod && <p className="text-xs text-rose-400 mt-1" role="alert">{errors.contactMethod}</p>}
              </div>

              {formData.contactMethod && (
                <div className="field">
                  <input 
                    type={formData.contactMethod === 'email' ? 'email' : 'tel'}
                    id="contact-info" 
                    name="contactInfo" 
                    value={formData.contactInfo}
                    onChange={handleChange}
                    placeholder=" "
                    aria-required="true"
                    className="w-full rounded-xl bg-transparent border border-white/10 px-4 py-3 text-white placeholder-transparent focus:ring-4 focus:ring-violet-700/20 focus:border-violet-500/50 outline-none transition"
                  />
                  <label htmlFor="contact-info">
                    {formData.contactMethod === 'email' ? 'Your email address' : 'Your phone number'}
                  </label>
                  {errors.contactInfo && <p className="text-xs text-rose-400 mt-1" role="alert">{errors.contactInfo}</p>}
                </div>
              )}

              <div className="field">
                <textarea 
                  id="message" 
                  name="message" 
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder=" "
                  aria-required="true"
                  className="w-full rounded-xl bg-transparent border border-white/10 px-4 py-3 text-white placeholder-transparent focus:ring-4 focus:ring-violet-700/20 focus:border-violet-500/50 outline-none transition resize-none"
                ></textarea>
                <label htmlFor="message">Tell us about your project</label>
                {errors.message && <p className="text-xs text-rose-400 mt-1" role="alert">{errors.message}</p>}
              </div>

              <div className="field">
                <div className="drop-area border-2 border-dashed border-white/10 rounded-xl p-6 text-center bg-white/2 cursor-pointer" onClick={() => document.getElementById('file-upload').click()}>
                  <svg className="w-10 h-10 text-slate-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                  </svg>
                  <p className="text-slate-400 text-sm mb-2">Drag and drop or</p>
                  <span className="inline-block px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white text-sm cursor-pointer transition">
                    Choose file
                  </span>
                  <input 
                    type="file" 
                    id="file-upload" 
                    name="file-upload" 
                    className="sr-only"
                  />
                  <p className="text-xs text-slate-500 mt-3">Max 10MB — <span className="text-violet-400">mp3</span>, .wav accepted</p>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-full px-6 py-3 font-semibold shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 focus:ring-4 focus:ring-violet-500/30 outline-none"
              >
                Send message
              </button>

              <p className="text-xs text-slate-400 text-center mt-4">
                We respect your privacy. Attachments are only used for demo purposes.
              </p>

            </form>

          </div>

        </section>
      </div>
    </>
  );
}

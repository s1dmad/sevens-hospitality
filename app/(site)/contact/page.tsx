import React from 'react'

export const metadata = {
  title: 'Contact | Sevens Hospitality',
}

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif text-accent-2 mb-4">Request a Callback</h1>
        <p className="text-muted text-lg">
          Leave your details and our team will get back to you promptly to discuss your project needs.
        </p>
      </div>

      <div className="bg-surface border border-border p-8 shadow-sm">
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium text-text">Name <span className="text-accent">*</span></label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                className="w-full border border-border p-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                required
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="phone" className="block text-sm font-medium text-text">Phone <span className="text-accent">*</span></label>
              <input 
                type="tel" 
                id="phone" 
                name="phone" 
                className="w-full border border-border p-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                required
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-text">Email Address</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              className="w-full border border-border p-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="block text-sm font-medium text-text">Message</label>
            <textarea 
              id="message" 
              name="message" 
              rows={5}
              className="w-full border border-border p-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              placeholder="Tell us about your project..."
            ></textarea>
          </div>

          <button 
            type="submit" 
            className="w-full py-4 bg-accent text-surface font-medium hover:bg-accent-2 transition-colors tracking-wide"
          >
            Submit Request
          </button>
        </form>
      </div>
    </div>
  )
}

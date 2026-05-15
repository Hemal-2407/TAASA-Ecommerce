import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'
import api from '../services/api'
import toast from 'react-hot-toast'

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', subject:'', message:'' })
  const [loading, setLoading] = useState(false)
  const set = (k) => (e) => setForm(f => ({...f, [k]: e.target.value}))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/contact', form)
      toast.success(data.message)
      setForm({ name:'', email:'', phone:'', subject:'', message:'' })
    } catch (err) { toast.error(err.message) }
    finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-navy py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-30" />
        <div className="relative container-custom text-center">
          <div className="divider-gold mx-auto mb-4" />
          <h1 className="heading-lg text-white mb-3">Contact Us</h1>
          <p className="text-cream/60 max-w-xl mx-auto">Have a question or need a quote? We'd love to hear from you.</p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Info cards */}
          <div className="space-y-4">
            {[
              { Icon: Phone,  title: 'Call Us', lines: ['+91 85112 32318'], href: '+91 85112 32318' },
              { Icon: Mail,   title: 'Email Us', lines: ['info@taasaupvcprofile.com'], href: 'mailto:info@taasaupvcprofile.com' },
              { Icon: MapPin, title: 'Visit Us', lines: ['06-Bileshwar Industrial Estate, Opp. G.V.M.M., Nr. Octroi Naka', 'Odhav, Ahmedabad - 382415.'] },
              { Icon: Clock,  title: 'Working Hours', lines: ['Mon–Sat: 9:00 AM – 6:00 PM', 'Sunday: Closed'] },
            ].map(({ Icon, title, lines, href }) => (
              <a key={title} href={href || '#'} className="flex gap-4 bg-white rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-gold border border-transparent transition-all group">
                <div className="w-12 h-12 bg-gold/10 group-hover:bg-gold/20 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <div className="font-semibold text-navy text-sm mb-1">{title}</div>
                  {lines.map(l => <div key={l} className="text-gray-500 text-sm">{l}</div>)}
                </div>
              </a>
            ))}
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg p-8">
            <h2 className="font-display text-2xl font-bold text-navy mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">Name *</label>
                  <input required value={form.name} onChange={set('name')} className="input-field" placeholder="Your full name" /></div>
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">Email *</label>
                  <input required type="email" value={form.email} onChange={set('email')} className="input-field" placeholder="your@email.com" /></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">Phone</label>
                  <input type="tel" value={form.phone} onChange={set('phone')} className="input-field" placeholder="+91 98765 43210" /></div>
                <div><label className="text-sm font-medium text-gray-600 mb-1 block">Subject</label>
                  <input value={form.subject} onChange={set('subject')} className="input-field" placeholder="What is it about?" /></div>
              </div>
              <div><label className="text-sm font-medium text-gray-600 mb-1 block">Message *</label>
                <textarea required rows={5} value={form.message} onChange={set('message')} className="input-field resize-none" placeholder="Tell us about your requirement in detail..." /></div>
              <button type="submit" disabled={loading} className="btn-gold">
                <Send className="w-4 h-4" /> {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>

        {/* Map */}
        <div className="mt-10 rounded-3xl overflow-hidden shadow-lg border border-gray-100">
          <iframe
            title="Taasa UPVC Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.9!2d72.5713!3d23.0225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x4fcedd11614f6516!2sAhmedabad!5e0!3m2!1sen!2sin!4v1234567890"
            width="100%" height="400" style={{ border: 0 }} allowFullScreen loading="lazy"
          />
        </div>
      </div>
    </div>
  )
}

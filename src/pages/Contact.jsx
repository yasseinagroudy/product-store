import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({name:"", email:"", message:""});
  const [submitted, setSubmitted] = useState(false);

  const handle = e => setForm({...form, [e.target.name]: e.target.value});
  const submit = e => { e.preventDefault(); setSubmitted(true); };

  return (
    <div className="container my-5" style={{maxWidth:"600px"}}>
      <h2>Contact Us</h2>
      {submitted ? <div className="alert alert-success">Message sent! We'll get back to you soon.</div> : (
        <form onSubmit={submit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input className="form-control" name="name" value={form.name} onChange={handle} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input className="form-control" type="email" name="email" value={form.email} onChange={handle} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea className="form-control" name="message" rows="4" value={form.message} onChange={handle} required />
          </div>
          <button className="btn btn-dark">Send Message</button>
        </form>
      )}
    </div>
  );
}
export default Contact;
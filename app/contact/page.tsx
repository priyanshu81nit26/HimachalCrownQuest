export default function ContactPage() {
  return (
    <main className="page-shell contact-page">
      <section>
        <p className="eyebrow">Contact</p>
        <h1>Bring the championship to your district</h1>
        <p>
          For venue partnerships, sponsorship, colleges, media, or district operations,
          reach the organizing desk.
        </p>
        <dl className="contact-list">
          <div>
            <dt>Email</dt>
            <dd>hello@himachalcrownquest.in</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>+91 98000 12012</dd>
          </div>
          <div>
            <dt>Base</dt>
            <dd>Shimla, Himachal Pradesh</dd>
          </div>
        </dl>
      </section>
      <form className="auth-form">
        <label>
          Name
          <input required />
        </label>
        <label>
          Email
          <input type="email" required />
        </label>
        <label>
          Topic
          <select defaultValue="Partnership">
            <option>Partnership</option>
            <option>Sponsorship</option>
            <option>Candidate support</option>
            <option>Media</option>
          </select>
        </label>
        <label>
          Message
          <textarea rows={5} required />
        </label>
        <button className="primary-button compact" type="submit">
          Send
        </button>
      </form>
    </main>
  );
}

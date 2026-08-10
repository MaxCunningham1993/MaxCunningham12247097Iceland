<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Iceland Now — Adventure for 25–35s</title>
  <meta name="description" content="Iceland Now — curated adventures, food, and culture for curious travelers aged 25–35." />
  <meta property="og:title" content="Iceland Now — Adventure for 25–35s" />
  <meta property="og:description" content="Glaciers, hot springs, and midnight skies — plan your Iceland trip." />
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="logo" href="index.html">Iceland Now</a>
      <nav class="main-nav" aria-label="Main navigation">
        <a href="index.html">Home</a>
        <a href="attractions.html">Attractions</a>
        <a href="weather.html">Weather</a>
        <a href="food.html">Food & Culture</a>
        <a href="#book" class="cta">Enquire</a>
      </nav>
      <button class="nav-toggle" aria-expanded="false" aria-controls="nav">Menu</button>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="container hero-inner">
        <h1>Chase the light. Live the moment.</h1>
        <p class="lead">Iceland: glaciers, hot springs, midnight skies — curated trips for curious travelers.</p>
        <div class="hero-ctas">
          <a class="btn primary" href="attractions.html">Explore Attractions</a>
          <a class="btn ghost" href="#book">Plan my trip</a>
        </div>
      </div>
    </section>

    <section class="features container">
      <h2>Why Iceland</h2>
      <div class="grid-3">
        <article>
          <h3>Adventure</h3>
          <p>Glacier hikes, ice caves, and black-sand beaches — bucket-list experiences with local guides.</p>
        </article>
        <article>
          <h3>Photogenic</h3>
          <p>Golden-hour landscapes and aurora nights perfect for Reels and stories.</p>
        </article>
        <article>
          <h3>Sustainable</h3>
          <p>Local producers, eco-conscious tours, and low-impact travel options.</p>
        </article>
      </div>
    </section>

    <section class="featured container">
      <h2>Featured Experiences</h2>
      <div class="cards">
        <div class="card">
          <img src="https://via.placeholder.com/800x500?text=Northern+Lights" alt="Northern Lights over Iceland" />
          <h4>Northern Lights Chase</h4>
          <p>Small-group night tours with photography tips.</p>
        </div>
        <div class="card">
          <img src="https://via.placeholder.com/800x500?text=Glacier+Hike" alt="Glacier hike" />
          <h4>Glacier Hike & Ice Cave</h4>
          <p>Half-day guided hikes with safety gear included.</p>
        </div>
        <div class="card">
          <img src="https://via.placeholder.com/800x500?text=Hot+Springs" alt="Hot springs" />
          <h4>Hidden Hot Springs</h4>
          <p>Off-the-beaten-path geothermal pools and local tips.</p>
        </div>
      </div>
    </section>

    <section id="book" class="enquire container">
      <h2>Plan Your Trip</h2>
      <p>Tell us what you want and we’ll send a tailored 3-day sample itinerary.</p>
      <form id="enquiryForm" class="form" onsubmit="return handleFormSubmit(event)" action="https://formspree.io/f/your-form-id" method="POST">
        <label>
          Name
          <input type="text" name="name" id="name" required />
        </label>
        <label>
          Email
          <input type="email" name="email" id="email" required />
        </label>
        <label>
          Trip Type
          <select name="tripType" id="tripType" required>
            <option value="">Choose</option>
            <option>Guided experience</option>
            <option>Self-drive</option>
            <option>Custom itinerary</option>
          </select>
        </label>
        <label>
          Interests
          <div class="checkbox-row">
            <label><input type="checkbox" name="interests" value="Northern lights" /> Northern lights</label>
            <label><input type="checkbox" name="interests" value="Glaciers" /> Glaciers</label>
            <label><input type="checkbox" name="interests" value="Hot springs" /> Hot springs</label>
          </div>
        </label>
        <label>
          Travel Dates or Flexibility
          <input type="text" name="dates" id="dates" placeholder="e.g., 10–17 Dec or flexible" />
        </label>
        <label>
          Message
          <textarea name="message" id="message" rows="4" placeholder="Any special requests"></textarea>
        </label>
        <label class="consent">
          <input type="checkbox" name="consent" id="consent" required />
          I agree to receive emails about my enquiry and occasional travel tips.
        </label>
        <div class="form-actions">
          <button type="submit" class="btn primary">Send Enquiry</button>
        </div>
        <div id="formMessage" class="form-message" aria-live="polite"></div>
      </form>
    </section>

    <section class="social container">
      <h2>From Instagram</h2>
      <p class="muted">Share your Iceland moments with #IcelandNow</p>
      <div class="ig-grid">
        <img src="https://via.placeholder.com/300?text=IG+1" alt="" />
        <img src="https://via.placeholder.com/300?text=IG+2" alt="" />
        <img src="https://via.placeholder.com/300?text=IG+3" alt="" />
        <img src="https://via.placeholder.com/300?text=IG+4" alt="" />
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <p>&copy; <span id="year"></span> Iceland Now — Sustainable travel for curious explorers.</p>
      <nav class="footer-nav">
        <a href="privacy.html">Privacy</a>
        <a href="#">Contact</a>
      </nav>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>

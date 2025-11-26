import './style.css'

const app = document.querySelector<HTMLDivElement>('#app')

if (app) {
  app.innerHTML = `
    <div class="page">
      <header class="header">
        <div class="container header-inner">
          <div class="logo">LUX-SAR <span>PROPERTIES</span></div>
          <nav class="nav">
            <a href="#">Home</a>
            <a href="#">About us</a>
            <a href="#">Buy</a>
            <a href="#">Rent</a>
            <a href="#">Off-Plan</a>
            <a href="#">Communities</a>
            <a href="#">Blogs</a>
            <a href="#">Contact Us</a>
          </nav>
          <button class="btn btn-primary btn-sm">Click Here</button>
        </div>
      </header>

      <main>
        <section class="hero">
          <div class="hero-overlay">
            <div class="container hero-inner">
              <div class="hero-content">
                <p class="eyebrow">LUX-SAR PROPERTIES</p>
                <h1>Leading Real Estate Agency In Dubai</h1>
                <p class="hero-subtitle">
                  Discover your dream home or the ideal investment opportunity with our expert real estate property
                  consultants.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section class="section search-section">
          <div class="container">
            <h2 class="section-title search-title">Search for Properties in Dubai</h2>
            <div class="search-bar">
              <div class="search-field">
                <span class="search-label">Property Category</span>
                <select>
                  <option>Property Category</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Townhouse</option>
                  <option>Off-plan</option>
                  <option>Penthouse</option>
                  <option>Office Space</option>
                  <option>Retail</option>
                  <option>Shop</option>
                </select>
              </div>
              <div class="search-field">
                <span class="search-label">No. of Bedroom</span>
                <select>
                  <option>No. of Bedroom</option>
                  ${Array.from({ length: 10 }, (_, i) => `<option>${i + 1}</option>`).join('')}
                </select>
              </div>
              <div class="search-field">
                <span class="search-label">No. of Bathroom</span>
                <select>
                  <option>No. of Bathroom</option>
                  ${Array.from({ length: 10 }, (_, i) => `<option>${i + 1}</option>`).join('')}
                </select>
              </div>
              <div class="search-field">
                <span class="search-label">Project Name</span>
                <input type="text" placeholder="Project Name" />
              </div>
              <button class="search-button" type="button">Search Properties</button>
            </div>
          </div>
        </section>

        <section class="section developers-section">
          <div class="container">
            <h2 class="section-title developers-title">We Work with Top Developers In Dubai</h2>
            <p class="section-subtitle developers-subtitle">
              Lux Sar Properties partners with the top developers in Dubai, offering you access to the best real estate
              projects. Experience exceptional quality and innovative designs from the most reputable names in the industry.
            </p>
            <div class="dev-logos">
              <div class="dev-logo">SAMANA</div>
              <div class="dev-logo">DANUBE</div>
              <div class="dev-logo">SOBHA</div>
              <div class="dev-logo">SELECT GROUP</div>
              <div class="dev-logo">EMAAR</div>
              <div class="dev-logo">DAMAC</div>
            </div>
            <div class="dev-dots">
              <span class="dev-dot dev-dot-active"></span>
              <span class="dev-dot"></span>
              <span class="dev-dot"></span>
              <span class="dev-dot"></span>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <h2 class="section-title">Featured Properties from LUX-SAR Properties</h2>
            <p class="section-subtitle">
              Discover new residential, commercial, and off-plan properties in Dubai for purchase and rent.
            </p>
            <div class="grid cards-3">
              <article class="card">
                <div class="card-image">
                  <img
                    src="https://picsum.photos/id/1018/800/600"
                    alt="Luxury apartment interior"
                    loading="lazy"
                  />
                </div>
                <h3>Properties For Sale</h3>
                <p>Discover exclusive properties for sale, tailored to your luxury needs.</p>
                <button class="btn btn-outline">View Properties</button>
              </article>
              <article class="card">
                <div class="card-image">
                  <img
                    src="https://picsum.photos/id/1025/800/600"
                    alt="Residential tower at night"
                    loading="lazy"
                  />
                </div>
                <h3>Properties For Rent</h3>
                <p>Explore our exclusive rental properties for a perfect living experience.</p>
                <button class="btn btn-outline">View Properties</button>
              </article>
              <article class="card">
                <div class="card-image">
                  <img
                    src="https://picsum.photos/id/1043/800/600"
                    alt="Off-plan project render"
                    loading="lazy"
                  />
                </div>
                <h3>Off Plan Projects</h3>
                <p>Check out our latest off-plan projects for future investment opportunities.</p>
                <button class="btn btn-outline">View Properties</button>
              </article>
            </div>
          </div>
        </section>

        <section class="section section-alt">
          <div class="container">
            <h2 class="section-title">Hear from Our Happy Clients</h2>
            <p class="section-subtitle">
              LUX-SAR Properties has successfully helped several clients find their dream properties in Dubai. Check out
              what they have to say about our real estate services.
            </p>
            <div class="testimonial-slider">
              <button class="ts-arrow ts-arrow-left" aria-label="Previous testimonial">&#10094;</button>
              <div class="ts-track">
                <article class="ts-slide ts-slide-active">
                  <div class="ts-card">
                    <div class="ts-text">
                      <h3>Super Company</h3>
                      <p class="ts-quote">
                        “Highly recommended! My property hunt went smooth thanks to the guidance and help of Lux-Sar. I
                        was given as much advice as I needed in a friendly and direct manner.”
                      </p>
                      <div class="ts-stars">
                        ★★★★★
                      </div>
                      <div class="ts-person">
                        <div class="ts-name">Jalsa Hub</div>
                        <div class="ts-role">happy client</div>
                      </div>
                    </div>
                    <div class="ts-image-wrap">
                      <img
                        src="https://picsum.photos/id/1060/900/800"
                        alt="Clients celebrating successful deal"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </article>

                <article class="ts-slide">
                  <div class="ts-card">
                    <div class="ts-text">
                      <h3>Highly Recommended 🏆</h3>
                      <p class="ts-quote">
                        “Probably one of the only brokerages that still operate with integrity and with the client’s best
                        interest at heart. Loving the beachfront property!”
                      </p>
                      <div class="ts-stars">
                        ★★★★★
                      </div>
                      <div class="ts-person">
                        <div class="ts-name">Mark Melder</div>
                        <div class="ts-role">happy buyer</div>
                      </div>
                    </div>
                    <div class="ts-image-wrap">
                      <img
                        src="https://picsum.photos/id/1048/900/800"
                        alt="Beachfront apartment view"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </article>

                <article class="ts-slide">
                  <div class="ts-card">
                    <div class="ts-text">
                      <h3>Trustworthy Advisors</h3>
                      <p class="ts-quote">
                        “Honest and detailed advisory on property acquirements and value. A competent advisory plays a
                        more important role than fast profit gain. I’m very satisfied with the service I got.”
                      </p>
                      <div class="ts-stars">
                        ★★★★★
                      </div>
                      <div class="ts-person">
                        <div class="ts-name">Damir Karacic</div>
                        <div class="ts-role">happy client</div>
                      </div>
                    </div>
                    <div class="ts-image-wrap">
                      <img
                        src="https://picsum.photos/id/1057/900/800"
                        alt="Client meeting in modern office"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </article>
              </div>
              <button class="ts-arrow ts-arrow-right" aria-label="Next testimonial">&#10095;</button>
            </div>
            <div class="ts-dots">
              <button class="ts-dot ts-dot-active" data-index="0" aria-label="Go to testimonial 1"></button>
              <button class="ts-dot" data-index="1" aria-label="Go to testimonial 2"></button>
              <button class="ts-dot" data-index="2" aria-label="Go to testimonial 3"></button>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <h2 class="section-title">Browse by Property Type</h2>
            <p class="section-subtitle">
              Discover apartments, villas, townhouses, and more from top developers.
            </p>
            <div class="grid cards-3">
              <article class="card">
                <div class="card-image">
                  <img
                    src="https://picsum.photos/id/1050/800/600"
                    alt="Luxury villa with pool"
                    loading="lazy"
                  />
                </div>
                <h3>Villa</h3>
                <p>Explore luxurious villas offering spacious comfort and exclusive amenities.</p>
                <button class="btn btn-outline">Find Properties</button>
              </article>
              <article class="card">
                <div class="card-image">
                  <img
                    src="https://picsum.photos/id/1040/800/600"
                    alt="Modern apartment living room"
                    loading="lazy"
                  />
                </div>
                <h3>Apartment</h3>
                <p>Discover modern apartments tailored to your lifestyle and budget.</p>
                <button class="btn btn-outline">Find Properties</button>
              </article>
              <article class="card">
                <div class="card-image">
                  <img
                    src="https://picsum.photos/id/1035/800/600"
                    alt="Townhouse community street"
                    loading="lazy"
                  />
                </div>
                <h3>Townhouse</h3>
                <p>Find elegant townhouses with the perfect blend of privacy and community.</p>
                <button class="btn btn-outline">Find Properties</button>
              </article>
            </div>
          </div>
        </section>

        <section class="section section-alt">
          <div class="container about-grid">
            <div class="about-text">
              <p class="eyebrow">About LUX-SAR Properties</p>
              <h2 class="section-title">Find Your Dream Property With LUX-SAR Properties</h2>
              <p>
                Welcome to Lux-Sar Properties, your leading partner for real estate in Dubai. Under the experienced
                leadership of our Managing Director, we offer an exceptional selection of exclusive properties from top
                developers for sale and rent.
              </p>
              <p>
                Our team of experienced real estate agents have extensive knowledge of Dubai’s real estate market and
                are dedicated to guiding you through every step of the process.
              </p>
              <p>
                Whether you’re investing or finding your dream home, your journey with Lux Sar Properties will be both
                seamless and rewarding.
              </p>
              <button class="btn about-btn">Learn More</button>
            </div>
            <div class="about-image-wrap">
              <img
                src="https://picsum.photos/id/1027/1000/800"
                alt="Managing director in modern Dubai office"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section class="stats-band">
          <div class="container stats-band-inner">
            <div class="stats-item">
              <div class="stats-number">260<span>+</span></div>
              <div class="stats-caption">Best Property Listings</div>
            </div>
            <div class="stats-item">
              <div class="stats-number">55<span>+</span></div>
              <div class="stats-caption">Expert &amp; Reliable Agents</div>
            </div>
            <div class="stats-item">
              <div class="stats-number">319<span>+</span></div>
              <div class="stats-caption">Projects Successfully Sold</div>
            </div>
          </div>
        </section>

        <section class="section partners-section">
          <div class="container">
            <h2 class="section-title partners-title">Why Partner With Luxsar Properties</h2>

            <div class="partner-row">
              <div class="partner-text">
                <h3>High-End Projects</h3>
                <p>
                  Lux Sar Properties offer properties from top real estate developers like Emaar, Samana, Danube and
                  more with stellar reputations in the Dubai real estate market.
                </p>
              </div>
              <div class="partner-image">
                <img
                  src="https://picsum.photos/id/1039/900/650"
                  alt="High-end real estate project in Dubai"
                  loading="lazy"
                />
              </div>
            </div>

            <div class="partner-row partner-row-alt">
              <div class="partner-image">
                <img
                  src="https://picsum.photos/id/1037/900/650"
                  alt="Experienced real estate agents discussing strategy"
                  loading="lazy"
                />
              </div>
              <div class="partner-text">
                <h3>Experienced Agents</h3>
                <p>
                  Our real estate agents possess in-depth knowledge of the Dubai market. Each agent undergoes extensive
                  training and stays updated with the latest Dubai real estate insights.
                </p>
              </div>
            </div>

            <div class="partner-row">
              <div class="partner-text">
                <h3>In-Depth Dubai Real Estate Insights</h3>
                <p>
                  Lux Sar Properties leverages market data and AI tools to stay updated with the latest real estate
                  trends in Dubai, enhancing our efficiency and the quality of our advice.
                </p>
              </div>
              <div class="partner-image">
                <img
                  src="https://picsum.photos/id/1041/900/650"
                  alt="Team analyzing Dubai real estate data on screens"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        <section class="section section-alt">
          <div class="container">
            <h2 class="section-title">The Best Communities in Dubai</h2>
            <p class="section-subtitle">
              With over 100 communities to choose from, we help you find the perfect match for your lifestyle and needs.
            </p>
            <div class="communities-grid">
              <article
                class="community-card"
                style="background-image: url('https://picsum.photos/id/1069/900/700');"
              >
                <div class="community-overlay">
                  <h3>Arabian Ranches</h3>
                  <p>Family villas with golf views and green landscapes.</p>
                </div>
              </article>
              <article
                class="community-card"
                style="background-image: url('https://picsum.photos/id/1011/900/700');"
              >
                <div class="community-overlay">
                  <h3>Dubai Creek</h3>
                  <p>Waterfront living with iconic skyline views.</p>
                </div>
              </article>
              <article
                class="community-card"
                style="background-image: url('https://picsum.photos/id/1003/900/700');"
              >
                <div class="community-overlay">
                  <h3>Dubai Media City</h3>
                  <p>Business hub surrounded by modern residences.</p>
                </div>
              </article>
              <article
                class="community-card"
                style="background-image: url('https://picsum.photos/id/1008/900/700');"
              >
                <div class="community-overlay">
                  <h3>Bluewaters Island</h3>
                  <p>Island lifestyle with luxury beachfront apartments.</p>
                </div>
              </article>
              <article
                class="community-card"
                style="background-image: url('https://picsum.photos/id/1016/900/700');"
              >
                <div class="community-overlay">
                  <h3>Dubai Festival City</h3>
                  <p>Waterfront community with retail and leisure.</p>
                </div>
              </article>
              <article
                class="community-card"
                style="background-image: url('https://picsum.photos/id/1015/900/700');"
              >
                <div class="community-overlay">
                  <h3>Dubai Marina</h3>
                  <p>Skyscrapers, yachts, and vibrant nightlife.</p>
                </div>
              </article>
              <article
                class="community-card"
                style="background-image: url('https://picsum.photos/id/1012/900/700');"
              >
                <div class="community-overlay">
                  <h3>Downtown Dubai</h3>
                  <p>Home to Burj Khalifa and luxury high-rises.</p>
                </div>
              </article>
              <article
                class="community-card"
                style="background-image: url('https://picsum.photos/id/1002/900/700');"
              >
                <div class="community-overlay">
                  <h3>Palm Jumeirah</h3>
                  <p>Iconic man-made island with resort-style living.</p>
                </div>
              </article>
              <article
                class="community-card"
                style="background-image: url('https://picsum.photos/id/1022/900/700');"
              >
                <div class="community-overlay">
                  <h3>Damac Hills</h3>
                  <p>Golf community with premium villas and apartments.</p>
                </div>
              </article>
              <article
                class="community-card"
                style="background-image: url('https://picsum.photos/id/1031/900/700');"
              >
                <div class="community-overlay">
                  <h3>Business Bay</h3>
                  <p>Urban lifestyle near Downtown and Dubai Canal.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <h2 class="section-title faq-heading">FAQ</h2>
            <div class="faq-list">
              <div class="faq-item faq-open">
                <button class="faq-header" type="button">
                  <span class="faq-question">
                    WHAT ARE THE LEGAL REQUIREMENTS FOR BUYING PROPERTY IN THE UAE?
                  </span>
                  <span class="faq-arrow">▸</span>
                </button>
                <div class="faq-body">
                  <p>
                    Non-citizens can purchase property in designated freehold zones. Key steps include securing a
                    residency visa, obtaining a no-objection certificate, and registering the property with the Dubai
                    Land Department. Our team guides you through each stage for a smooth, compliant transaction.
                  </p>
                </div>
              </div>

              <div class="faq-item">
                <button class="faq-header" type="button">
                  <span class="faq-question">
                    ARE THERE ANY RESTRICTIONS ON PROPERTY OWNERSHIP FOR EXPATRIATES IN THE UAE?
                  </span>
                  <span class="faq-arrow">▸</span>
                </button>
                <div class="faq-body">
                  <p>
                    Expatriates can own property in several designated freehold zones in Dubai and Abu Dhabi. Some
                    specific communities may have additional rules depending on nationality and property type, which we
                    explain clearly before you commit.
                  </p>
                </div>
              </div>

              <div class="faq-item">
                <button class="faq-header" type="button">
                  <span class="faq-question">
                    WHAT IS THE PROCESS FOR RENTING A PROPERTY IN THE UAE?
                  </span>
                  <span class="faq-arrow">▸</span>
                </button>
                <div class="faq-body">
                  <p>
                    Renting typically involves submitting ID documents, signing a tenancy contract, paying a security
                    deposit and initial rent, and registering the contract with Ejari. We coordinate with landlords and
                    ensure all paperwork is completed correctly.
                  </p>
                </div>
              </div>

              <div class="faq-item">
                <button class="faq-header" type="button">
                  <span class="faq-question">
                    WHAT ARE THE POPULAR AREAS FOR REAL ESTATE INVESTMENT IN THE UAE?
                  </span>
                  <span class="faq-arrow">▸</span>
                </button>
                <div class="faq-body">
                  <p>
                    Dubai Marina, Downtown Dubai, Palm Jumeirah, Business Bay and select communities in Abu Dhabi and
                    Sharjah are strong performers. We match you with areas that fit your risk profile, budget, and
                    target returns.
                  </p>
                </div>
              </div>
            </div>
    </div>
        </section>
      </main>

      <footer class="footer">
        <div class="container footer-grid">
          <div>
            <h3>LUX-SAR PROPERTIES</h3>
            <p>
              Our company is founded on a solid commitment to research, professionalism, and dedication to provide
              excellent value for our clients.
            </p>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">About</a></li>
              <li><a href="#">Team</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">Secondary Properties</a></li>
              <li><a href="#">Off-plan Properties</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Blogs</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <p>Office 1804, Concord Tower, Media City, Dubai, UAE</p>
            <p>+971 58 554 3828</p>
            <p>info@lux-sar.com</p>
            <p>10:00 am - 05:00 pm</p>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© Lux-Sar Properties</p>
        </div>
      </footer>
  </div>
`

  // Simple testimonial slider
  const slides = Array.from(document.querySelectorAll<HTMLElement>('.ts-slide'))
  const dots = Array.from(document.querySelectorAll<HTMLButtonElement>('.ts-dot'))
  const prev = document.querySelector<HTMLButtonElement>('.ts-arrow-left')
  const next = document.querySelector<HTMLButtonElement>('.ts-arrow-right')

  let current = 0

  const updateSlider = (index: number) => {
    slides.forEach((slide, i) => {
      slide.classList.toggle('ts-slide-active', i === index)
    })
    dots.forEach((dot, i) => {
      dot.classList.toggle('ts-dot-active', i === index)
    })
  }

  const goTo = (index: number) => {
    const total = slides.length
    current = (index + total) % total
    updateSlider(current)
  }

  prev?.addEventListener('click', () => goTo(current - 1))
  next?.addEventListener('click', () => goTo(current + 1))

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.index ?? '0')
      goTo(idx)
    })
  })

  // FAQ accordion interaction
  const faqItems = Array.from(document.querySelectorAll<HTMLElement>('.faq-item'))

  faqItems.forEach((item) => {
    const header = item.querySelector<HTMLButtonElement>('.faq-header')
    header?.addEventListener('click', () => {
      const isOpen = item.classList.contains('faq-open')
      faqItems.forEach((it) => it.classList.remove('faq-open'))
      if (!isOpen) {
        item.classList.add('faq-open')
      }
    })
  })
}

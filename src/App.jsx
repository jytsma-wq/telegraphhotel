import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import {
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  Check,
  ChevronRight,
  Dumbbell,
  Filter,
  Mail,
  MapPin,
  Menu,
  Music,
  Phone,
  Search,
  Utensils,
  Users,
  X,
} from 'lucide-react'
import './App.css'
import {
  attractions,
  eventSpaces,
  gallery,
  heroImages,
  navItems,
  offers,
  press,
  restaurants,
  rooms,
  site,
  stories,
  utilityLinks,
  wellness,
} from './data'

const categoryIcons = {
  Rooms: BedDouble,
  Dining: Utensils,
  Events: Users,
  Wellness: Dumbbell,
  Music,
}

function SmartLink({ to, className, children, onClick, ariaLabel }) {
  if (!to || to.startsWith('#')) {
    return (
      <a href={to || '#'} className={className} onClick={onClick} aria-label={ariaLabel}>
        {children}
      </a>
    )
  }

  if (to.startsWith('http')) {
    return (
      <a href={to} className={className} target="_blank" rel="noreferrer" onClick={onClick} aria-label={ariaLabel}>
        {children}
      </a>
    )
  }

  return (
    <Link to={to} className={className} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </Link>
  )
}

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() => {
        document.getElementById(location.hash.slice(1))?.scrollIntoView()
      })
      return
    }

    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.hash, location.pathname])

  return null
}

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      requestAnimationFrame(() => menuButtonRef.current?.focus())
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="utility-left">
          <SmartLink to="/contact/">Contact</SmartLink>
          <SmartLink to="/location/">Location</SmartLink>
        </div>
        <div className="utility-right">
          <SmartLink to="/restaurants-bars/">Dine With Us</SmartLink>
          <SmartLink to="/offers/">Members Circle</SmartLink>
        </div>
      </div>

      <div className="main-nav">
        <button
          ref={menuButtonRef}
          className="icon-button mobile-menu"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <Link to="/" className="brand" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
          <span className="brand-mark">A</span>
          <span>
            <strong>{site.name}</strong>
            <small>{site.descriptor}</small>
          </span>
        </Link>

        <nav id="primary-navigation" className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={location.pathname === item.path ? 'active' : ''}
              aria-current={location.pathname === item.path ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <SmartLink to={site.bookingUrl} className="nav-cta">
          <CalendarDays size={17} />
          <span>Stay with us</span>
        </SmartLink>
      </div>
    </header>
  )
}

function ButtonLink({ to, children, variant = 'primary', icon = true }) {
  return (
    <SmartLink to={to} className={`button ${variant}`}>
      <span>{children}</span>
      {icon && <ArrowUpRight size={17} />}
    </SmartLink>
  )
}

function Hero({ title, subtitle, image, children, className = '' }) {
  return (
    <section className={`hero-section ${className}`} style={{ '--hero-image': `url(${image})` }}>
      <div className="hero-shade" />
      <div className="hero-content">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        {children}
      </div>
      <div className="scroll-cue">
        <span />
      </div>
    </section>
  )
}

function BookingBar() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="booking-bar" id="booking" aria-label="Booking request">
      <form
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(true)
        }}
      >
        <label>
          <span>Arrival</span>
          <input type="date" name="arrival" />
        </label>
        <label>
          <span>Departure</span>
          <input type="date" name="departure" />
        </label>
        <label>
          <span>Guests</span>
          <select name="guests" defaultValue="2 guests">
            <option>1 guest</option>
            <option>2 guests</option>
            <option>3 guests</option>
            <option>4 guests</option>
          </select>
        </label>
        <button type="submit">
          <Search size={18} />
          Book now
        </button>
      </form>
      {submitted && (
        <div className="booking-note" role="status">
          <Check size={16} />
          Request started
        </div>
      )}
    </section>
  )
}

function Breadcrumbs({ current }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumbs">
      <Link to="/">{site.name}</Link>
      <ChevronRight size={14} />
      <span>{current}</span>
    </nav>
  )
}

function SectionIntro({ title, copy, action, align = 'left' }) {
  return (
    <div className={`section-intro ${align}`}>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
      {action}
    </div>
  )
}

function MediaTile({ item, path, large = false }) {
  const Icon = categoryIcons[item.category] || categoryIcons.Dining

  return (
    <article className={`media-tile ${large ? 'large' : ''}`}>
      <Link to={path} aria-label={`View ${item.title}`}>
        <img src={item.image} alt="" loading="lazy" />
      </Link>
      <div className="tile-body">
        <div className="tile-meta">
          <Icon size={16} />
          <span>{item.category || item.cuisine || item.status || item.source}</span>
        </div>
        <h3>
          <Link to={path}>{item.title}</Link>
        </h3>
        <p>{item.summary}</p>
        <ButtonLink to={path} variant="ghost">
          Learn more
        </ButtonLink>
      </div>
    </article>
  )
}

function Home() {
  return (
    <>
      <Hero title={`${site.shortName} - a quieter way to arrive`} subtitle={site.tagline} image={heroImages.home}>
        <div className="hero-actions">
          <ButtonLink to={site.bookingUrl}>Book now</ButtonLink>
          <ButtonLink to="/restaurants-bars/" variant="secondary">
            Dine with us
          </ButtonLink>
        </div>
      </Hero>

      <BookingBar />

      <section className="split-story">
        <div className="story-copy">
          <SectionIntro
            title="Concrete calm, softened by craft"
            copy="The hotel is composed as a city house: grounded materials, precise lighting, warm timber, quiet brass, and rooms that reward a slower first walk-through."
            action={
              <ButtonLink to="/about-hotel/" variant="ghost">
                The design story
              </ButtonLink>
            }
          />
        </div>
        <div className="story-images">
          <img src={heroImages.about} alt="" loading="lazy" />
          <img src={rooms[2].image} alt="" loading="lazy" />
          <img src={restaurants[6].image} alt="" loading="lazy" />
        </div>
      </section>

      <section className="feature-band dining-band">
        <SectionIntro
          title="Nine moods, one long appetite."
          copy="Move from a polished dining room to rooftop cocktails, Thai herbs, fire-led cooking, wine shelves, and late music without leaving the house."
          action={
            <ButtonLink to="/restaurants-bars/" variant="ghost">
              Explore dining
            </ButtonLink>
          }
        />
        <div className="horizontal-rail">
          {restaurants.slice(0, 6).map((item) => (
            <MediaTile key={item.slug} item={item} path={`/restaurants-bars/${item.slug}/`} />
          ))}
        </div>
      </section>

      <section className="rooms-feature">
        <div className="rooms-stack">
          <img src={rooms[0].image} alt="" loading="lazy" />
          <img src={rooms[5].image} alt="" loading="lazy" />
          <img src={rooms[8].image} alt="" loading="lazy" />
        </div>
        <SectionIntro
          title="Quiet rooms for city days."
          copy="A collection of rooms and suites moves from compact classics to generous residential suites, each with warm materials, practical layouts, and carefully edited service."
          action={
            <div className="button-row">
              <ButtonLink to="/rooms-suites/" variant="ghost">
                Rooms & suites
              </ButtonLink>
              <ButtonLink to={site.bookingUrl} variant="primary">
                Book now
              </ButtonLink>
            </div>
          }
        />
      </section>

      <section className="journal-section">
        <SectionIntro title="Stories from the house" copy="Short routes through the food, city, and quieter corners of the hotel." />
        <div className="journal-grid">
          {stories.map((story) => (
            <MediaTile key={story.title} item={story} path={story.path} />
          ))}
        </div>
      </section>

      <section className="event-callout">
        <img src={heroImages.events} alt="" loading="lazy" />
        <div>
          <h2>Meetings, celebrations, and private rooms with a clear city address.</h2>
          <p>Flexible rooms, terrace moments, private dining, and event planning that keeps the experience precise from first brief to last glass.</p>
          <ButtonLink to="/meetings-events/">Start planning</ButtonLink>
        </div>
      </section>

      <section className="nearby-section">
        <SectionIntro title="Nearby attractions" copy="Begin at the door, then let the city widen around you." />
        <div className="attraction-grid">
          {attractions.slice(0, 6).map((item) => (
            <MediaTile key={item.slug} item={{ ...item, category: item.distance }} path={`/things-to-do/${item.slug}/`} />
          ))}
        </div>
      </section>

      <LocationBand />
    </>
  )
}

function About() {
  const features = [
    {
      title: 'About Georgia and Tbilisi',
      image: heroImages.city,
      copy: 'Georgia sits at the crossing of Europe and Asia, with mountain roads, wine regions, old monasteries, Black Sea air, and a capital known for hospitality.',
      path: '/things-to-do/',
    },
    {
      title: 'Rooms & Suites',
      image: heroImages.rooms,
      copy: 'Rooms range from calm classics to residential suites, all planned around texture, light, storage, and the pleasure of returning from the city.',
      path: '/rooms-suites/',
    },
    {
      title: 'Restaurants & Bars',
      image: heroImages.dining,
      copy: 'The dining program brings together all-day service, fire-led cooking, Italian ease, Thai brightness, Georgian wine, music, and rooftop air.',
      path: '/restaurants-bars/',
    },
    {
      title: 'Architecture & History',
      image: heroImages.about,
      copy: 'A strong city building has been recast as a softer house of hospitality, preserving its mass while introducing warmth, craft, and rhythm.',
      path: '/gallery/',
    },
  ]

  return (
    <>
      <Hero title="Elegance and heritage meet in the heart of the city" subtitle="A measured hotel for design-led travellers, long tables, and quiet returns." image={heroImages.about} />
      <main className="page-shell">
        <Breadcrumbs current="About" />
        <section className="editorial-lead">
          <h2>A house with a civic spine and a softer interior life.</h2>
          <p>
            {site.name} keeps the confidence of a landmark address while making space for warm service, layered dining, restorative rooms, and a city that starts immediately outside.
          </p>
        </section>
        <div className="feature-list">
          {features.map((feature, index) => (
            <article className={`feature-row ${index % 2 ? 'reverse' : ''}`} key={feature.title}>
              <img src={feature.image} alt="" loading="lazy" />
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
                <ButtonLink to={feature.path} variant="ghost">
                  Learn more
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  )
}

function CollectionPage({ title, subtitle, image, items, basePath, filterKey, introCopy }) {
  const filters = useMemo(() => {
    const values = items.flatMap((item) => {
      const raw = item[filterKey]
      if (!raw) return []
      return String(raw)
        .split(',')
        .map((value) => value.trim())
    })
    return ['All', ...Array.from(new Set(values))]
  }, [filterKey, items])
  const [filter, setFilter] = useState('All')

  const visible = filter === 'All' ? items : items.filter((item) => String(item[filterKey]).includes(filter))

  return (
    <>
      <Hero title={title} subtitle={subtitle} image={image} className="inner-hero" />
      <main className="page-shell collection-page">
        <Breadcrumbs current={title} />
        <SectionIntro title={title} copy={introCopy || subtitle} />
        <div className="filter-strip" aria-label={`${title} filters`}>
          <Filter size={18} />
          {filters.map((option) => (
            <button
              key={option}
              type="button"
              className={filter === option ? 'selected' : ''}
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>
        <div className="collection-grid">
          {visible.map((item, index) => (
            <MediaTile key={item.slug} item={item} path={`${basePath}${item.slug}/`} large={index === 0} />
          ))}
        </div>
      </main>
    </>
  )
}

function RoomsPage() {
  return (
    <CollectionPage
      title="Rooms & Suites"
      subtitle="Tailored rooms and residential suites, from efficient classics to the house suite."
      image={heroImages.rooms}
      items={rooms}
      basePath="/rooms-suites/"
      filterKey="category"
      introCopy="Each accommodation category keeps the same calm material language while changing scale, service, and living space."
    />
  )
}

function RestaurantsPage() {
  return (
    <CollectionPage
      title="Restaurants & Bars"
      subtitle="Dining rooms, bars, and late-night spaces for every pace of the day."
      image={heroImages.dining}
      items={restaurants}
      basePath="/restaurants-bars/"
      filterKey="cuisine"
      introCopy="Explore signature kitchens, wine rooms, rooftop drinks, and a compact club for live music."
    />
  )
}

function MeetingsEvents() {
  return (
    <>
      <Hero title="The city's precise event address" subtitle="Corporate gatherings, leisure groups, private dinners, and celebrations with dedicated planning support." image={heroImages.events}>
        <ButtonLink to="/contact/">Start planning</ButtonLink>
      </Hero>
      <main className="page-shell">
        <Breadcrumbs current="Meetings & Events" />
        <section className="event-intro-grid">
          <div>
            <h2>Flexible spaces with a hospitality rhythm.</h2>
            <p>
              {site.name} hosts board meetings, conferences, weddings, receptions, product dinners, and private music nights with a clear operational backbone and room to make the event feel personal.
            </p>
            <div className="button-row">
              <ButtonLink to="/contact/">Start planning</ButtonLink>
              <ButtonLink to="/gallery/" variant="ghost">
                View gallery
              </ButtonLink>
            </div>
          </div>
          <img src={heroImages.events} alt="" loading="lazy" />
        </section>
        <section className="space-list">
          <SectionIntro title="Signature spaces" copy="Choose a formal hall, a private dining room, a terrace, or a suite designed for hosting." />
          <div className="space-grid">
            {eventSpaces.map((space) => (
              <article key={space}>
                <span>@</span>
                <h3>{space}</h3>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}

function FitnessWellness() {
  return (
    <>
      <Hero title="Fitness & Wellness" subtitle="A modern studio for training, recovery, massage, and focused reset programmes." image={heroImages.wellness}>
        <ButtonLink to="/contact/">Contact us</ButtonLink>
      </Hero>
      <main className="page-shell">
        <Breadcrumbs current="Fitness & Wellness" />
        <div className="collection-grid compact">
          {wellness.map((item) => (
            <MediaTile key={item.slug} item={{ ...item, category: 'Wellness' }} path={`/fitness-wellness/${item.slug}/`} />
          ))}
        </div>
      </main>
    </>
  )
}

function OffersPage() {
  return (
    <CollectionPage
      title="Hotel Offers"
      subtitle="Book directly for seasonal stays, dining credit, suite weekends, and long-stay benefits."
      image={heroImages.offers}
      items={offers}
      basePath="/offers/"
      filterKey="status"
      introCopy="Offers are built for guests who want the stay to include more of the house: dining, wellness, time, and service."
    />
  )
}

function ThingsToDo() {
  return (
    <CollectionPage
      title="The city begins at the door"
      subtitle="Walkable landmarks, warm baths, old streets, river views, and day trips that unfold from the hotel address."
      image={heroImages.city}
      items={attractions}
      basePath="/things-to-do/"
      filterKey="distance"
      introCopy="Tell the concierge how you like to travel and the city can be shaped into a morning, a day, or a longer route into the country."
    />
  )
}

function PressPage() {
  return (
    <CollectionPage
      title="Press & Media"
      subtitle="Selected coverage from travel, dining, design, and hospitality voices."
      image={heroImages.about}
      items={press}
      basePath="/press/"
      filterKey="source"
      introCopy="A selection of stories following the hotel, its dining rooms, its design, and the way it sits in the city."
    />
  )
}

function GalleryPage() {
  const categories = ['All', ...Array.from(new Set(gallery.map((item) => item.category)))]
  const [category, setCategory] = useState('All')
  const visible = category === 'All' ? gallery : gallery.filter((item) => item.category === category)

  return (
    <>
      <Hero title="Gallery" subtitle="Rooms, dining rooms, event spaces, wellness, and city moments." image={heroImages.gallery} className="inner-hero" />
      <main className="page-shell">
        <Breadcrumbs current="Gallery" />
        <div className="filter-strip">
          <Filter size={18} />
          {categories.map((option) => (
            <button key={option} type="button" className={category === option ? 'selected' : ''} onClick={() => setCategory(option)}>
              {option}
            </button>
          ))}
        </div>
        <section className="gallery-grid">
          {visible.map((item) => (
            <figure key={`${item.title}-${item.category}`}>
              <img src={item.image} alt="" loading="lazy" />
              <figcaption>
                <span>{item.category}</span>
                {item.title}
              </figcaption>
            </figure>
          ))}
        </section>
      </main>
    </>
  )
}

function DetailPage({ items, basePath, sectionTitle, relatedItems = items }) {
  const { slug } = useParams()
  const item = items.find((entry) => entry.slug === slug)

  if (!item) {
    return <NotFound />
  }

  const facts = [
    item.category,
    item.cuisine,
    item.size,
    item.distance,
    item.status,
    item.source,
  ].filter(Boolean)

  return (
    <>
      <Hero title={item.title} subtitle={item.summary} image={item.image} className="detail-hero" />
      <main className="page-shell detail-page">
        <Breadcrumbs current={sectionTitle} />
        <div className="detail-layout">
          <article className="detail-copy">
            <Link to={basePath} className="back-link">
              <ChevronRight size={15} />
              Back to {sectionTitle}
            </Link>
            <h2>{item.title}</h2>
            <div className="fact-row">
              {facts.map((fact) => (
                <span key={fact}>{fact}</span>
              ))}
            </div>
            <p>{item.long || item.summary}</p>
            {item.terms && <p>{item.terms}</p>}
            {item.details && (
              <ul className="check-list">
                {item.details.map((detail) => (
                  <li key={detail}>
                    <Check size={17} />
                    {detail}
                  </li>
                ))}
              </ul>
            )}
            {item.amenities && (
              <ul className="check-list">
                {item.amenities.map((amenity) => (
                  <li key={amenity}>
                    <Check size={17} />
                    {amenity}
                  </li>
                ))}
              </ul>
            )}
            <div className="button-row">
              <ButtonLink to={site.bookingUrl}>Book now</ButtonLink>
              <ButtonLink to="/contact/" variant="ghost">
                Ask the concierge
              </ButtonLink>
            </div>
          </article>
          <aside className="detail-card">
            <img src={item.image} alt="" loading="lazy" />
            <div>
              <h3>At a glance</h3>
              {facts.map((fact) => (
                <p key={fact}>{fact}</p>
              ))}
            </div>
          </aside>
        </div>
        <section className="related-section">
          <SectionIntro title={`More from ${sectionTitle}`} />
          <div className="journal-grid">
            {relatedItems
              .filter((entry) => entry.slug !== item.slug)
              .slice(0, 3)
              .map((entry) => (
                <MediaTile key={entry.slug} item={entry} path={`${basePath}${entry.slug}/`} />
              ))}
          </div>
        </section>
      </main>
    </>
  )
}

function LocationBand() {
  return (
    <section className="location-band">
      <div>
        <h2>Location</h2>
        <p>{site.name}</p>
        <p>{site.address}</p>
      </div>
      <div>
        <h2>Contact</h2>
        <p>
          <Mail size={17} />
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <p>
          <Phone size={17} />
          <a href={`tel:${site.phone.replaceAll(' ', '')}`}>{site.phone}</a>
        </p>
      </div>
      <ButtonLink to="/location/" variant="secondary">
        Get directions
      </ButtonLink>
    </section>
  )
}

function ContactPage() {
  return (
    <>
      <Hero title="Contact" subtitle="Reservations, dining, events, wellness, and concierge requests begin here." image={heroImages.about} className="inner-hero" />
      <main className="page-shell contact-page">
        <Breadcrumbs current="Contact" />
        <section className="contact-grid">
          <article>
            <MapPin size={21} />
            <h2>{site.name}</h2>
            <p>{site.address}</p>
          </article>
          <article>
            <Phone size={21} />
            <h2>Reservations</h2>
            <p>
              <a href={`tel:${site.phone.replaceAll(' ', '')}`}>{site.phone}</a>
            </p>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </article>
          <article>
            <Utensils size={21} />
            <h2>Dining</h2>
            <p>For tables, private dining, and rooftop bookings, contact the concierge desk.</p>
          </article>
        </section>
      </main>
    </>
  )
}

function LocationPage() {
  return (
    <>
      <Hero title="Location" subtitle="A central city address for old streets, cultural halls, galleries, and long evening walks." image={heroImages.city} className="inner-hero" />
      <main className="page-shell">
        <Breadcrumbs current="Location" />
        <section className="map-panel">
          <div className="map-art" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div>
            <h2>{site.address}</h2>
            <p>Set close to the historic district, the hotel gives quick access to theatres, museums, wine bars, bathhouses, and day-trip departures.</p>
            <ButtonLink to="/things-to-do/" variant="ghost">
              Plan your visit
            </ButtonLink>
          </div>
        </section>
      </main>
    </>
  )
}

function SimpleTextPage({ title }) {
  return (
    <>
      <Hero title={title} subtitle={`${site.name} ${title.toLowerCase()}.`} image={heroImages.about} className="text-hero" />
      <main className="page-shell">
        <Breadcrumbs current={title} />
        <section className="policy-copy">
          <h2>{title}</h2>
          <p>
            This page is prepared as a site-ready placeholder for {site.name}. Replace this text with the final approved legal, hiring, or operational copy before launch.
          </p>
          <p>
            For immediate assistance, contact the hotel at <a href={`mailto:${site.email}`}>{site.email}</a> or {site.phone}.
          </p>
        </section>
      </main>
    </>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Link to="/" className="brand">
          <span className="brand-mark">A</span>
          <span>
            <strong>{site.name}</strong>
            <small>{site.descriptor}</small>
          </span>
        </Link>
        <p>{site.tagline}</p>
      </div>
      <div className="footer-links">
        <div>
          <h2>Hotel</h2>
          {navItems.slice(0, 5).map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
        </div>
        <div>
          <h2>Explore</h2>
          {navItems.slice(5).map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
        </div>
        <div>
          <h2>Contact</h2>
          {utilityLinks.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <p>{site.name}</p>
        <p>{site.address}</p>
        <p>{site.phone}</p>
        <p>{site.email}</p>
        <p>{site.instagram}</p>
      </div>
    </footer>
  )
}

function NotFound() {
  return (
    <>
      <Hero title="Page not found" subtitle="The page may have moved, but the house is still open." image={heroImages.home} className="inner-hero" />
      <main className="page-shell policy-copy">
        <ButtonLink to="/">Return home</ButtonLink>
      </main>
    </>
  )
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-hotel/" element={<About />} />
        <Route path="/rooms-suites/" element={<RoomsPage />} />
        <Route path="/rooms-suites/:slug/" element={<DetailPage items={rooms} basePath="/rooms-suites/" sectionTitle="Rooms & Suites" />} />
        <Route path="/restaurants-bars/" element={<RestaurantsPage />} />
        <Route
          path="/restaurants-bars/:slug/"
          element={<DetailPage items={restaurants} basePath="/restaurants-bars/" sectionTitle="Restaurants & Bars" />}
        />
        <Route path="/meetings-events/" element={<MeetingsEvents />} />
        <Route path="/fitness-wellness/" element={<FitnessWellness />} />
        <Route
          path="/fitness-wellness/:slug/"
          element={<DetailPage items={wellness} basePath="/fitness-wellness/" sectionTitle="Fitness & Wellness" />}
        />
        <Route path="/offers/" element={<OffersPage />} />
        <Route path="/offers/:slug/" element={<DetailPage items={offers} basePath="/offers/" sectionTitle="Offers" />} />
        <Route path="/things-to-do/" element={<ThingsToDo />} />
        <Route path="/things-to-do/:slug/" element={<DetailPage items={attractions} basePath="/things-to-do/" sectionTitle="Things To Do" />} />
        <Route path="/press/" element={<PressPage />} />
        <Route path="/press/:slug/" element={<DetailPage items={press} basePath="/press/" sectionTitle="Press" />} />
        <Route path="/gallery/" element={<GalleryPage />} />
        <Route path="/contact/" element={<ContactPage />} />
        <Route path="/location/" element={<LocationPage />} />
        <Route path="/careers/" element={<SimpleTextPage title="Careers" />} />
        <Route path="/terms-conditions/" element={<SimpleTextPage title="Terms & Conditions" />} />
        <Route path="/privacy-policy/" element={<SimpleTextPage title="Privacy Policy" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App

import { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Bell,
  Building2,
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  FileText,
  FlaskConical,
  Home,
  IdCard,
  KeyRound,
  Landmark,
  Languages,
  LayoutGrid,
  Lock,
  Mail,
  MapPin,
  MoreVertical,
  PartyPopper,
  Pencil,
  Phone,
  Plus,
  RefreshCw,
  Save,
  ScrollText,
  Search,
  Settings,
  Shapes,
  Sparkles,
  Store,
  TrendingUp,
  Upload,
  User,
  Users,
  Globe,
} from 'lucide-react';
import gstLogo from '../assets/docs/gst.png';
import fssaiLogo from '../assets/docs/fssai.png';
import cdscoLogo from '../assets/docs/cdsco.png';
import fireNocLogo from '../assets/docs/fire-noc.png';
import appLogo from '../assets/logo.png';
import './OnboardingJourney.css';

const STEPS = [
  {
    label: 'Welcome screen',
    title: 'Your documents. One store.',
    text: 'Open the app and see every document you can store, plus the business categories it covers.',
    pos: 'right',
    theme: 'light',
    kf: { x: -1 },
  },
  {
    label: 'Dark mode',
    title: 'Bright day. Calm night.',
    text: 'Switch between light and dark mode. Every screen, form and document list follows your choice.',
    pos: 'left',
    theme: 'dark',
    kf: { x: 1 },
  },
  {
    label: 'Pick your language',
    title: '12 languages. One tap.',
    text: 'Choose from 12 Indian languages before you sign up. The whole app switches at once.',
    pos: 'right',
    theme: 'light',
    kf: { x: -1 },
  },
  {
    label: 'Docs by category',
    title: 'The right papers, by category.',
    text: 'Pick a category, like food processing, and see every licence it needs. Apply, upload or auto-fetch.',
    pos: 'left',
    theme: 'light',
    kf: { x: 1 },
  },
  {
    label: 'Create account',
    title: 'One account. One vault.',
    text: 'Sign up with your name, mobile and email. Add your MSME number to fill details faster.',
    pos: 'right',
    theme: 'light',
    kf: { x: -1 },
  },
  {
    label: 'Sign in',
    title: 'Sign in your way.',
    text: 'Use email, Google, MSME/Udyam or multi-shop login. Pick what is easy for you.',
    pos: 'left',
    theme: 'light',
    kf: { x: 1 },
  },
  {
    label: 'All your shops',
    title: 'Every shop, one view.',
    text: 'See all your businesses, their managers and how much paperwork is complete.',
    pos: 'right',
    theme: 'light',
    kf: { x: -1 },
  },
  {
    label: 'Add your business',
    title: 'Add a business in seconds.',
    text: 'Enter the shop name, category, scale and location. The app picks the documents for that category.',
    pos: 'left',
    theme: 'light',
    kf: { x: 1 },
  },
  {
    label: 'Know what you need',
    title: 'Know what is missing.',
    text: 'The app lists the documents each shop needs. Apply, upload or auto-fetch from one screen.',
    pos: 'right',
    theme: 'light',
    kf: { x: -1 },
  },
  {
    label: 'Managers',
    title: 'Give each shop a manager.',
    text: 'Add a manager, set a login code and pick the shops they handle. They see only their shops.',
    pos: 'left',
    theme: 'light',
    kf: { x: 1 },
  },
  {
    label: 'One document vault',
    title: 'One vault for all.',
    text: 'Every licence and certificate stays in one safe place, with expiry dates and reminders.',
    pos: 'right',
    theme: 'light',
    kf: { x: -1 },
  },
];

const LANGUAGES = [
  ['English', 'English'],
  ['हिन्दी', 'Hindi'],
  ['অসমীয়া', 'Assamese'],
  ['বাংলা', 'Bengali'],
  ['ગુજરાતી', 'Gujarati'],
  ['ಕನ್ನಡ', 'Kannada'],
  ['മലയാളം', 'Malayalam'],
  ['मराठी', 'Marathi'],
  ['ଓଡ଼ିଆ', 'Odia'],
  ['ਪੰਜਾਬੀ', 'Punjabi'],
  ['தமிழ்', 'Tamil'],
  ['తెలుగు', 'Telugu'],
];

const WELCOME_CATEGORIES = [
  { icon: PartyPopper, tint: '#d6336c', label: 'Beauty, Salon &\nPersonal Care' },
  { icon: Sparkles, tint: '#c2255c', label: 'Marriage,\nBanquet &\nEvent Services' },
  { icon: Building2, tint: '#1f6f8b', label: 'Corporate\nOffices &\nCommercial Establishments' },
  { icon: Landmark, tint: '#4c5b6b', label: 'Banking,\nFinance &\nInsurance' },
];

const CATEGORY_DOCS = [
  { name: 'FSSAI Food License', type: 'Food Safety License', logo: fssaiLogo },
  { name: 'GST Registration', type: 'Tax Registration', logo: gstLogo },
  { name: 'MSME Certificate', type: 'Entrepreneurship', msme: true },
  { name: 'Trade License', type: 'Municipal License', icon: ScrollText },
  { name: 'Water Testing Report', type: 'IS 10500 Potability Test', icon: FlaskConical },
  { name: 'Legal Metrology Registration', type: 'Weights & Measures', icon: IdCard },
  { name: 'Pollution NOC (CTE/CTO)', type: 'State Pollution Board', icon: Globe },
  { name: 'Fire NOC', type: 'Fire Safety', logo: fireNocLogo },
  { name: 'Labour License', type: 'Shop & Establishment', icon: Users },
];

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'business', label: 'Business', icon: LayoutGrid },
  { id: 'docs', label: 'Docs', icon: FileText },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const BUSINESSES = [
  {
    name: 'diya parlour',
    category: 'RESTAURANTS, HOTELS & CATERING',
    place: 'Chennai, Tamil Nadu',
    done: '0 of 8 completed',
    pct: 0,
  },
  {
    name: 'New Market',
    category: 'FOOD MANUFACTURING & PROCESSING',
    place: 'Mayurbhanj, Odisha',
    done: '0 of 9 completed',
    pct: 0,
  },
  {
    name: 'Thef',
    category: 'FOOD RETAIL & GROCERY · MICRO',
    place: 'Guwahati, Assam',
    done: '1 of 6 completed',
    pct: 16,
  },
  {
    name: 'Apollo Pharmacy',
    category: 'PHARMACY & MEDICALS · MICRO',
    place: 'Chennai, Tamil Nadu',
    done: '2 of 9 completed',
    pct: 22,
  },
  {
    name: 'Balaji Traders',
    category: 'FOOD RETAIL & GROCERY · MICRO',
    place: 'Coimbatore, Tamil Nadu',
    done: '0 of 7 completed',
    pct: 0,
  },
];

const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);

function StatusBar() {
  return (
    <>
      <div className="oj-island" aria-hidden="true" />
      <div className="oj-status" aria-hidden="true">
        <span>9:41</span>
        <span className="oj-status-right">
          <span>5G</span>
          <span className="oj-battery">
            <i />
          </span>
        </span>
      </div>
    </>
  );
}

function BottomNav({ active }) {
  return (
    <div className="oj-s-nav" aria-hidden="true">
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
        <div key={id} className={`oj-s-navitem${active === id ? ' is-on' : ''}`}>
          <span className="oj-s-navicon">
            <Icon size={12} strokeWidth={2.1} />
          </span>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function LogoTile({ src }) {
  return (
    <span className="oj-logotile">
      <img src={src} alt="" loading="lazy" />
    </span>
  );
}

/* Google "G" mark for the sign-in button */
function GoogleIcon() {
  return (
    <svg viewBox="0 0 18 18" width="11" height="11" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62Z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18Z" />
      <path fill="#FBBC05" d="M3.97 10.72A5.4 5.4 0 0 1 3.68 9c0-.6.1-1.18.29-1.72V4.95H.96A9 9 0 0 0 0 9c0 1.45.35 2.82.96 4.05l3.01-2.33Z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.46 3.44 1.35l2.58-2.58C13.46.9 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58Z" />
    </svg>
  );
}

/* Udyam / MSME mark used on the document cards */
function MsmeLogoSvg() {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g fill="#c8102e">
        <circle cx="13" cy="27" r="7" fill="none" stroke="#c8102e" strokeWidth="1.4" />
        <path d="M13 21.2c2 0 3.3 1.4 3.3 3.2 0 1.7-1.4 3.1-3.3 3.1s-3.3-1.4-3.3-3.1c0-1.8 1.3-3.2 3.3-3.2Z" />
        <rect x="7.6" y="30.2" width="10.8" height="1.8" rx="0.9" />
        <path d="M9 33h8l-.8 3H9.8L9 33Z" />
      </g>
      <text
        x="21"
        y="30.5"
        fill="#d81f2a"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="900"
        fontStyle="italic"
        fontSize="13.5"
        letterSpacing="-0.5"
      >
        MSME
      </text>
      <rect x="21" y="34" width="39" height="1.5" rx="0.75" fill="#e5656e" />
      <text
        x="40.5"
        y="40.6"
        textAnchor="middle"
        fill="#b3141f"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="700"
        fontSize="5.2"
        letterSpacing="1.4"
      >
        UDYAM
      </text>
      <text
        x="40.5"
        y="46.6"
        textAnchor="middle"
        fill="#8f8377"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="600"
        fontSize="3.5"
        letterSpacing="0.4"
      >
        MICRO · SMALL · MEDIUM
      </text>
    </svg>
  );
}

/* ---------- Screen 1: Create account ---------- */
function CreateAccountScreen() {
  const fields = [
    { icon: User, label: 'Full Name' },
    { icon: Phone, label: 'Mobile Number' },
    { icon: Mail, label: 'Email Address' },
    { icon: Lock, label: 'Password', end: <EyeOff size={11} /> },
  ];
  return (
    <>
      <div className="oj-s-head">
        <span className="oj-s-back">
          <ArrowLeft size={12} />
        </span>
        <div className="oj-s-headtext">
          <div className="oj-s-title lg">Create Account</div>
          <div className="oj-s-sub">Set up your business document vault</div>
        </div>
      </div>

      <div className="oj-msme">
        <span className="oj-msme-ico">
          <Building2 size={13} />
        </span>
        <div className="oj-msme-txt">
          <strong>Have MSME Number?</strong>
          <span>Register with your Udyam registration</span>
        </div>
        <span className="oj-toggle">
          <i />
        </span>
      </div>

      <div className="oj-form">
        {fields.map(({ icon: Icon, label, end }) => (
          <div className="oj-input" key={label}>
            <Icon size={12} />
            <span>{label}</span>
            {end && <span className="oj-input-end">{end}</span>}
          </div>
        ))}
      </div>

      <div className="oj-btn is-primary">
        <User size={11} />
        Create Vault
      </div>

      <div className="oj-s-foot">
        Already have an account? <strong>Login</strong>
      </div>
      <div className="oj-s-tiny">Secure Business Locker for Your Business</div>
    </>
  );
}

/* ---------- Screen 2: Login ---------- */
function LoginScreen() {
  return (
    <>
      <div className="oj-s-head center">
        <div className="oj-s-title xl">Login</div>
        <div className="oj-s-sub">Access your business document vault.</div>
      </div>

      <div className="oj-link-right">Have a mobile number?</div>

      <div className="oj-form">
        <div className="oj-input">
          <Mail size={12} />
          <span>you@example.com</span>
        </div>
        <div className="oj-input">
          <Lock size={12} />
          <span>Password</span>
          <span className="oj-input-end">
            <EyeOff size={11} />
          </span>
        </div>
      </div>

      <div className="oj-link-right sm">forgot password?</div>

      <div className="oj-btn is-primary">
        <ArrowLeft size={11} style={{ transform: 'rotate(180deg)' }} />
        Login
      </div>

      <div className="oj-alt-list">
        <div className="oj-btn is-ghost">
          <Building2 size={11} />
          Login with MSME / Udyam
        </div>
        <div className="oj-btn is-ghost">
          <Store size={11} />
          Multi-Shop Login
        </div>
        <div className="oj-btn is-ghost">
          <GoogleIcon />
          Google Sign-In
        </div>
      </div>

      <div className="oj-s-foot">
        Don&apos;t have an account? <strong>Sign Up</strong>
      </div>
      <div className="oj-s-tiny">Secure Business Locker for Your Business</div>
    </>
  );
}

/* ---------- Screen 3: Home ---------- */
function HomeScreen() {
  return (
    <>
      <div className="oj-apphead">
        <div>
          <div className="oj-s-title">Welcome, Diya</div>
          <div className="oj-s-sub">19 Businesses · Owner</div>
        </div>
        <div className="oj-apphead-icons">
          <span className="oj-bell">
            <Bell size={12} />
            <i>9+</i>
          </span>
          <Settings size={13} />
        </div>
      </div>

      <div className="oj-rowline">
        <span className="oj-kicker">Your businesses</span>
        <span className="oj-managers">
          <Users size={10} />
          Managers
        </span>
      </div>

      <div className="oj-bizlist">
        {BUSINESSES.map((b) => (
          <div className="oj-biz" key={b.name}>
            <div className="oj-biz-ico">
              <Store size={14} />
            </div>
            <div className="oj-biz-main">
              <div className="oj-biz-top">
                <strong>{b.name}</strong>
                <Pencil size={9} />
              </div>
              <div className="oj-biz-cat">{b.category}</div>
              <div className="oj-biz-loc">{b.place}</div>
              <div className="oj-biz-prog">
                <div className="oj-bar">
                  <i style={{ width: `${b.pct}%` }} />
                </div>
                <span>{b.done}</span>
                <strong>{b.pct}%</strong>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="oj-fab">
        <Plus size={14} />
      </div>
      <BottomNav active="home" />
    </>
  );
}

/* ---------- Screen 4: Business documents ---------- */
function BusinessScreen() {
  return (
    <>
      <div className="oj-biz-head">
        <span className="oj-s-back">
          <ArrowLeft size={12} />
        </span>
        <div className="oj-s-headtext">
          <div className="oj-biz-title">Cafe Coffee Day</div>
          <div className="oj-biz-sub">restaurants, hotels &amp; catering</div>
          <div className="oj-biz-loc">
            <MapPin size={7} />
            Koramangala, Bengaluru
          </div>
        </div>
        <Pencil size={12} className="oj-biz-pencil" />
      </div>

      <div className="oj-comp">
        <div className="oj-comp-top">
          <div>
            <div className="oj-comp-kicker">Document compliance</div>
            <div className="oj-comp-title">1 of 3 documents completed</div>
          </div>
          <div className="oj-ring">1/3</div>
        </div>
        <div className="oj-bar">
          <i style={{ width: '33%' }} />
        </div>
      </div>

      <div className="oj-sec-label">Required documents</div>

      <div className="oj-req-list">
        <div className="oj-req">
          <div className="oj-req-top">
            <span className="oj-req-ico">
              <FlaskConical size={12} />
            </span>
            <div className="oj-req-main">
              <div className="oj-req-line">
                <span className="oj-req-name">Water testing certificate</span>
                <span className="oj-badge is-success">Verified</span>
              </div>
              <div className="oj-req-desc">Government compliance certificate. Valid till 31 Mar 2027.</div>
            </div>
          </div>
          <div className="oj-req-actions">
            <div className="oj-mini-btn is-view">
              <Eye size={9} />
              View Document
            </div>
          </div>
        </div>

        <div className="oj-req">
          <div className="oj-req-top">
            <span className="oj-req-ico">
              <ScrollText size={12} />
            </span>
            <div className="oj-req-main">
              <div className="oj-req-line">
                <span className="oj-req-name">Trade License</span>
                <span className="oj-badge is-apply">Apply New</span>
              </div>
              <div className="oj-req-desc">Municipal trade license for this shop location.</div>
            </div>
          </div>
          <div className="oj-req-actions">
            <div className="oj-mini-btn is-fetch">
              <RefreshCw size={9} />
              Auto-Fetch
            </div>
            <div className="oj-mini-btn is-upload">
              <Upload size={9} />
              Upload
            </div>
          </div>
        </div>

        <div className="oj-req">
          <div className="oj-req-top">
            <span className="oj-req-ico">
              <FileText size={12} />
            </span>
            <div className="oj-req-main">
              <div className="oj-req-line">
                <span className="oj-req-name">FSSAI Food License</span>
                <span className="oj-badge is-apply">Apply New</span>
              </div>
              <div className="oj-req-desc">Food safety license to make and sell food.</div>
            </div>
          </div>
          <div className="oj-req-actions">
            <div className="oj-mini-btn is-fetch">
              <RefreshCw size={9} />
              Auto-Fetch
            </div>
            <div className="oj-mini-btn is-upload">
              <Upload size={9} />
              Upload
            </div>
          </div>
        </div>

      </div>

      <BottomNav active="" />
    </>
  );
}

/* ---------- Screen: Manage Managers ---------- */
function ManagersScreen() {
  const managers = [
    {
      name: 'priya',
      off: true,
      code: '4829',
      shops: [['Alok Kumar Gupta', 'FOOD RETAIL & GROCERY']],
    },
    {
      name: 'siya',
      off: false,
      code: '1940',
      shops: [
        ['diya parlour', 'RESTAURANTS, HOTELS & CATERING'],
        ['Thef', 'FOOD RETAIL & GROCERY'],
      ],
    },
  ];

  return (
    <>
      <div className="oj-mg-head">
        <span className="oj-s-back">
          <ArrowLeft size={12} />
        </span>
        <div className="oj-s-headtext">
          <div className="oj-s-title lg">Manage Managers</div>
          <div className="oj-s-sub">2 manager(s) active</div>
        </div>
        <span className="oj-mg-add">
          <Plus size={10} />
          Add
        </span>
      </div>

      <div className="oj-mg-list">
        {managers.map((m) => (
          <div className={`oj-mg-card${m.off ? ' is-off' : ''}`} key={m.name}>
            <div className="oj-mg-top">
              <span className={`oj-mg-avatar${m.off ? ' is-off' : ''}`}>
                <User size={14} />
              </span>
              <div className="oj-mg-main">
                <div className="oj-mg-line">
                  <strong>{m.name}</strong>
                  <span className={`oj-mg-status${m.off ? ' is-off' : ''}`}>
                    {m.off ? 'Disabled' : 'Active'}
                  </span>
                </div>
                <div className="oj-mg-code">
                  <Lock size={8} />
                  <span>Code:</span>
                  <i aria-hidden="true" />
                </div>
              </div>
              <span className={`oj-mg-key${m.off ? ' is-off' : ''}`}>
                {m.off ? <KeyRound size={13} /> : <Lock size={12} />}
              </span>
            </div>

            <div className="oj-mg-div" />

            <div className="oj-mg-assign">
              <span>Assigned Businesses</span>
              <ChevronDown size={10} />
            </div>

            <div className="oj-mg-shops">
              {m.shops.map(([shop, cat]) => (
                <div className="oj-mg-shop" key={shop}>
                  <Store size={9} />
                  <span>
                    {shop} · {cat}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="oj-mg-note">
          <Users size={10} />
          Each manager sees only the shops assigned to them.
        </div>
      </div>

      <BottomNav active="team" />
    </>
  );
}

/* ---------- Screen 5: Documents vault ---------- */
function DocumentsScreen() {
  return (
    <>
      <div className="oj-s-head">
        <span className="oj-s-back">
          <ArrowLeft size={12} />
        </span>
        <div className="oj-s-headtext">
          <div className="oj-s-title lg">Documents</div>
          <div className="oj-s-sub">129 documents across 19 businesses</div>
        </div>
      </div>

      <div className="oj-doc-expanded">
        <div className="oj-doc-head">
          <LogoTile src={cdscoLogo} />
          <div className="oj-doc-head-main">
            <div className="oj-doc-row-name">Drug License</div>
            <div className="oj-doc-row-count">1 document</div>
          </div>
          <ChevronUp size={11} />
        </div>

        <div className="oj-doc-inner">
          <div className="oj-doc-inner-label">Apollo Pharmacy</div>
          <div className="oj-doc-inner-row">
            <LogoTile src={cdscoLogo} />
            <div className="oj-doc-inner-main">
              <div className="oj-req-line">
                <strong>Drug License</strong>
                <span className="oj-badge is-success">Uploaded</span>
              </div>
              <div className="oj-req-desc">
                Mandatory for selling, stocking or manufacturing medicines &amp; pharma
              </div>
              <div className="oj-doc-meta">
                REG: <strong>RLF20AP2026007296</strong>
                <br />
                Exp: 17 Aug 2031
              </div>
              <div className="oj-doc-ok">
                <Check size={8} strokeWidth={3} />
                Certificate uploaded
              </div>
            </div>
            <span className="oj-more">
              <MoreVertical size={10} />
            </span>
          </div>
        </div>
      </div>

      <div className="oj-doc-list">
        <div className="oj-doc-row">
          <LogoTile src={fssaiLogo} />
          <div className="oj-doc-row-main">
            <div className="oj-doc-row-name">FSSAI Food License</div>
            <div className="oj-doc-row-count">15 documents</div>
          </div>
          <ChevronDown size={11} />
        </div>

        <div className="oj-doc-row">
          <LogoTile src={fireNocLogo} />
          <div className="oj-doc-row-main">
            <div className="oj-doc-row-name">Fire Safety</div>
            <div className="oj-doc-row-count">9 documents</div>
          </div>
          <ChevronDown size={11} />
        </div>

        <div className="oj-doc-row">
          <LogoTile src={gstLogo} />
          <div className="oj-doc-row-main">
            <div className="oj-doc-row-name">GST Registration</div>
            <div className="oj-doc-row-count">19 documents</div>
          </div>
          <ChevronDown size={11} />
        </div>

        <div className="oj-doc-row">
          <span className="oj-logotile oj-logotile-msme"><MsmeLogoSvg /></span>
          <div className="oj-doc-row-main">
            <div className="oj-doc-row-name">MSME / Udyam</div>
            <div className="oj-doc-row-count">6 documents</div>
          </div>
          <ChevronDown size={11} />
        </div>

        <div className="oj-doc-row">
          <LogoTile src={fssaiLogo} />
          <div className="oj-doc-row-main">
            <div className="oj-doc-row-name">Trade License</div>
            <div className="oj-doc-row-count">12 documents</div>
          </div>
          <ChevronDown size={11} />
        </div>
      </div>

      <BottomNav active="docs" />
    </>
  );
}

/* ---------- Screen A: Welcome (pre-login, light or dark) ---------- */
function WelcomeScreen({ langOpen = false }) {
  return (
    <div className="oj-wl">
      <div className="oj-wl-body">
        <div className="oj-wl-head">
          <span className="oj-wl-brand">
            <img src={appLogo} alt="" />
            <strong>DukaanLocker</strong>
          </span>
          <span className="oj-wl-lang">
            <Languages size={11} />
            English
            <ChevronDown size={10} />
          </span>
        </div>

        <div className="oj-wl-banner">
          <div className="oj-wl-banner-txt">
            <strong>
              Your Business Document.
              <br />
              One store
            </strong>
            <span>Organize and track your important business documents with DukaanLocker.</span>
          </div>
          <span className="oj-wl-shield">
            <ShieldIcon />
          </span>
        </div>

        <div className="oj-wl-dots">
          <i />
          <i />
        </div>

        <div className="oj-wl-h">Documents You Can Store</div>
        <div className="oj-wl-docs">
          {[
            { key: 'msme', label: ['MSME', 'Registration'], node: <MsmeLogoSvg /> },
            { key: 'fssai', label: ['FSSAI', 'License'], src: fssaiLogo },
            { key: 'gst', label: ['GST', 'Certificate'], src: gstLogo },
            { key: 'drug', label: ['Drug', 'License'], src: cdscoLogo },
          ].map(({ key, label, src, node }) => (
            <div className="oj-wl-doc" key={key}>
              <span className="oj-wl-docimg">
                {node || <img src={src} alt="" loading="lazy" />}
              </span>
              <span>
                {label[0]}
                <br />
                {label[1]}
              </span>
            </div>
          ))}
        </div>

        <div className="oj-wl-h">Categories</div>
        <div className="oj-wl-cats">
          {WELCOME_CATEGORIES.map(({ icon: Icon, tint, label }) => (
            <div className="oj-wl-cat" key={label}>
              <span className="oj-wl-catico" style={{ color: tint }}>
                <Icon size={15} />
              </span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {langOpen && (
        <div className="oj-wl-drop">
          {LANGUAGES.map(([native, english], i) => (
            <div className={`oj-wl-langrow${i === 0 ? ' is-on' : ''}`} key={english}>
              <span>
                {native} <em>({english})</em>
              </span>
              {i === 0 && <Check size={11} strokeWidth={3} />}
            </div>
          ))}
        </div>
      )}

      <div className="oj-wl-foot">
        <div className="oj-wl-cta">Get Started</div>
        <div className="oj-wl-signin">
          Already have an account? <strong>Sign In</strong>
        </div>
      </div>
    </div>
  );
}

function ShieldIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.2 4.5 5.2v6.1c0 4.7 3.1 8.6 7.5 10.5 4.4-1.9 7.5-5.8 7.5-10.5V5.2L12 2.2Z" />
    </svg>
  );
}

/* ---------- Screen C: Add New Business ---------- */
function AddBusinessScreen() {
  return (
    <div className="oj-ab">
      <div className="oj-s-head">
        <span className="oj-s-back">
          <ArrowLeft size={12} />
        </span>
        <div className="oj-s-headtext">
          <div className="oj-s-title lg">Add New Business</div>
        </div>
      </div>

      <div className="oj-ab-count">33 categories available</div>

      <div className="oj-ab-form">
        <div className="oj-ab-field">
          <Store size={11} />
          <span className="is-ph">Business / Shop Name</span>
        </div>

        <div className="oj-ab-field has-label">
          <span className="oj-ab-label">Owner / Proprietor Name</span>
          <User size={11} />
          <span>Diya</span>
        </div>

        <div className="oj-ab-field">
          <Shapes size={11} />
          <span className="is-ph">Business Category</span>
          <ChevronDown size={10} className="oj-ab-arrow" />
        </div>

        <div className="oj-ab-field has-label">
          <span className="oj-ab-label">Business Scale</span>
          <TrendingUp size={11} />
          <span>Micro (turn over &lt; 5 lac/year)</span>
          <ChevronDown size={10} className="oj-ab-arrow" />
        </div>

        <div className="oj-ab-field">
          <Search size={11} />
          <span className="is-ph">Branch / Location Name *</span>
        </div>
        <div className="oj-ab-hint">Type to search your location</div>

        <div className="oj-ab-field has-label">
          <span className="oj-ab-label">State of Operation</span>
          <MapPin size={11} />
          <span>Maharashtra</span>
          <ChevronDown size={10} className="oj-ab-arrow" />
        </div>

        <div className="oj-ab-field">
          <MapPin size={11} />
          <span className="is-ph">City / Town</span>
        </div>

        <div className="oj-ab-field has-label">
          <span className="oj-ab-label">Assign to Manager</span>
          <User size={11} />
          <span>Unassigned</span>
          <ChevronDown size={10} className="oj-ab-arrow" />
        </div>
      </div>

      <div className="oj-ab-save">
        <Save size={10} />
        SAVE BUSINESS
      </div>
    </div>
  );
}

/* ---------- Screen D: Documents by category ---------- */
function CategoryDocsScreen() {
  return (
    <div className="oj-cd">
      <div className="oj-cd-head">
        <span className="oj-s-back">
          <ArrowLeft size={12} />
        </span>
        <div className="oj-cd-search">
          <Search size={11} />
          <span>Search for documents</span>
        </div>
      </div>

      <div className="oj-cd-select">
        <span>Food Manufacturing &amp; Proces...</span>
        <ChevronDown size={10} />
      </div>

      <div className="oj-cd-title">Food Manufacturing &amp; Processing</div>

      <div className="oj-cd-list">
        {CATEGORY_DOCS.map(({ name, type, logo, msme, icon: Icon }) => (
          <div className="oj-cd-row" key={name}>
            {logo ? (
              <LogoTile src={logo} />
            ) : msme ? (
              <span className="oj-cd-ico oj-cd-msme">
                <MsmeLogoSvg />
              </span>
            ) : (
              <span className="oj-cd-ico">
                <Icon size={11} />
              </span>
            )}
            <div className="oj-cd-main">
              <strong>{name}</strong>
              <span>{type}</span>
            </div>
            <span className="oj-cd-apply">Apply New</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const SCREENS = [
  () => <WelcomeScreen />,
  () => <WelcomeScreen />,
  () => <WelcomeScreen langOpen />,
  CategoryDocsScreen,
  CreateAccountScreen,
  LoginScreen,
  HomeScreen,
  AddBusinessScreen,
  BusinessScreen,
  ManagersScreen,
  DocumentsScreen,
];

export default function OnboardingJourney() {
  const sectionRef = useRef(null);
  const circleRef = useRef(null);
  const introRef = useRef(null);
  const vaultRef = useRef(null);
  const phoneRef = useRef(null);
  const dotsRef = useRef(null);
  const screenRefs = useRef([]);
  const copyRefs = useRef([]);
  const dotRefs = useRef([]);

  const jumpToStep = (index) => {
    const section = sectionRef.current;
    if (!section) return;
    const maxScroll = section.offsetHeight - window.innerHeight;
    const ratio = 0.24 + ((index + 0.5) / STEPS.length) * 0.76;
    const top = section.getBoundingClientRect().top + window.scrollY + maxScroll * ratio;
    if (window.__lenis) {
      window.__lenis.scrollTo(top, { duration: 1.1 });
    } else {
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    const circle = circleRef.current;
    const intro = introRef.current;
    const vault = vaultRef.current;
    const phone = phoneRef.current;
    const phoneShell = phone ? phone.querySelector('.oj-phone') : null;
    const dots = dotsRef.current;
    if (!section || !circle || !intro || !vault || !phone || !phoneShell || !dots) return;

    const screens = screenRefs.current;
    const copies = copyRefs.current;
    const dotEls = dotRefs.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let raf;
    let current = 0;
    let activeIndex = -1;
    let dotsOn = false;
    let lastTick = 0;

    const phoneGeometry = (vw, vh) => {
      const isMobile = vw <= 820;
      const xOffset = Math.min(260, Math.max(160, vw * 0.17));
      const scale = isMobile
        ? clamp((vh - 300) / 562, 0.58, 0.9)
        : clamp((vh - 140) / 562, 0.66, 1);
      /* On mobile the copy card sits at the top and the QR widget sits at the
         bottom. Keep the phone between them. */
      const y = isMobile ? Math.min(60, Math.max(18, vh * 0.035)) : 0;
      return { isMobile, xOffset, scale, y };
    };

    const getProgress = () => {
      const vh = window.innerHeight;
      const rect = section.getBoundingClientRect();
      const maxScroll = Math.max(1, section.offsetHeight - vh);
      return { target: clamp(-rect.top / maxScroll, 0, 1), rect, vh };
    };

    const render = (rect, vh) => {
      const vw = window.innerWidth;

      /* Phase 1 — portal circle expands */
      const diag = Math.hypot(vw, vh);
      const maxScale = (diag / 240) * 1.15;
      const portalT = smooth(clamp(current / 0.24, 0, 1));
      circle.style.transform = `scale(${lerp(1, maxScale, portalT)})`;

      const introFade = clamp(1 - current / 0.15, 0, 1);
      intro.style.opacity = introFade;
      intro.style.transform = `translateY(${lerp(0, -45, 1 - introFade)}px) scale(${lerp(1, 0.94, 1 - introFade)})`;

      /* Phase 2 — app stage fades in */
      const revealT = clamp((current - 0.16) / 0.12, 0, 1);
      vault.style.opacity = revealT;
      vault.style.transform = `translateY(${lerp(36, 0, revealT)}px)`;
      vault.classList.toggle('is-interactive', revealT > 0.6);

      const showDots = revealT > 0.6 && rect.bottom > vh * 0.9 && rect.top <= 0;
      if (showDots !== dotsOn) {
        dotsOn = showDots;
        dots.classList.toggle('is-visible', showDots);
      }

      /* Phase 3 — phone choreography + active step */
      const vp = clamp((current - 0.24) / 0.76, 0, 1);
      const count = STEPS.length;
      const pos = vp * count;
      const seg = Math.min(count - 1, Math.floor(pos));
      const local = pos - seg;
      /* Hold longer, then glide gently with zero speed at both ends. */
      const glideT = clamp((local - 0.56) / 0.44, 0, 1);
      const glide = glideT * glideT * glideT * (glideT * (glideT * 6 - 15) + 10);
      const from = STEPS[seg].kf;
      const to = STEPS[Math.min(seg + 1, count - 1)].kf;
      const geo = phoneGeometry(vw, vh);

      const x = geo.isMobile ? 0 : lerp(from.x, to.x, glide) * geo.xOffset;

      /* Keep the phone flat. No 3D tilt, so every pixel of the app stays sharp. */
      phone.style.transform = `translate(-50%, -50%) translate(${x.toFixed(2)}px, ${geo.y.toFixed(1)}px) scale(${geo.scale.toFixed(3)})`;

      /* Swap text and screen near the end of the glide, so the change feels soft. */
      /* Swap text and screen near the end of the glide, so the change feels softer with extra hold. */
      const active = Math.min(count - 1, seg + (local >= 0.85 ? 1 : 0));
      if (active !== activeIndex) {
        const prev = activeIndex;
        activeIndex = active;
        const darkPhone = STEPS[active].theme === 'dark';
        phoneShell.classList.toggle('is-dark-theme', darkPhone);
        screens.forEach((el, i) => {
          if (!el) return;
          el.classList.toggle('is-active', i === active);
          el.classList.toggle('is-leaving', prev !== -1 && i === prev);
        });
        copies.forEach((el, i) => {
          if (!el) return;
          el.classList.toggle('is-active', i === active);
          el.classList.toggle('is-leaving', prev !== -1 && i === prev);
        });
        dotEls.forEach((el, i) => {
          if (!el) return;
          el.classList.toggle('is-active', i === active);
          el.setAttribute('aria-current', i === active ? 'step' : 'false');
        });
      }
    };

    let lastFrame = 0;
    const tick = (now) => {
      const frameNow = now || performance.now();
      const dt = lastFrame ? Math.min(64, frameNow - lastFrame) : 16.67;
      lastFrame = frameNow;
      lastTick = frameNow;
      const { target, rect, vh } = getProgress();
      const inRange = rect.bottom > -40 && rect.top < vh + 40;

      /* Time-based easing: same feel at 60Hz, 90Hz and 120Hz mobile screens. */
      const follow = 1 - Math.pow(1 - 0.075, dt / 16.67);
      current = reduceMotion.matches ? target : lerp(current, target, follow);
      if (Math.abs(target - current) < 0.0004) current = target;

      if (inRange || (current > 0.002 && current < 0.998)) render(rect, vh);

      raf = requestAnimationFrame(tick);
    };

    /* If the animation loop is paused (hidden tab), keep the stage in sync on scroll. */
    const onScroll = () => {
      if (performance.now() - lastTick < 250) return;
      const { target, rect, vh } = getProgress();
      current = target;
      render(rect, vh);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="app-flow"
      ref={sectionRef}
      className="oj-section"
      aria-label="DukaanLocker sign up, login and document vault flow"
    >
      <div className="oj-sticky">
        {/* Layer A: expanding circle + intro */}
        <div className="oj-circle" ref={circleRef} aria-hidden="true" />

        <div className="oj-intro" ref={introRef}>
          <div className="oj-intro-badge">
            <i aria-hidden="true" />
            From sign-up to one vault
          </div>
          <h2>One app for your sign-up, your shops and every licence.</h2>
        </div>

        {/* Layer B: app stage */}
        <div className="oj-vault" ref={vaultRef}>
          <div className="oj-scene">
            {/* Phone */}
            <div className="oj-phone-mover" ref={phoneRef} aria-hidden="true">
              <div className="oj-phone-bob">
                <span className="oj-side oj-side-mute" aria-hidden="true" />
                <span className="oj-side oj-side-volup" aria-hidden="true" />
                <span className="oj-side oj-side-voldn" aria-hidden="true" />
                <span className="oj-side oj-side-power" aria-hidden="true" />
                <div className="oj-phone">
                  <StatusBar />
                  {SCREENS.map((Screen, i) => (
                    <div
                      key={STEPS[i].label}
                      ref={(el) => {
                        screenRefs.current[i] = el;
                      }}
                      className={`oj-screen${i === 0 ? ' is-active' : ''}`}
                    >
                      <Screen />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Alternating copy */}
            {STEPS.map((step, i) => (
              <div
                key={step.label}
                ref={(el) => {
                  copyRefs.current[i] = el;
                }}
                className={`oj-copy pos-${step.pos}${i === 0 ? ' is-active' : ''}`}
              >
                <div className="oj-copy-index">
                  <span>
                    {String(i + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')}
                  </span>
                  <i aria-hidden="true" />
                  <span>{step.label}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Side step dots */}
        <div className="oj-dots" ref={dotsRef} aria-label="App flow steps">
          {STEPS.map((step, i) => (
            <button
              key={step.label}
              type="button"
              ref={(el) => {
                dotRefs.current[i] = el;
              }}
              className={`oj-dot${i === 0 ? ' is-active' : ''}`}
              onClick={() => jumpToStep(i)}
              aria-label={`Go to step ${i + 1}: ${step.label}`}
              aria-current={i === 0 ? 'step' : 'false'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

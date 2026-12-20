import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = parseInt(process.env.PORT || '3000', 10);
const isProd = process.env.NODE_ENV === 'production';

// In-memory inquiry store for verified contact form submissions
interface ContactSubmission {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  companyName?: string;
  serviceInterest: string;
  timeline: string;
  budgetScope: string;
  projectBrief: string;
  submittedAt: string;
  ipMasked: string;
}

const contactSubmissions: ContactSubmission[] = [];

// Middlewares
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
  if (req.path.startsWith('/api')) {
    console.log(`[API ${req.method}] ${req.path}`);
  }
  next();
});

// API Routes
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    service: 'LOMIX CONSULTANCY API',
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/config/public', (req: Request, res: Response) => {
  res.json({
    companyName: 'LOMIX CONSULTANCY',
    tagline: 'One Partner. Every Business Solution.',
    heroHeadline: 'Your Vision. Our Strategy. Measurable Growth.',
    email: 'lomixindia@gmail.com',
    phone: '+91 88210 81963',
    whatsapp: '918821081963',
    address: '100 Innovation Way, Suite 400, Metropolis, NY 10001',
    bookingUrl: 'https://calendly.com/lomix-consultancy/discovery-session',
  });
});

// Contact Submission Handler
app.post('/api/contact', (req: Request, res: Response) => {
  try {
    const {
      fullName,
      email,
      phone,
      companyName,
      serviceInterest,
      timeline,
      budgetScope,
      projectBrief,
      botHoneypot,
    } = req.body;

    // Spam honeypot trap
    if (botHoneypot) {
      console.warn('Bot submission blocked via honeypot field.');
      return res.status(400).json({
        success: false,
        message: 'Invalid request detected.',
      });
    }

    // Input Validation
    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid full name (minimum 2 characters).',
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(String(email).trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid business email address.',
      });
    }

    if (!projectBrief || typeof projectBrief !== 'string' || projectBrief.trim().length < 15) {
      return res.status(400).json({
        success: false,
        message: 'Please provide project details (minimum 15 characters).',
      });
    }

    // Generate unique reference ID (e.g. LMX-20261028-A4F2)
    const dateStamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randomHex = Math.random().toString(16).substring(2, 6).toUpperCase();
    const referenceId = `LMX-${dateStamp}-${randomHex}`;

    // Mask client IP for privacy
    const rawIp = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1';
    const ipMasked = rawIp.split(',')[0].trim().replace(/\.\d+$/, '.xxx');

    const record: ContactSubmission = {
      id: referenceId,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone ? String(phone).trim() : undefined,
      companyName: companyName ? String(companyName).trim() : undefined,
      serviceInterest: serviceInterest || 'General Strategy Consultation',
      timeline: timeline || 'Standard',
      budgetScope: budgetScope || 'To be discussed',
      projectBrief: projectBrief.trim(),
      submittedAt: new Date().toISOString(),
      ipMasked,
    };

    contactSubmissions.unshift(record);
    if (contactSubmissions.length > 200) {
      contactSubmissions.pop(); // keep store bounded
    }

    console.log(`[CONTACT RECEIVED] Ref: ${referenceId} from ${record.email} for ${record.serviceInterest}`);

    return res.status(200).json({
      success: true,
      referenceId,
      message: 'Your inquiry has been successfully received and recorded in our consultation queue. A senior strategist will review your requirements and respond within 1 business day.',
      submittedAt: record.submittedAt,
    });
  } catch (error) {
    console.error('Error handling contact submission:', error);
    return res.status(500).json({
      success: false,
      message: 'An unexpected internal error occurred while processing your inquiry. Please reach out directly to lomixindia@gmail.com.',
    });
  }
});

// Admin check route to verify backend queue is operational
app.get('/api/contact/status', (req: Request, res: Response) => {
  res.json({
    status: 'active',
    queuedSubmissionsCount: contactSubmissions.length,
    latestReference: contactSubmissions[0]?.id || null,
    backendMessage: 'Inquiry processing system active. Real email dispatch can be connected via SMTP / SendGrid / Postmark environment variables.',
  });
});

async function startServer() {
  if (!isProd) {
    // In dev mode, mount Vite middleware
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`LOMIX CONSULTANCY server listening on http://0.0.0.0:${port}`);
  });
}

startServer();

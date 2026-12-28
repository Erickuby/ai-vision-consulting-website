import { createRoot } from 'react-dom/client';
import { ClientDecoration } from './components/ClientDecoration';

// Static blog pages get the same animated background as the rest of the site, kept behind the article.
const mount = document.createElement('div');
mount.setAttribute('aria-hidden', 'true');
mount.style.cssText = 'position:fixed;inset:0;z-index:-1;pointer-events:none';
document.body.prepend(mount);
createRoot(mount).render(<ClientDecoration />);

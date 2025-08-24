import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-8">
      <div className="container mx-auto px-6 text-center text-brand-light/50">
        <div className="flex justify-center items-center mb-4">
          <img src="https://i.ibb.co/nqZWtZsc/Whisk-9d81a793a4.jpg" alt="Whisk Logo" className="h-10 w-10 rounded-full" />
          <span className="ml-3 text-xl font-serif tracking-wider text-brand-light/70">WHISK</span>
        </div>
        <div className="flex justify-center space-x-6 mb-6">
          <a href="#" aria-label="Facebook" className="hover:text-brand-accent transition-colors duration-300">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"></path></svg>
          </a>
          <a href="#" aria-label="Instagram" className="hover:text-brand-accent transition-colors duration-300">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.485 2.525c.636-.247 1.363-.416 2.427-.465C9.93 2.013 10.284 2 12.315 2zm0 1.623c-2.352 0-2.678.01-3.616.056-.926.045-1.505.207-1.99.388a3.28 3.28 0 00-1.173.81a3.28 3.28 0 00-.81 1.173c-.181.485-.343 1.064-.388 1.99-.046.938-.056 1.264-.056 3.616s.01 2.678.056 3.616c.045.926.207 1.505.388 1.99a3.28 3.28 0 00.81 1.173 3.28 3.28 0 001.173.81c.485.181 1.064.343 1.99.388.938.046 1.264.056 3.616.056s2.678-.01 3.616-.056c.926-.045 1.505-.207 1.99-.388a3.28 3.28 0 001.173-.81 3.28 3.28 0 00.81-1.173c.181-.485.343-1.064.388-1.99.046-.938.056-1.264.056-3.616s-.01-2.678-.056-3.616c-.045-.926-.207-1.505-.388-1.99a3.28 3.28 0 00-.81-1.173 3.28 3.28 0 00-1.173-.81c-.485-.181-1.064-.343-1.99-.388C15.002 3.633 14.667 3.623 12.315 3.623zM12 8.118a3.882 3.882 0 110 7.764 3.882 3.882 0 010-7.764zm0 6.138a2.256 2.256 0 100-4.512 2.256 2.256 0 000 4.512zm4.965-7.143a.925.925 0 111.85 0 .925.925 0 01-1.85 0z" clipRule="evenodd"></path></svg>
          </a>
          <a href="#" aria-label="Twitter" className="hover:text-brand-accent transition-colors duration-300">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98-3.56-.18-6.72-1.89-8.84-4.48-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.22-1.95-.55v.05c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.94.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.01-.06C3.9 20.29 6.16 21 8.6 21c7.88 0 12.21-6.54 12.21-12.21 0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"></path></svg>
          </a>
        </div>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Whisk Barber Shop. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

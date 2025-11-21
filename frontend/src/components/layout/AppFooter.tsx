export const AppFooter = () => (
  <footer className="border-t border-black/5 bg-white/50">
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-8">
      <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
        <div className="space-y-4">
          <h3 className="text-sm font-light text-black">HangoutX</h3>
          <ul className="space-y-2 text-sm font-light text-muted">
            <li>
              <a href="/explore" className="transition-opacity hover:opacity-70">
                Explore
              </a>
            </li>
            <li>
              <a href="/admin" className="transition-opacity hover:opacity-70">
                For Businesses
              </a>
            </li>
            <li>
              <a href="/profile" className="transition-opacity hover:opacity-70">
                Profile
              </a>
            </li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="text-sm font-light text-black">Discover</h3>
          <ul className="space-y-2 text-sm font-light text-muted">
            <li>
              <a href="/explore?type=cafe" className="transition-opacity hover:opacity-70">
                Cafés
              </a>
            </li>
            <li>
              <a href="/explore?type=restaurant" className="transition-opacity hover:opacity-70">
                Restaurants
              </a>
            </li>
            <li>
              <a href="/explore?type=cinema" className="transition-opacity hover:opacity-70">
                Cinemas
              </a>
            </li>
            <li>
              <a href="/explore?type=cultural" className="transition-opacity hover:opacity-70">
                Cultural Centers
              </a>
            </li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="text-sm font-light text-black">Support</h3>
          <ul className="space-y-2 text-sm font-light text-muted">
            <li>
              <a href="#" className="transition-opacity hover:opacity-70">
                Help Center
              </a>
            </li>
            <li>
              <a href="#" className="transition-opacity hover:opacity-70">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="transition-opacity hover:opacity-70">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="transition-opacity hover:opacity-70">
                Terms of Service
              </a>
            </li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="text-sm font-light text-black">Connect</h3>
          <ul className="space-y-2 text-sm font-light text-muted">
            <li>
              <a href="#" className="transition-opacity hover:opacity-70">
                Instagram
              </a>
            </li>
            <li>
              <a href="#" className="transition-opacity hover:opacity-70">
                Facebook
              </a>
            </li>
            <li>
              <a href="#" className="transition-opacity hover:opacity-70">
                Twitter
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-12 border-t border-black/5 pt-8">
        <p className="text-xs font-light text-muted">
          © {new Date().getFullYear()} HangoutX. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

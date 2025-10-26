import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-semibold mb-4">Shop</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/shop" className="hover:text-white">Gifts</Link></li>
              <li><Link href="/shop" className="hover:text-white">Fashion</Link></li>
              <li><Link href="/shop" className="hover:text-white">Home & Living</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Sell</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/trader-signup" className="hover:text-white">Sell on Pasture</Link></li>
              <li><Link href="/trader-signup" className="hover:text-white">Open a Shop</Link></li>
              <li><Link href="/pasture-card" className="hover:text-white">Pasture Card</Link></li>
            </ul>
          </div>
          <div>
                          <h3 className="font-semibold mb-4">About</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
                <li><Link href="/our-story" className="hover:text-white">Our Story</Link></li>
                <li><Link href="/careers" className="hover:text-white">Careers</Link></li>
                <li><Link href="/press" className="hover:text-white">Press</Link></li>
              </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Help</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/help-center" className="hover:text-white">Help Center</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
              <li><Link href="/help-center/tracking-order" className="hover:text-white">Shipping Info</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8">
          <div className="text-center space-y-2">
            <p className="text-sm text-gray-400">
              Made in the north east with love ❤️
            </p>
            <p className="text-sm text-gray-400">© 2024 Pasture. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

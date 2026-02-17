import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white text-black py-16 px-10 border-t border-gray-100">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12">
                {/*  Info */}
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="bg-black text-white w-8 h-8 flex items-center justify-center font-bold">S</div>
                        <span className="text-xl font-bold tracking-tight">ShopMart</span>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed mb-8">
                        Your one-stop destination for the latest technology, fashion, and lifestyle products.
                        Quality guaranteed with fast shipping and excellent customer service.
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-start gap-3 text-gray-500 text-sm">
                            <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                            <span>123 Shop Street, Octoper City, DC 12345</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-500 text-sm">
                            <Phone className="w-5 h-5" />
                            <span>(+20) 01093333333</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-500 text-sm">
                            <Mail className="w-5 h-5" />
                            <span>support@shopmart.com</span>
                        </div>
                    </div>
                </div>

                {/* Links Columns */}
                <div>
                    <h3 className="font-bold text-sm uppercase tracking-wider mb-6">Shop</h3>
                    <ul className="space-y-4 text-gray-500 text-sm">
                        <li><Link href="/electronics" className="hover:text-black transition-colors">Electronics</Link></li>
                        <li><Link href="/fashion" className="hover:text-black transition-colors">Fashion</Link></li>
                        <li><Link href="/home-garden" className="hover:text-black transition-colors">Home & Garden</Link></li>
                        <li><Link href="/sports" className="hover:text-black transition-colors">Sports</Link></li>
                        <li><Link href="/deals" className="hover:text-black transition-colors">Deals</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold text-sm uppercase tracking-wider mb-6">Customer Service</h3>
                    <ul className="space-y-4 text-gray-500 text-sm">
                        <li><Link href="/contact" className="hover:text-black transition-colors">Contact Us</Link></li>
                        <li><Link href="/help" className="hover:text-black transition-colors">Help Center</Link></li>
                        <li><Link href="/track" className="hover:text-black transition-colors">Track Your Order</Link></li>
                        <li><Link href="/returns" className="hover:text-black transition-colors">Returns & Exchanges</Link></li>
                        <li><Link href="/size-guide" className="hover:text-black transition-colors">Size Guide</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold text-sm uppercase tracking-wider mb-6">About</h3>
                    <ul className="space-y-4 text-gray-500 text-sm">
                        <li><Link href="/about" className="hover:text-black transition-colors">About shopmart</Link></li>
                        <li><Link href="/careers" className="hover:text-black transition-colors">Careers</Link></li>
                        <li><Link href="/press" className="hover:text-black transition-colors">Press</Link></li>
                        <li><Link href="/investors" className="hover:text-black transition-colors">Investor Relations</Link></li>
                        <li><Link href="/sustainability" className="hover:text-black transition-colors">Sustainability</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold text-sm uppercase tracking-wider mb-6">Policies</h3>
                    <ul className="space-y-4 text-gray-500 text-sm">
                        <li><Link href="/privacy" className="hover:text-black transition-colors">Privacy Policy</Link></li>
                        <li><Link href="/terms" className="hover:text-black transition-colors">Terms of Service</Link></li>
                        <li><Link href="/cookies" className="hover:text-black transition-colors">Cookie Policy</Link></li>
                        <li><Link href="/shipping" className="hover:text-black transition-colors">Shipping Policy</Link></li>
                        <li><Link href="/refund" className="hover:text-black transition-colors">Refund Policy</Link></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

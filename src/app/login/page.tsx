import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata = {
  title: 'Login - MSI E-commerce',
  description: 'Customer Login',
};

export default function LoginPage() {
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Login' }
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Header />

      <main className="flex-grow max-w-[1400px] mx-auto w-full px-4 py-8">
        <div className="mb-4">
          <Breadcrumb items={breadcrumbItems} />
        </div>

        <h1 className="text-4xl font-bold mb-10">Customer Login</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl">
          {/* Registered Customers */}
          <div className="bg-[#F5F7FF] p-10 flex flex-col">
            <h2 className="text-xl font-bold mb-4">Registered Customers</h2>
            <p className="text-sm text-gray-800 mb-6">If you have an account, sign in with your email address.</p>

            <form className="flex flex-col gap-5 flex-grow">
              <div>
                <label className="block text-sm font-bold mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 border border-[#CACDD8] rounded focus:outline-none focus:border-primary transition-colors text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 border border-[#CACDD8] rounded focus:outline-none focus:border-primary transition-colors text-sm"
                  required
                />
              </div>

              <div className="flex items-center gap-6 mt-4">
                <button
                  type="submit"
                  className="bg-[#0156FF] hover:bg-blue-700 text-white font-bold py-3 px-12 rounded-full transition-colors cursor-pointer text-sm"
                >
                  Sign In
                </button>
                <a href="#" className="text-[#0156FF] hover:underline text-sm font-semibold">
                  Forgot Your Password?
                </a>
              </div>
            </form>
          </div>

          {/* New Customer */}
          <div className="bg-[#F5F7FF] p-10 flex flex-col">
            <h2 className="text-xl font-bold mb-4">New Customer?</h2>
            <p className="text-sm text-gray-800 mb-6">Creating an account has many benefits:</p>

            <ul className="list-none text-sm text-gray-800 space-y-2 mb-8 flex-grow">
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 bg-black rounded-full"></span> Check out faster
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 bg-black rounded-full"></span> Keep more than one address
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 bg-black rounded-full"></span> Track orders and more
              </li>
            </ul>

            <div className="mt-auto pt-10">
              <button
                type="button"
                className="bg-[#0156FF] hover:bg-blue-700 text-white font-bold py-3 px-12 rounded-full transition-colors cursor-pointer text-sm"
              >
                Create An Account
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}


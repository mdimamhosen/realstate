 
import SiteFooter from '@/component/SiteFooter';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
const BlogPostPage: React.FC = () => {
  const [formData, setFormData] = useState({
    comment: '',
    name: '',
    email: '',
    website: '',
    saveInfo: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Comment submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <>
      <div className="max-w-7xl mt-2 mx-auto">
        {/* Full Width Hero Image */}
        <div className="w-full h-[400px] md:h-[500px] lg:h-[600px] relative">
          <img
            src="https://i.postimg.cc/9M4qkkLT/image14.jpg"
            alt="Hello World - Getting started"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content Section */}
        <div className="px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          {/* Title and Metadata */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Hello World!
          </h1>
          
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 mb-8 pb-8 border-b border-gray-200">
            <Link to="#" className="text-[#1c398e] hover:text-[#162a6b]">
              1 Comment
            </Link>
            <span>/</span>
            <Link to="#" className="text-[#1c398e] hover:text-[#162a6b]">
              Uncategorized
            </Link>
            <span>/</span>
            <span>By Admin</span>
          </div>

          {/* Article Content */}
          <article className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6 text-xl">
              Welcome to our blog! This is your first post, marking the beginning of an exciting journey of sharing insights, experiences, and valuable information with our community.
            </p>
            
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-8 mb-4">
              Getting Started with Our Blog
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Starting a blog is an exciting venture that opens up countless opportunities for sharing knowledge, connecting with like-minded individuals, and establishing a presence in your field. Whether you&apos;re here to learn about home improvement, professional services, or general tips and tricks, we&apos;re committed to providing valuable content that makes a difference in your daily life.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Our blog will cover a wide range of topics related to home services, property maintenance, and professional contracting work. From painting and renovation tips to choosing the right service providers, we aim to be your go-to resource for all things related to home improvement and maintenance in Singapore.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-4">
              What to Expect from This Blog
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              In the coming weeks and months, we&apos;ll be sharing comprehensive guides, expert insights, and practical tips that you can apply immediately. Our content is designed to help homeowners and business operators make informed decisions when it comes to maintaining and improving their properties.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              We believe in providing authentic, honest, and actionable advice. Each article will be thoroughly researched and written with your needs in mind. Whether you&apos;re planning a major renovation project or simply looking for maintenance tips, you&apos;ll find valuable information here.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-4">
              Join Our Community
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              We encourage you to engage with our content by leaving comments, sharing your experiences, and asking questions. Your feedback helps us create better content that truly serves your needs. Building a community of informed property owners and service seekers is one of our primary goals.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Feel free to suggest topics you&apos;d like us to cover, share your own experiences with home improvement projects, or ask questions about anything related to property maintenance and professional services. We&apos;re here to help and learn together.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-4">
              Stay Connected
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Make sure to bookmark this page and check back regularly for new content. We&apos;ll be publishing articles consistently to ensure you always have access to fresh, relevant information. You can also subscribe to our updates to never miss a post.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              Thank you for being here at the beginning of this journey. We&apos;re excited to grow this blog together with you and create a valuable resource that benefits the entire community. Here&apos;s to many more posts, shared experiences, and successful home improvement projects!
            </p>

            <div className="bg-gray-50 border-l-4 border-[#1c398e] p-6 my-8">
              <p className="text-gray-700 italic">
                &quot;Every great journey begins with a single step. This is ours, and we&apos;re thrilled to have you along for the ride!&quot;
              </p>
            </div>
          </article>

          {/* Post Navigation */}
          <div className="mt-12 pt-8 border-t border-gray-200 flex justify-between items-center">
            <Link 
              to="/blog/affordable-air-conditioning-services" 
              className="text-[#1c398e] hover:text-[#162a6b] font-medium flex items-center gap-2"
            >
              ← Previous Post
            </Link>
            <Link 
              to="/blog" 
              className="text-[#1c398e] hover:text-[#162a6b] font-medium"
            >
              Back to Blog
            </Link>
          </div>

          {/* Comment Section */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Leave a Comment</h3>
            <p className="text-sm text-gray-600 mb-6">
              Your email address will not be published. Required fields are marked *
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">
                  Comment *
                </label>
                <textarea
                  id="comment"
                  name="comment"
                  rows={6}
                  required
                  value={formData.comment}
                  onChange={handleChange}
                  placeholder="Type here.."
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1c398e] focus:border-transparent outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Name*"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1c398e] focus:border-transparent outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email*"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1c398e] focus:border-transparent outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-2">
                  Website
                </label>
                <input
                  type="url"
                  id="website"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  placeholder="Website"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1c398e] focus:border-transparent outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="saveInfo"
                  name="saveInfo"
                  checked={formData.saveInfo}
                  onChange={handleChange}
                  className="w-4 h-4 text-[#1c398e] border-gray-300 rounded focus:ring-[#1c398e]"
                />
                <label htmlFor="saveInfo" className="text-sm text-gray-700">
                  Save my name, email, and website in this browser for the next time I comment.
                </label>
              </div>

              <button
                type="submit"
                className="bg-[#1c398e] hover:bg-[#162a6b] text-white font-bold py-3 px-8 rounded-md transition duration-200"
              >
                Post Comment
              </button>
            </form>
          </div>
        </div>
      </div>
      
      <SiteFooter />
    </>
  );
};

export default BlogPostPage;

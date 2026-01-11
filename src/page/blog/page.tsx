 
import SiteFooter from '@/component/SiteFooter';
import React from 'react';
import { Link } from 'react-router-dom';
 

 
interface BlogPost {
  id: number;
  title: string;
  metadata: string;
  excerpt: string;
  readMoreLink: string;
  imageUrl?: string; 
  imageAlt?: string;
}

 
const mockPosts: BlogPost[] = [
  {
    id: 1,
    title: "Top House And Commercial Painting Services In Singapore: Finding The Best Contractors",
    metadata: "Leave a Comment / November 29, 2025 / 6 minutes of reading",
    excerpt: "Understanding the Importance of Professional Painting Services Hiring professional painting services is an essential investment for both residential and commercial properties. The expertise brought by seasoned painters ensures high-quality finishes that are not only visually appealing but also durable. When ...",
    readMoreLink: "/blog/top-house-and-commercial-painting-services",
    imageUrl: "https://i.postimg.cc/9M4qkkLT/image14.jpg", 
    imageAlt: "A painter working on a wall",
  },
  {
    id: 2,
    title: "Affordable Air Conditioning Services In Singapore: Quality Service For Just $10",
    metadata: "1 Comment / November 29, 2025 / 6 minutes of reading",
    excerpt: "Introduction to 2NT Painting Services 2NT Aircon Services has established itself as a premier provider of air conditioning solutions in Singapore, dedicated to offering high-quality service at an exceptional value. With a keen focus on affordability, 2NT ensures that every ...",
    readMoreLink: "/blog/affordable-air-conditioning-services",
    imageUrl: "https://i.postimg.cc/2SzLYyHS/image11.jpg",
    imageAlt: "An air conditioning technician working on a laptop",
  } 
];

const BlogPage: React.FC = () => {
  return (
    <>
    <div className="max-w-7xl   mx-auto p-4 sm:p-6  "> 
      {mockPosts.map((post, index) => (
        <div 
          key={post.id} 
          className={`pb-8 ${index < mockPosts.length - 1 ? 'border-b border-gray-200 mb-8' : 'mb-4'}`}
        >
          {post.imageUrl ? (
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-8">
              
              <div className="w-full sm:w-1/3 shrink-0">
                <div className="aspect-video sm:aspect-square bg-gray-300 overflow-hidden">
                  <img
                    src={post.imageUrl}
                    alt={post.imageAlt || post.title}
                    className="w-full h-full object-cover" 
                  />
                </div>
              </div>
              
              <div className="grow">
                <h2 className="text-2xl font-sans font-bold text-gray-800 hover:text-[#1c398e] mb-2 leading-snug">
                  <Link to={post.readMoreLink}>{post.title}</Link>
                </h2>
                <p className="text-sm text-gray-500 mb-4">{post.metadata}</p>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <Link to={post.readMoreLink} className="text-[#1c398e] hover:text-[#162a6b] text-sm font-medium">
                  Read More »
                </Link>
              </div>
            </div>
          ) : (
            <div className="p-0">  
              <h2 className="text-2xl font-sans font-bold text-gray-800 hover:text-[#1c398e] mb-2 leading-snug">
                <Link to={post.readMoreLink}>{post.title}</Link>
              </h2>
              <p className="text-sm text-gray-500 mb-4">{post.metadata}</p>
              <p className="text-gray-600 mb-4">{post.excerpt}</p>
              <Link to={post.readMoreLink} className="text-[#1c398e] hover:text-[#162a6b] text-sm font-medium">
                Read More »
              </Link>
            </div>
          )}
        </div>
      ))}
      
    </div>
    <SiteFooter />
    </>
    
  );
};

export default BlogPage;
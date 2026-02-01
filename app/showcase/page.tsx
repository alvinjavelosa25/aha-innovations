"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, ArrowLeft, Loader2 } from 'lucide-react';
import Tilt3D from '@/components/anim/Tilt3D';
import ModernFooter from '@/components/sections/ModernFooter';
import EnhancedTestimonials from '@/components/sections/EnhancedTestimonials';

// Interfaces
interface ShowcaseCategory {
  id: string;
  name: string;
}

interface Project {
  id: string;
  name: string;
  url: string;
  domain: string;
  image_url: string;
  description?: string;
  category?: ShowcaseCategory; // Deprecated, kept for backward compatibility
  categories?: ShowcaseCategory[]; // New: multiple categories
}

// Project card component
const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      viewport={{ once: true, margin: "-50px" }}
      className="flex flex-col h-full"
    >
      <Tilt3D className="h-full" intensity={5}>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:shadow-aha-red/5 hover:border-aha-red/20 group">
          {/* Browser mockup header */}
          <div className="bg-black/50 backdrop-blur-sm h-8 flex items-center px-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="text-xs text-white/70 mx-auto truncate max-w-[150px] md:max-w-[200px]">{project.domain}</div>
          </div>

          {/* Website screenshot */}
          <div className="relative overflow-hidden">
            <img
              src={project.image_url}
              alt={project.name}
              className="w-full aspect-[16/10] object-cover object-top transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.src = 'https://placehold.co/600x400?text=No+Image';
              }}
            />

            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
              <span className="text-white font-medium">{project.name}</span>
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 rounded-full bg-white/20 hover:bg-white/30 text-white"
                onClick={() => window.open(project.url, '_blank')}
              >
                <ExternalLink size={14} />
              </Button>
            </div>
          </div>

          {/* Site name and domain */}
          <div className="p-4 flex flex-col flex-grow">
            <div className="flex justify-between items-start gap-2 mb-1">
              <h4 className="font-bold text-white truncate">{project.name}</h4>
              {project.categories && project.categories.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {project.categories.map(category => (
                    <Badge key={category.id} variant="secondary" className="bg-white/10 text-white/80 hover:bg-white/20 text-[10px] px-2 py-0 h-5 whitespace-nowrap">
                      {category.name}
                    </Badge>
                  ))}
                </div>
              )}
              {!project.categories && project.category && (
                <Badge variant="secondary" className="bg-white/10 text-white/80 hover:bg-white/20 text-[10px] px-2 py-0 h-5 whitespace-nowrap">
                  {project.category.name}
                </Badge>
              )}
            </div>
            <p className="text-sm text-gray-400 mb-2">{project.domain}</p>
            {project.description && (
              <p className="text-sm text-gray-300 line-clamp-3 mb-4 flex-grow">{project.description}</p>
            )}
            <div className="mt-auto pt-2">
              <Button
                variant="outline"
                size="sm"
                className="text-xs border-white/10 hover:bg-white/10 text-white w-full"
                onClick={() => window.open(project.url, '_blank')}
              >
                <ExternalLink size={12} className="mr-1" />
                Visit Site
              </Button>
            </div>
          </div>
        </div>
      </Tilt3D>
    </motion.div>
  );
};

const Showcase: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<ShowcaseCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // TODO: Replace with your actual Supabase implementation
        // Fetch Categories (only non-hidden ones)
        // const { data: categoriesData, error: categoriesError } = await supabase
        //   .from('showcase_categories')
        //   .select('*')
        //   .eq('is_hidden', false)
        //   .order('name', { ascending: true });

        // if (categoriesError) throw categoriesError;
        // setCategories(categoriesData || []);

        // Fetch Projects with multiple categories
        // const { data: projectsData, error: projectsError } = await supabase
        //   .from('showcase_items')
        //   .select(`
        //     *,
        //     categories:showcase_item_categories(
        //       category:showcase_categories(*)
        //     )
        //   `)
        //   .eq('is_active', true)
        //   .order('display_order', { ascending: true });

        // if (projectsError) throw projectsError;
        
        // Transform the data to flatten categories array
        // const transformedProjects = (projectsData || []).map((project: any) => {
        //   const categories = project.categories?.map((ic: any) => ic.category).filter(Boolean) || [];
        //   return {
        //     ...project,
        //     categories,
        //     // Keep backward compatibility with old single category structure
        //     category: categories.length > 0 ? categories[0] : undefined
        //   };
        // });
        
        // setProjects(transformedProjects);

        // Sample data for demonstration
        const sampleCategories: ShowcaseCategory[] = [
          { id: '1', name: 'E-commerce' },
          { id: '2', name: 'SaaS' },
          { id: '3', name: 'Agency' },
          { id: '4', name: 'Coaching' },
        ];

        const sampleProjects: Project[] = [
          {
            id: '1',
            name: 'Modern E-Commerce Store',
            url: 'https://example.com',
            domain: 'example.com',
            image_url: 'https://placehold.co/600x400?text=E-Commerce+Store',
            description: 'A beautiful online store with seamless checkout experience and inventory management.',
            categories: [sampleCategories[0]],
          },
          {
            id: '2',
            name: 'Marketing Agency',
            url: 'https://example.com',
            domain: 'agency.example.com',
            image_url: 'https://placehold.co/600x400?text=Marketing+Agency',
            description: 'Full-service marketing agency website with portfolio and client management.',
            categories: [sampleCategories[2]],
          },
          {
            id: '3',
            name: 'Life Coaching Platform',
            url: 'https://example.com',
            domain: 'coaching.example.com',
            image_url: 'https://placehold.co/600x400?text=Coaching+Platform',
            description: 'Complete coaching platform with booking, courses, and client portal.',
            categories: [sampleCategories[3]],
          },
          {
            id: '4',
            name: 'SaaS Product',
            url: 'https://example.com',
            domain: 'saas.example.com',
            image_url: 'https://placehold.co/600x400?text=SaaS+Product',
            description: 'Modern SaaS application with subscription management and analytics dashboard.',
            categories: [sampleCategories[1]],
          },
          {
            id: '5',
            name: 'Online Marketplace',
            url: 'https://example.com',
            domain: 'marketplace.example.com',
            image_url: 'https://placehold.co/600x400?text=Marketplace',
            description: 'Multi-vendor marketplace with advanced search and filtering capabilities.',
            categories: [sampleCategories[0]],
          },
          {
            id: '6',
            name: 'Digital Agency Portfolio',
            url: 'https://example.com',
            domain: 'portfolio.example.com',
            image_url: 'https://placehold.co/600x400?text=Agency+Portfolio',
            description: 'Stunning portfolio website showcasing creative work and case studies.',
            categories: [sampleCategories[2]],
          },
        ];

        setCategories(sampleCategories);
        setProjects(sampleProjects);

      } catch (err) {
        console.error('Error fetching showcase data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(p => {
        // Check if any category matches the selected category
        if (p.categories && p.categories.length > 0) {
          return p.categories.some((cat: ShowcaseCategory) => cat.name === selectedCategory);
        }
        // Fallback to old single category structure for backward compatibility
        return p.category?.name === selectedCategory;
      });

  return (
    <div className="min-h-screen w-full bg-aha-dark text-white overflow-x-hidden">
      <section className="pt-32 pb-24 relative overflow-hidden" style={{ background: '#0F0F0F' }}>
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/3 left-0 w-1/2 h-1/2 bg-gradient-to-r from-aha-red/5 via-blue-500/5 to-transparent rounded-full blur-[150px]" />
          <div className="absolute bottom-1/3 right-0 w-1/2 h-1/2 bg-gradient-to-l from-aha-red/5 via-blue-500/5 to-transparent rounded-full blur-[150px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <Link href="/">
            <Button
              variant="ghost"
              className="mb-8 text-white hover:bg-white/10 group flex items-center"
            >
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Home
            </Button>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <Badge className="bg-white/10 hover:bg-white/20 text-white border-none mb-6 py-1.5 px-4 mx-auto block w-fit">
              Customer Showcase
            </Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              See what we help our <span className="text-aha-red">customers build</span>
            </h1>
            <p className="text-center text-gray-300 max-w-3xl mx-auto mb-10">
              Discover the diverse range of projects and ideas that our customers have built with AHA-Innovations.
              From simple landing pages to complex business applications, our platform powers it all.
            </p>

            {/* Category Filter */}
            {!loading && categories.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2 mb-12">
                <Button
                  variant={selectedCategory === 'All' ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory('All')}
                  className={`rounded-full px-6 ${selectedCategory === 'All'
                      ? 'bg-aha-red hover:bg-aha-darkred text-white border-transparent'
                      : 'bg-transparent border-white/20 text-gray-300 hover:text-white hover:bg-white/10'
                    }`}
                >
                  All
                </Button>
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.name ? 'default' : 'outline'}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`rounded-full px-6 ${selectedCategory === category.name
                        ? 'bg-aha-red hover:bg-aha-darkred text-white border-transparent'
                        : 'bg-transparent border-white/20 text-gray-300 hover:text-white hover:bg-white/10'
                      }`}
                  >
                    {category.name}
                  </Button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Projects grid */}
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="h-12 w-12 animate-spin text-aha-red" />
            </div>
          ) : (
            <>
              {filteredProjects.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
                  {filteredProjects.map((project, index) => (
                    <ProjectCard key={project.id || index} project={project} index={index} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 text-gray-400">
                  <p className="text-xl">No projects found in this category.</p>
                  <Button
                    variant="link"
                    className="text-aha-red mt-2"
                    onClick={() => setSelectedCategory('All')}
                  >
                    View all projects
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <EnhancedTestimonials />

      <ModernFooter />
    </div>
  );
};

export default Showcase;

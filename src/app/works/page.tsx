'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { fetchApi, getMediaUrl } from '@/lib/api';

export interface ProjectItem {
  id: string | number;
  slug: string;
  title: string;
  sub_title: string;
  featured_image: string;
  tag: string[];
  year: number | string;
  gallery: string[];
  description: string;
}

interface TagApiItem {
  id: number | string;
  name: string;
  slug: string;
}

interface ProjectApiItem {
  id?: string | number;
  slug?: string;
  title?: string;
  sub_title?: string;
  featured_image?: string | null;
  tags?: Array<string | { name?: string }>;
  tag?: string | string[] | null;
  year?: number | string;
  gallery?: string[] | null;
  description?: string | null;
}

function stripHtml(html?: string | null): string {
  if (!html) return '';
  return html
    .replace(/<\/p>\s*<p[^>]*>/gi, '\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]*>?/gm, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .trim();
}

function mapProjectItem(item: ProjectApiItem, idx: number = 0): ProjectItem {
  const relationTags = Array.isArray(item.tags)
    ? item.tags
        .map((t) => (typeof t === 'string' ? t : t?.name))
        .filter((name): name is string => typeof name === 'string' && name.trim().length > 0)
    : null;

  const legacyTags = Array.isArray(item.tag)
    ? item.tag
        .map((t) => (typeof t === 'string' ? t.trim() : ''))
        .filter(Boolean)
    : typeof item.tag === 'string' && item.tag.trim().length > 0
      ? [item.tag.trim()]
      : [];

  const tags =
    relationTags && relationTags.length > 0
      ? relationTags
      : legacyTags;

  const gallery = Array.isArray(item.gallery)
    ? item.gallery
        .map((g) => getMediaUrl(g, ''))
        .filter(Boolean)
    : [];

  return {
    id: item.id ?? idx + 1,
    slug: item.slug || String(item.id ?? idx + 1),
    title: item.title || '',
    sub_title: item.sub_title || '',
    featured_image: getMediaUrl(item.featured_image, ''),
    tag: tags,
    year: item.year || '',
    gallery,
    description: item.description || '',
  };
}

export default function WorksPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [featuredProject, setFeaturedProject] = useState<ProjectItem | null>(null);
  const [categories, setCategories] = useState<string[]>(['All']);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [viewMode] = useState<'grid' | 'list'>('grid');
  const [selectedProjectModal, setSelectedProjectModal] = useState<ProjectItem | null>(null);

  // Floating mouse preview state for list view
  const [hoveredListImg, setHoveredListImg] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Load project list, featured project, and registered tags from API
  useEffect(() => {
    async function loadData() {
      try {
        const [projectsRes, tagsRes, featuredRes] = await Promise.all([
          fetchApi<{ data: ProjectApiItem[] }>('/projects'),
          fetchApi<{ data: TagApiItem[] }>('/tags'),
          fetchApi<{ data: ProjectApiItem | ProjectApiItem[] | null }>('/projects/featured'),
        ]);

        if (tagsRes && Array.isArray(tagsRes.data)) {
          const registeredTags = Array.from(
            new Set(
              tagsRes.data
                .map((t) => t?.name?.trim())
                .filter((name): name is string => Boolean(name))
            )
          );
          setCategories(['All', ...registeredTags]);
        }

        if (projectsRes && Array.isArray(projectsRes.data)) {
          const mapped: ProjectItem[] = projectsRes.data.map((item, idx) => mapProjectItem(item, idx));
          setProjects(mapped);
        }

        if (featuredRes && featuredRes.data) {
          const rawFeatured = Array.isArray(featuredRes.data)
            ? featuredRes.data[0]
            : featuredRes.data;
          setFeaturedProject(rawFeatured ? mapProjectItem(rawFeatured, 0) : null);
        } else {
          setFeaturedProject(null);
        }
      } catch (err) {
        console.warn('Failed to load works data from API:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  // Track mouse position for list view floating image
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  }, []);

  // Filter projects by category
  const filteredProjects = useMemo(() => {
    return projects.filter((item) => {
      return (
        activeCategory === 'All' ||
        item.tag.some((t) => t.trim().toLowerCase() === activeCategory.trim().toLowerCase())
      );
    });
  }, [projects, activeCategory]);

  // Featured project spotlight from /projects/featured endpoint
  const spotlightProject = featuredProject;

  return (
    <main className={styles.page}>
      {/* ═══════════════════════════════════════════════
          HERO HEADER SECTION
      ═══════════════════════════════════════════════ */}
      <section className={styles.hero} aria-label="Works Archive Hero">
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            OUR <span className={styles.titleAccent}>WORKS</span>
          </h1>
          <p className={styles.heroDescription}>
            Arena broadcasts, kinetic stage telemetry, photorealistic 3D virtual sets, and stadium-scale digital experiences engineered to hold millions spellbound.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FLAGSHIP SPOTLIGHT CASE STUDY
      ═══════════════════════════════════════════════ */}
      {spotlightProject && (
        <section className={styles.spotlightSection} aria-label="Featured">
          <div className={styles.spotlightCard}>
            <div className={styles.spotlightMedia}>
              <span className={styles.spotlightBadge}>Featured</span>
              {spotlightProject.featured_image && (
                <img
                  src={spotlightProject.featured_image}
                  alt={spotlightProject.title}
                  className={styles.spotlightImage}
                />
              )}
            </div>
            <div className={styles.spotlightContent}>
              <div className={styles.spotlightMeta}>
                {spotlightProject.tag.length > 0 && (
                  <span className={styles.spotlightTag}>
                    {spotlightProject.tag[0]}
                  </span>
                )}
                <span className={styles.spotlightYear}>{spotlightProject.year}</span>
              </div>
              <h2 className={styles.spotlightTitle}>{spotlightProject.title}</h2>
              <p className={styles.spotlightSub}>{spotlightProject.sub_title}</p>
              <div className={styles.spotlightActions}>
                <button
                  type="button"
                  onClick={() => setSelectedProjectModal(spotlightProject)}
                  className={styles.btnPrimary}
                >
                  <span>Explore Showcase</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════
          CONTROLS TOOLBAR (Category Filters)
      ═══════════════════════════════════════════════ */}
      <section className={styles.controlsBar} aria-label="Filter works">
        {/* Category Pills */}
        <div className={styles.categoryPills}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`${styles.pillBtn} ${activeCategory === cat ? styles.pillActive : ''
                }`}
            >
              {cat}
            </button>
          ))}
        </div>


      </section>

      {/* ═══════════════════════════════════════════════
          PROJECTS SHOWCASE (GRID or LIST)
      ═══════════════════════════════════════════════ */}
      <section className={styles.worksSection} aria-label="Works Collection">
        {isLoading ? (
          <div className={styles.noResults}>
            <p className={styles.noResultsText}>Loading projects...</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className={styles.noResults}>
            <h3 className={styles.noResultsTitle}>No projects found</h3>
            <p className={styles.noResultsText}>
              {activeCategory !== 'All'
                ? 'We couldn\u2019t find any project matching this category. Try selecting another filter.'
                : 'No projects are available right now.'}
            </p>
            {activeCategory !== 'All' && (
              <button
                onClick={() => setActiveCategory('All')}
                className={styles.resetBtn}
              >
                Reset All Filters
              </button>
            )}
          </div>
        ) : viewMode === 'grid' ? (
          /* ── GRID VIEW ── */
          <div className={styles.gridContainer}>
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className={styles.workCard}
                onClick={() => setSelectedProjectModal(project)}
              >
                <div className={styles.cardImageWrap}>
                  {project.featured_image && (
                    <img
                      src={project.featured_image}
                      alt={project.title}
                      className={styles.cardImage}
                      loading="lazy"
                    />
                  )}
                  <div className={styles.cardBadgeGroup}>
                    {project.tag.length > 0 && (
                      <span className={styles.cardTag}>
                        {project.tag[0]}
                      </span>
                    )}
                    <span className={styles.cardYear}>{project.year}</span>
                  </div>
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <p className={styles.cardCategory}>{project.sub_title}</p>

                  <div className={styles.cardFooter}>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProjectModal(project);
                      }}
                      className={styles.quickViewBtn}
                    >
                      Preview
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProjectModal(project);
                      }}
                      className={styles.cardArrow}
                      aria-label={`View ${project.title}`}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* ── LIST VIEW ── */
          <div
            className={styles.listContainer}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHoveredListImg(null)}
          >
            {filteredProjects.map((project, idx) => (
              <div
                key={project.id}
                className={styles.listItem}
                onClick={() => setSelectedProjectModal(project)}
                onMouseEnter={() => setHoveredListImg(project.featured_image)}
              >
                <span className={styles.listNum}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className={styles.listTitle}>{project.title}</span>
                <span className={styles.listCategoryCol}>
                  {project.sub_title || project.tag.join(' • ')}
                </span>
                <span className={styles.listYear}>{project.year}</span>
                <span className={styles.listArrow}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </span>
              </div>
            ))}

            {/* Floating Image Preview on Hover (List View) */}
            <div
              className={`${styles.floatingPreview} ${hoveredListImg ? styles.floatingPreviewVisible : ''
                }`}
              style={{
                transform: `translate3d(${mousePos.x + 25}px, ${mousePos.y - 100}px, 0px)`,
              }}
            >
              {hoveredListImg && (
                <img
                  src={hoveredListImg}
                  alt="Work Preview"
                  className={styles.floatingImg}
                />
              )}
            </div>
          </div>
        )}
      </section>

      {/* ═══════════════════════════════════════════════
          LIGHTBOX QUICK VIEW MODAL (Full Details)
      ═══════════════════════════════════════════════ */}
      {selectedProjectModal && (
        <div
          className={styles.modalOverlay}
          onClick={() => setSelectedProjectModal(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className={styles.modalBox}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.modalCloseBtn}
              onClick={() => setSelectedProjectModal(null)}
              aria-label="Close modal"
            >
              ✕
            </button>

            {selectedProjectModal.featured_image && (
              <img
                src={selectedProjectModal.featured_image}
                alt={selectedProjectModal.title}
                className={styles.modalHeroImg}
              />
            )}

            <div className={styles.modalBody}>
              <div className={styles.modalTagsRow}>
                {selectedProjectModal.tag.map((t, i) => (
                  <span key={i} className={styles.modalTagPill}>
                    {t}
                  </span>
                ))}
                <span className={styles.modalYearPill}>
                  {selectedProjectModal.year}
                </span>
              </div>

              <h2 className={styles.modalTitle}>{selectedProjectModal.title}</h2>
              <p className={styles.modalSubTitle}>{selectedProjectModal.sub_title}</p>

              {/* Main Content: Overview */}
              <div className={styles.modalContentGrid}>
                <div className={styles.modalMainCol}>
                  <div className={styles.modalSection}>
                    <h3 className={styles.modalSectionHeading}>Project Overview</h3>
                    <p className={styles.modalDesc}>{stripHtml(selectedProjectModal.description)}</p>
                  </div>

                  <div className={styles.modalSection}>
                    <h3 className={styles.modalSectionHeading}>Technical Execution</h3>
                    <p className={styles.modalDesc}>
                      PlayOn provided end-to-end creative direction, zero-latency graphic telemetry pipelines, and customized broadcast packages. Every visual asset was optimized to perform flawlessly under high-stress live arena conditions.
                    </p>
                  </div>
                </div>
              </div>

              {/* Gallery Preview */}
              {selectedProjectModal.gallery && selectedProjectModal.gallery.length > 0 && (
                <div className={styles.modalGallerySection}>
                  <h3 className={styles.modalSectionHeading}>Visual Showcase Gallery</h3>
                  <div className={styles.modalGalleryGrid}>
                    {selectedProjectModal.gallery.map((img, i) => (
                      <div key={i} className={styles.galleryThumb}>
                        <img src={img} alt={`Gallery asset ${i + 1}`} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className={styles.modalFooter}>
                <button
                  onClick={() => setSelectedProjectModal(null)}
                  className={styles.modalCloseLink}
                >
                  Close Preview
                </button>

                <Link
                  href="/contact"
                  className={styles.btnPrimary}
                  onClick={() => setSelectedProjectModal(null)}
                >
                  <span>Discuss Your Project</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════
          IMPACT STATS BAND
      ═══════════════════════════════════════════════ */}
      <section className={styles.statsBand} aria-label="Metrics of impact">
        <div className={styles.statsGrid}>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>50M+</span>
            <span className={styles.statLabel}>Global Viewers</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>120+</span>
            <span className={styles.statLabel}>Stadium & Broadcast Events</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>15</span>
            <span className={styles.statLabel}>International Awards</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>60FPS</span>
            <span className={styles.statLabel}>Real-Time Graphics Telemetry</span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          BOTTOM CALL TO ACTION
      ═══════════════════════════════════════════════ */}
      <section className={styles.ctaSection} aria-label="Contact call to action">
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>
            HAVE AN EVENT OR BRAND<br />THAT NEEDS TO PLAY ON?
          </h2>
          <p className={styles.ctaDesc}>
            Let&apos;s engineer your next stadium broadcast, kinetic graphics package, or 3D Unreal Engine stage environment.
          </p>
          <Link href="/contact" className={styles.btnPrimary}>
            <span>Konsultasi Gratis</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}

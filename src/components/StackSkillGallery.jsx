import React, { useState } from 'react';
import { ArrowLeft, Braces } from 'lucide-react';
import { STACK_CATEGORIES } from '../data/stackSkillsData';
import './StackSkillGallery.css';

const DEVICON_BASE_URL = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/';

function TechnologyLogo({ technology }) {
  const [hasLogoError, setHasLogoError] = useState(false);
  const FallbackIcon = technology.icon || Braces;

  if (!technology.logo || hasLogoError) {
    return (
      <span className="stack-technology-fallback" aria-hidden="true">
        <FallbackIcon size={28} strokeWidth={2} />
      </span>
    );
  }

  return (
    <img
      className="stack-technology-logo"
      src={`${DEVICON_BASE_URL}${technology.logo}`}
      alt=""
      loading="lazy"
      onError={() => setHasLogoError(true)}
    />
  );
}

export default function StackSkillGallery() {
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const selectedCategory = STACK_CATEGORIES.find(
    (category) => category.id === selectedCategoryId,
  );

  return (
    <section className="stack-gallery" aria-labelledby="stack-heading">
      <header className="stack-gallery-heading">
        <div>
          <span className="stack-gallery-kicker">STACK · SKILL ARCHIVE</span>
          <h2 id="stack-heading" className="stack-gallery-title">
            My Stack
          </h2>
          <p className="stack-gallery-intro">
            Open a file to explore the technologies I use.
          </p>
        </div>
        <span className="stack-gallery-count">{STACK_CATEGORIES.length} FILES</span>
      </header>

      <div className="stack-gallery-shelf">
        <div
          className={`stack-gallery-categories${selectedCategory ? ' has-selection' : ''}`}
          aria-label="Skill categories"
        >
          {STACK_CATEGORIES.map((category) => {
            const CategoryIcon = category.icon;
            const isSelected = selectedCategoryId === category.id;

            return (
              <button
                key={category.id}
                type="button"
                className={`stack-category${isSelected ? ' is-selected' : ''}`}
                style={{ '--stack-accent': category.accent }}
                aria-pressed={isSelected}
                aria-label={category.title}
                onClick={() => setSelectedCategoryId(category.id)}
              >
                <span className="stack-category-topline">
                  <span className="stack-category-number">{category.number}</span>
                  <CategoryIcon size={20} strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span className="stack-category-title">{category.title}</span>
                <span className="stack-category-tab" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        <div className="stack-gallery-content" aria-live="polite">
          {selectedCategory ? (
            <article
              key={selectedCategory.id}
              className="stack-expanded-card"
              style={{ '--stack-accent': selectedCategory.accent }}
            >
              <div className="stack-expanded-header">
                <div>
                  <span className="stack-expanded-label">
                    FILE {selectedCategory.number}
                  </span>
                  <h3 className="stack-expanded-title">{selectedCategory.title}</h3>
                </div>
                <button
                  type="button"
                  className="stack-back-button"
                  onClick={() => setSelectedCategoryId(null)}
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>Back to shelf</span>
                </button>
              </div>

              <ul className="stack-technology-list">
                {selectedCategory.technologies.map((technology) => (
                  <li className="stack-technology" key={technology.name}>
                    <TechnologyLogo technology={technology} />
                    <span className="stack-technology-name">{technology.name}</span>
                  </li>
                ))}
              </ul>

              <p className="stack-category-description">
                {selectedCategory.description}
              </p>
            </article>
          ) : (
            <div className="stack-shelf-prompt">
              <span className="stack-shelf-prompt-icon" aria-hidden="true">
                <Braces size={22} />
              </span>
              <p>Select a category to open its technology file.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

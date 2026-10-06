'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import * as React from 'react';
import { RippleButton } from '@/components/ui/ripple-button';
import { cn } from '@/lib/utils';

interface MobileMenuProps {
  sections: Array<{ id: string; label: string }>;
  activeSection: string | null;
  onNavigate: (sectionId: string) => void;
}

export function MobileMenu({ sections, activeSection, onNavigate }: MobileMenuProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  // Close menu on escape key
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when menu is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleNavigate = (sectionId: string) => {
    onNavigate(sectionId);
    setIsOpen(false);
  };

  return (
    <div className="md:hidden">
      {/* Hamburger Button */}
      <RippleButton
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-menu"
        className="relative z-50 min-h-[44px] min-w-[44px]"
      >
        <Menu className="h-6 w-6" aria-hidden="true" />
      </RippleButton>

      {/* Mobile Menu Overlay and Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />

            {/* Slide-in Drawer */}
            <motion.div
              id="mobile-navigation-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 right-0 top-0 z-50 w-[min(280px,80vw)] border-l bg-background shadow-lg"
              style={{ willChange: 'transform' }}
            >
              <div className="flex h-full flex-col">
                {/* Header with Close Button */}
                <div className="flex min-h-[64px] items-center justify-between border-b p-4">
                  <span className="text-lg font-semibold">Menu</span>
                  <RippleButton
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close navigation menu"
                    className="min-h-[44px] min-w-[44px]"
                  >
                    <X className="h-6 w-6" aria-hidden="true" />
                  </RippleButton>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 overflow-y-auto p-4" aria-label="Mobile navigation links">
                  <ul className="space-y-2">
                    {sections.map((section, index) => (
                      <motion.li
                        key={section.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <button
                          type="button"
                          onClick={() => handleNavigate(section.id)}
                          className={cn(
                            'w-full rounded-lg px-4 py-4 text-left text-base transition-colors duration-200',
                            'flex min-h-[44px] items-center',
                            'hover:bg-accent hover:text-accent-foreground',
                            'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
                            activeSection === section.id
                              ? 'bg-primary/10 font-medium text-primary'
                              : 'text-foreground'
                          )}
                          aria-current={activeSection === section.id ? 'page' : undefined}
                        >
                          {section.label}
                        </button>
                      </motion.li>
                    ))}
                  </ul>
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

import { SiLinkedin } from "react-icons/si";
import Image from "next/image";
import React, {
  Dispatch,
  ReactNode,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { usePageTransition } from "../transitions/TransitionProvider";
import ThemeSwitch from "./ThemeSwitch";

export const Nav = () => {
  const [active, setActive] = useState(false);

  return (
    <>
      <HamburgerButton active={active} setActive={setActive} />
      <AnimatePresence>
        {active && <LinksOverlay setActive={setActive} />}
      </AnimatePresence>
    </>
  );
};

const LinksOverlay = ({
  setActive,
}: {
  setActive: Dispatch<SetStateAction<boolean>>;
}) => {
  const { navigateTo } = usePageTransition();

  const handleNavigate = (href: string) => {
    setActive(false);
    navigateTo(href);
  };

  return (
    <nav className="fixed right-4 top-4 z-40 h-[calc(100dvh-32px)] w-[calc(100%-32px)] overflow-hidden bg-background shadow-[0_0_0_100vmax_var(--background)]">
      <Logo onNavigate={handleNavigate} />
      <LinksContainer onNavigate={handleNavigate} />
      <FooterCTAs onNavigate={handleNavigate} />
    </nav>
  );
};

const LinksContainer = ({
  onNavigate,
}: {
  onNavigate: (href: string) => void;
}) => {
  return (
    <motion.div className="space-y-4 px-2 pb-12 pt-24 md:px-8 md:pt-28">
      {LINKS.map((l, idx) => {
        return (
          <NavLink
            key={l.title}
            href={l.href}
            idx={idx}
            onNavigate={onNavigate}
          >
            {l.title}
          </NavLink>
        );
      })}
    </motion.div>
  );
};

const NavLink = ({
  children,
  href,
  idx,
  onNavigate,
}: {
  children: ReactNode;
  href: string;
  idx: number;
  onNavigate: (href: string) => void;
}) => {
  const isInternalPath = href.startsWith("/");

  return (
    <motion.a
      initial={{ opacity: 0, y: -8 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: {
          delay: 0.75 + idx * 0.125,
          duration: 0.5,
          ease: "easeInOut",
        },
      }}
      exit={{ opacity: 0, y: -8 }}
      href={href}
      onClick={(e) => {
        if (!isInternalPath) return;
        e.preventDefault();
        onNavigate(href);
      }}
      className="font-satoshi block text-5xl font-semibold text-foreground transition-colors hover:text-foreground/50 md:text-7xl"
    >
      {children}.
    </motion.a>
  );
};

const Logo = ({ onNavigate }: { onNavigate: (href: string) => void }) => {
  // The real mark and name, sitting exactly where the header shows them,
  // so the logo does not jump when the menu opens.
  return (
    <motion.a
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 0.5, duration: 0.5, ease: "easeInOut" },
      }}
      exit={{ opacity: 0 }}
      href="/"
      onClick={(e) => {
        e.preventDefault();
        onNavigate("/");
      }}
      className="absolute left-2 top-1 flex items-center gap-2 md:left-8"
    >
      <Image src="/logo.png" alt="" width={32} height={32} />
      <span className="font-clash-display text-2xl font-semibold tracking-wide text-foreground md:text-xl">
        CLARK CREATIVE<span className="hidden md:inline"> GROUP</span>
      </span>
    </motion.a>
  );
};

const HamburgerButton = ({
  active,
  setActive,
}: {
  active: boolean;
  setActive: Dispatch<SetStateAction<boolean>>;
}) => {
  // 1. Track if the screen is mobile (under 768px to match Tailwind's 'md' breakpoint)
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile(); // Check on mount
    window.addEventListener("resize", checkMobile); // Check on resize
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <>
      <motion.div
        custom={isMobile} // Pass isMobile to the underlay variants
        initial={false}
        variants={UNDERLAY_VARIANTS}
        animate={active ? "open" : "closed"}
        style={{ top: 16, right: 16 }}
        className="fixed z-10 rounded-xl"
      />

      <motion.button
        initial={false}
        animate={active ? "open" : "closed"}
        onClick={() => setActive((pv) => !pv)}
        // 2. Add md: classes to scale the button back up to 80px on desktop
        className={`group fixed block lg:hidden right-4 z-50 h-14 w-14 md:h-20 md:w-20 bg-white/0 transition-all ${
          active ? "rounded-bl-xl rounded-tr-xl" : "rounded-xl"
        }`}
      >
        <motion.span
          variants={HAMBURGER_VARIANTS.top}
          // 3. Add md: classes for the top line
          className="absolute block h-1 w-6 md:w-10 bg-foreground"
          style={{ y: "-50%", left: "50%", x: "-50%" }}
        />
        <motion.span
          variants={HAMBURGER_VARIANTS.middle}
          // Add md: classes for the middle line
          className="absolute block h-1 w-6 md:w-10 bg-foreground"
          style={{ left: "50%", x: "-50%", top: "50%", y: "-50%" }}
        />
        <motion.span
          custom={isMobile} // Pass isMobile to the bottom line variants
          variants={HAMBURGER_VARIANTS.bottom}
          // Add md: classes for the bottom line
          className="absolute block h-1 w-3 md:w-5 bg-foreground"
          style={{ x: "-50%", y: "50%" }}
        />
      </motion.button>
    </>
  );
};

const FooterCTAs = ({ onNavigate }: { onNavigate: (href: string) => void }) => {
  return (
    <>
      <div className="absolute bottom-5 left-2 flex items-center gap-4 md:left-8 md:flex-col md:items-start">
        {SOCIAL_CTAS.map((l, idx) => {
          return (
            <motion.a
              key={idx}
              href={l.href}
              initial={{ opacity: 0, y: -8 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: {
                  delay: 1 + idx * 0.125,
                  duration: 0.5,
                  ease: "easeInOut",
                },
              }}
              exit={{ opacity: 0, y: -8 }}
            >
              <l.Component className="text-xl text-foreground transition-colors hover:text-foreground/50 cursor-pointer" />
            </motion.a>
          );
        })}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 1.125, duration: 0.5, ease: "easeInOut" } }}
          exit={{ opacity: 0, y: -8 }}
        >
          <ThemeSwitch />
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0, y: 8 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: {
            delay: 1.125,
            duration: 0.5,
            ease: "easeInOut",
          },
        }}
        exit={{ opacity: 0, y: 8 }}
        onClick={() => onNavigate("/contact")}
        className="font-satoshi cursor-pointer absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-lg uppercase text-background transition-colors hover:bg-foreground/50 hover:text-background md:px-6 md:text-2xl"
      >
        <span>contact us</span> <FiArrowRight />
      </motion.button>
    </>
  );
};

const LINKS = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "About",
    href: "/about",
  },
  {
    title: "Services",
    href: "/services",
  },
];

const SOCIAL_CTAS = [
  {
    Component: SiLinkedin,
    href: "https://www.linkedin.com/company/clarkcreative-group/",
  },
];

const UNDERLAY_VARIANTS = {
  open: {
    width: "calc(100% - 32px)",
    height: "calc(100dvh - 32px)",
    transition: {
      type: "spring" as const,
      mass: 3,
      stiffness: 400,
      damping: 50,
    },
  },
  // Turn 'closed' into a function that accepts isMobile
  closed: (isMobile: boolean) => ({
    width: isMobile ? "56px" : "80px",
    height: isMobile ? "56px" : "80px",
    transition: {
      delay: 0.75,
      type: "spring" as const,
      mass: 3,
      stiffness: 400,
      damping: 50,
    },
  }),
};

const HAMBURGER_VARIANTS = {
  top: {
    open: {
      rotate: ["0deg", "0deg", "45deg"],
      top: ["35%", "50%", "50%"],
    },
    closed: {
      rotate: ["45deg", "0deg", "0deg"],
      top: ["50%", "50%", "35%"],
    },
  },
  middle: {
    open: {
      rotate: ["0deg", "0deg", "-45deg"],
    },
    closed: {
      rotate: ["-45deg", "0deg", "0deg"],
    },
  },
  bottom: {
    open: {
      rotate: ["0deg", "0deg", "45deg"],
      bottom: ["35%", "50%", "50%"],
      left: "50%",
    },
    // Turn 'closed' into a function that accepts isMobile
    closed: (isMobile: boolean) => ({
      rotate: ["45deg", "0deg", "0deg"],
      bottom: ["50%", "50%", "35%"],
      left: isMobile ? "calc(50% + 6px)" : "calc(50% + 10px)",
    }),
  },
};
